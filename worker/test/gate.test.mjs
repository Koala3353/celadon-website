// Calls the Worker's real fetch handler with a throwaway secret and roster.
// No network: the toolkit and the portal files are stubs.
import { before, test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { build } from "esbuild";

const SECRET = "test-only-secret";
const MEMBER = "member@student.ateneo.edu";
let worker, SignIn;

before(async () => {
  // Node has no "cloudflare:workers", so stand in for the one class we use.
  const runtime = { name: "runtime", setup(b) {
    b.onResolve({ filter: /^cloudflare:workers$/ }, () => ({ path: "runtime", namespace: "stub" }));
    b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export class WorkerEntrypoint { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }" }));
  } };
  const out = await build({ entryPoints: ["src/index.ts"], bundle: true, format: "esm", write: false, plugins: [runtime] });
  ({ default: worker, SignIn } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString("base64")}`));
  globalThis.fetch = async () => { throw new Error("no network in these tests"); };
});

const env = {
  GOOGLE_CLIENT_ID: "test",
  GOOGLE_CLIENT_SECRET: "test",
  COOKIE_SECRET: SECRET,
  ALLOWED_EMAIL_DOMAINS: "student.ateneo.edu,ateneo-celadon.org",
  MEMBERS: { get: async (key) => (key === MEMBER ? "1" : null) },
  ASSETS: { fetch: async (req) => new Response(`PORTAL ${new URL(req.url).pathname}`) },
  TOOLKIT: { fetch: async (req) => new Response(`TOOLKIT ${new URL(req.url).pathname}`) },
};

const b64 = (v) => Buffer.from(v).toString("base64url");
function cookie(email, { ttl = 3600, secret = SECRET } = {}) {
  const body = b64(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + ttl }));
  return `celadon_session=${body}.${createHmac("sha256", secret).update(body).digest("base64url")}`;
}
const get = (url, headers = {}) =>
  worker.fetch(new Request(url, { headers: { Accept: "text/html", ...headers } }), env);
const PORTAL = "https://ateneoceladon.com";
const TOOLKIT = "https://pm.ateneoceladon.com";

test("signed out: every spelling of a portal address shows the sign-in page", async () => {
  for (const p of ["/internal", "/internal/", "/internal/ebcb-directory/", "/internal//", "/internal/%2e/", "//internal/", "/%69nternal/", "/internal/index.html", "/internal/__gate", "/internal/__gate/../index.html", "/internal/__gate/%2e%2e/index.html"]) {
    const body = await (await get(PORTAL + p)).text();
    assert.match(body, /Continue with Google/, p);
    assert.doesNotMatch(body, /PORTAL/, p);
  }
});

test("signed out: toolkit pages and files are closed", async () => {
  for (const p of ["/", "/anything/", "/search.json", "//x"]) {
    assert.doesNotMatch(await (await get(TOOLKIT + p)).text(), /TOOLKIT/, p);
  }
  const page = await (await get(`${TOOLKIT}/`)).text();
  assert.match(page, /CLDN PM Toolkit/);
  assert.match(page, /ateneoceladon\.com\/internal\/__auth\/start/);
});

test("signed out: non-page requests get 401, not HTML", async () => {
  for (const url of [`${PORTAL}/internal/index.txt`, `${PORTAL}/internal/_next/static/x.js`, `${TOOLKIT}/app.js`]) {
    const res = await get(url, { Accept: "*/*" });
    assert.equal(res.status, 401, url);
    assert.doesNotMatch(await res.text(), /PORTAL|TOOLKIT/);
  }
});

test("sign-in art is reachable signed out", async () => {
  assert.equal(await (await get(`${PORTAL}/internal/__gate/corner.webp`)).text(), "PORTAL /internal/__gate/corner.webp");
});

test("members get in to both sites", async () => {
  for (const email of [MEMBER, "Member@Student.Ateneo.edu", "officer@ateneo-celadon.org"]) {
    const headers = { Cookie: cookie(email) };
    const portal = await get(`${PORTAL}/internal/`, headers);
    assert.match(await portal.text(), /^PORTAL/, email);
    assert.match(portal.headers.get("Cache-Control"), /private/);
    assert.match(await (await get(`${TOOLKIT}/`, headers)).text(), /^TOOLKIT/, email);
  }
});

test("everyone else stays out of both sites", async () => {
  const cookies = {
    "student not on the roster": cookie("someone@student.ateneo.edu"),
    "wrong domain": cookie("someone@gmail.com"),
    "lookalike domain": cookie("x@evil-student.ateneo.edu.example.com"),
    "expired": cookie(MEMBER, { ttl: -10 }),
    "forged": cookie(MEMBER, { secret: "wrong" }),
    "malformed": "celadon_session=%E0%A4%A",
  };
  for (const [why, Cookie] of Object.entries(cookies)) {
    for (const url of [`${PORTAL}/internal/`, `${TOOLKIT}/`]) {
      assert.match(await (await get(url, { Cookie })).text(), /Continue with Google/, `${why} ${url}`);
    }
  }
});

test("sign-in only ever returns to a gated page", async () => {
  const returnTo = async (value) => {
    const res = await get(`${PORTAL}/internal/__auth/start?returnTo=${encodeURIComponent(value)}`);
    const state = new URL(res.headers.get("Location")).searchParams.get("state");
    return Buffer.from(state.slice(state.indexOf(".") + 1), "base64url").toString();
  };
  assert.equal(await returnTo("/internal/workshops/"), "/internal/workshops/");
  assert.equal(await returnTo(`${TOOLKIT}/guide/`), `${TOOLKIT}/guide/`);
  assert.equal(await returnTo("https://url.ateneoceladon.com/?signedin=1"), "https://url.ateneoceladon.com/?signedin=1");
  for (const bad of ["https://evil.example/", "//evil.example", "https://pm.ateneoceladon.com.evil.example/", "javascript:alert(1)", "http://pm.ateneoceladon.com/", "http://url.ateneoceladon.com/", "https://url.ateneoceladon.com.evil.example/", "https://x@url.ateneoceladon.com/", "https://url.ateneoceladon.com:8443/"]) {
    assert.equal(await returnTo(bad), "/internal/", bad);
  }
});

test("a malformed cookie doesn't crash the callback", async () => {
  const res = await get(`${PORTAL}/internal/__auth/callback?code=x&state=a.b`, { Cookie: "junk=%E0%A4%A" });
  assert.equal(res.status, 302);
});

test("www goes to the same page without www", async () => {
  for (const p of ["/about/?a=1", "//evil.example/", "/internal/"]) {
    const res = await get(`https://www.ateneoceladon.com${p}`);
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("Location"), PORTAL + p);
  }
});

test("a cancelled sign-in goes back to the site it started from", async () => {
  for (const [from, to] of [["/internal/workshops/", "/internal/"], [`${TOOLKIT}/guide/`, `${TOOLKIT}/`], ["https://url.ateneoceladon.com/?signedin=1", "https://url.ateneoceladon.com/"]]) {
    const res = await get(`${PORTAL}/internal/__auth/callback?error=access_denied&state=n.${b64(from)}`);
    assert.equal(res.headers.get("Location"), `${to}?notice=error`);
  }
});

test("other Workers can ask who is signed in, members only", async () => {
  const who = (header) => new SignIn({}, env).whoami(header);
  assert.deepEqual(await who(cookie("Member@Student.Ateneo.edu")), { email: MEMBER });
  assert.deepEqual(await who(`celadon_session=junk; ${cookie(MEMBER)}`), { email: MEMBER });
  for (const bad of ["", "celadon_session=%E0%A4%A", cookie("someone@student.ateneo.edu"), cookie(MEMBER, { ttl: -10 }), cookie(MEMBER, { secret: "wrong" })]) {
    assert.equal(await who(bad), null);
  }
  const ask = new SignIn({}, env);
  assert.equal(await ask.isMember(MEMBER), true);
  assert.equal(await ask.isMember("someone@student.ateneo.edu"), false);
  assert.equal(await ask.isMember("someone@gmail.com"), false);
});
