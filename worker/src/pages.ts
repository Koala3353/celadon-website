const MAIN_ORIGIN = "https://ateneoceladon.com";

/**
 * The sign-in screen: the portal's own A-yi's Corner artwork as a sky above a
 * navy field, with the existing cloud and crane motifs drifting across the
 * horizon. The toolkit gets the same scene over the General Assembly photo.
 *
 * Everything is inline CSS plus a few lines of script for the pointer
 * parallax, so it works before any of the portal's own files are reachable.
 */
const style = (base: string) => `
  @font-face { font-family: Montserrat; src: url(${base}/montserrat.woff2) format("woff2"); font-weight: 100 900; font-display: swap; }
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; min-height: 100dvh; overflow-x: hidden;
    display: grid; grid-template: auto 1fr / minmax(0, 1fr);
    font-family: Montserrat, Arial, Helvetica, sans-serif;
    background: #003078; color: #c7d2e1;
    --px: 0; --py: 0;
  }
  .sky { position: relative; aspect-ratio: 16 / 9; max-height: 58vh; max-height: 58dvh; width: 100%; overflow-x: clip; }
  .art { position: absolute; inset: 0; overflow: hidden; }
  .art img {
    display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 42%;
    transform: scale(1.05) translate(calc(var(--px) * -10px), calc(var(--py) * -7px));
    transition: transform 900ms cubic-bezier(.23,1,.32,1);
  }
  .toolkit .art img { object-position: 50% 35%; }
  .art::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 66%, rgba(0,48,120,.5) 88%, #003078 100%); }
  .toolkit .art::after { background: linear-gradient(to bottom, rgba(0,48,120,.35), rgba(0,48,120,.6) 60%, #003078 100%); }
  .m { position: absolute; pointer-events: none; transition: transform 900ms cubic-bezier(.23,1,.32,1); }
  .m img { display: block; width: 100%; height: auto; }
  .c1 { width: clamp(150px, 27vw, 420px); left: -5%; bottom: -13%; transform: translate(calc(var(--px) * 26px), calc(var(--py) * 14px)); }
  /* The cloud art is cropped flat on its right side; flipped, that edge sits off screen. */
  .c1 { scale: -1 1; }
  .c2 { width: clamp(170px, 31vw, 480px); right: -7%; bottom: -17%; transform: translate(calc(var(--px) * 38px), calc(var(--py) * 20px)); }
  .cr { width: clamp(44px, 6vw, 92px); left: 0; top: 12%; }
  .pl { width: clamp(40px, 5.4vw, 84px); right: 6%; top: 10%; transform: translate(calc(var(--px) * -30px), calc(var(--py) * -18px)); }
  .ay { width: clamp(120px, 17vw, 250px); left: 50%; bottom: -3%; margin-left: calc(clamp(120px, 17vw, 250px) / -2); }
  .panel { position: relative; padding: clamp(20px, 3.4vh, 44px) max(5vw, 20px) 40px; display: grid; justify-items: center; align-content: start; text-align: center; }
  .name { margin: 0 0 .7rem; font-weight: 700; font-size: 1rem; color: #7ba4ff; }
  h1 {
    margin: 0; font-weight: 900; text-transform: uppercase; color: #fff;
    font-size: clamp(2.1rem, 6.2vw, 5rem); line-height: .98; letter-spacing: -.035em; text-wrap: balance;
  }
  h1 span { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .06em; }
  h1 i { display: inline-block; font-style: normal; }
  .lede { margin: 1.1rem 0 1.7rem; max-width: 46ch; font-size: 1.0625rem; line-height: 1.55; text-wrap: pretty; }
  .error { margin: 1.2rem 0 0; max-width: 52ch; padding: .9rem 1.1rem; border-left: 4px solid #f09b43; background: #00235c; color: #fff; font-size: .9375rem; line-height: 1.5; text-align: left; overflow-wrap: anywhere; }
  .error + .lede { margin-top: 1rem; }
  .btn {
    position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; gap: .8rem;
    min-height: 58px; padding: 0 34px; background: #fff; color: #003078; font-weight: 800; font-size: 1.0625rem; text-decoration: none;
    transition: transform 180ms cubic-bezier(.23,1,.32,1), color 260ms;
  }
  .btn::before { content: ""; position: absolute; inset: 0; background: #f09b43; transform: translateX(-101%); transition: transform 420ms cubic-bezier(.23,1,.32,1); }
  .btn > * { position: relative; }
  .btn svg { flex: none; background: #fff; border-radius: 50%; padding: 4px; width: 28px; height: 28px; }
  .btn:active { transform: scale(.98); }
  .btn:focus-visible { outline: 3px solid #7ba4ff; outline-offset: 4px; }
  @media (hover: hover) { .btn:hover::before { transform: none; } .btn:hover { color: #18182a; } }

  @media (prefers-reduced-motion: no-preference) {
    .art { animation: open 1500ms cubic-bezier(.23,1,.32,1) both; }
    .c1 img { animation: drift 11s ease-in-out infinite alternate, in-l 1500ms cubic-bezier(.23,1,.32,1) both; animation-composition: add; }
    .c2 img { animation: drift 14s ease-in-out infinite alternate-reverse, in-r 1500ms cubic-bezier(.23,1,.32,1) both; animation-composition: add; }
    .pl img { animation: bob 7s ease-in-out infinite alternate; }
    .ay img { animation: rise 1100ms 250ms cubic-bezier(.23,1,.32,1) both; }
    .cr { animation: fly 26s 1.2s linear infinite both; }
    h1 i { animation: up 900ms cubic-bezier(.23,1,.32,1) both; animation-delay: calc(350ms + var(--i) * 90ms); }
    .name, .lede, .error, .btn { animation: fade 800ms cubic-bezier(.23,1,.32,1) both; }
    .name { animation-delay: 250ms; } .error { animation-delay: 650ms; } .lede { animation-delay: 700ms; } .btn { animation-delay: 820ms; }
  }
  @media (prefers-reduced-motion: reduce) { .art img, .m, .btn, .btn::before { transition: none; } .cr { left: 5%; } }
  @keyframes open { from { transform: scale(1.12); } }
  @keyframes in-l { from { transform: translateX(-70%); } }
  @keyframes in-r { from { transform: translateX(70%); } }
  @keyframes drift { from { transform: translateX(-3%); } to { transform: translateX(4%); } }
  @keyframes bob { from { transform: translateY(-6px) rotate(-3deg); } to { transform: translateY(8px) rotate(4deg); } }
  @keyframes rise { from { transform: translateY(30%); } }
  @keyframes fly { from { transform: translate(-20vw, 9vh) rotate(5deg); } 50% { transform: translate(48vw, -2vh) rotate(-4deg); } to { transform: translate(112vw, 7vh) rotate(5deg); } }
  @keyframes up { from { transform: translateY(105%); } }
  @keyframes fade { from { opacity: 0; transform: translateY(14px); } }
`;

const PARALLAX = `
  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    addEventListener("pointermove", function (e) {
      document.body.style.setProperty("--px", (e.clientX / innerWidth - .5) * 2);
      document.body.style.setProperty("--py", (e.clientY / innerHeight - .5) * 2);
    }, { passive: true });
  }
`;

const GOOGLE_ICON = `<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
  <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"/>
  <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z"/>
  <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33z"/>
  <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z"/>
</svg>`;

export type GateSite = "portal" | "toolkit";

const SITE_COPY: Record<GateSite, { name: string; lede: string }> = {
  portal: {
    name: "Celadon Internal Portal",
    lede: "Sign in with your organization Google account to continue.",
  },
  toolkit: {
    name: "CLDN PM Toolkit",
    lede: "The Project Manager Toolkit is for Celadon members. Sign in with your Ateneo or Celadon Google account to continue.",
  },
};

export function signInPage(startUrl: string, notice: string | null, site: GateSite = "portal"): string {
  const copy = SITE_COPY[site];
  // The toolkit is a different host, so its art comes from the main site.
  const base = `${site === "toolkit" ? MAIN_ORIGIN : ""}/internal/__gate`;
  const errorBlock =
    notice === "denied"
      ? `<div class="error">This email isn&rsquo;t on the Celadon member list yet. If you&rsquo;re a member, contact <a href="https://www.facebook.com/kyle.dominic.co.2025" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">fb.com/kyle.dominic.co.2025</a> on Facebook to be added.</div>`
      : notice === "error"
        ? `<div class="error">Something went wrong signing you in. Please try again.</div>`
        : "";
  const title = "Sign in to continue"
    .split(" ")
    .map((word, i) => `<span><i style="--i:${i}">${word}</i></span>`)
    .join(" ");
  const scene =
    site === "portal"
      ? `<div class="art"><img src="${base}/corner.webp" width="1920" height="1080" fetchpriority="high" alt="A-yi&rsquo;s Corner"></div>`
      : `<div class="art"><img src="${base}/assembly.webp" width="1600" height="900" fetchpriority="high" alt=""></div>
    <div class="m ay"><img src="${base}/ayi.webp" width="520" height="684" alt="Ayi, Celadon&rsquo;s panda mascot"></div>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#003078">
<title>${copy.name}</title>
<style>${style(base)}</style>
</head>
<body class="${site}">
  <div class="sky">
    ${scene}
    <div class="m cr" aria-hidden="true"><img src="${base}/crane.webp" width="262" height="203" alt=""></div>
    <div class="m pl" aria-hidden="true"><img src="${base}/planes.webp" width="278" height="272" alt=""></div>
    <div class="m c1" aria-hidden="true"><img src="${base}/cloud.webp" width="442" height="392" alt=""></div>
    <div class="m c2" aria-hidden="true"><img src="${base}/cloud.webp" width="442" height="392" alt=""></div>
  </div>
  <main class="panel">
    <p class="name">${copy.name}</p>
    <h1>${title}</h1>
    ${errorBlock}
    <p class="lede">${copy.lede}</p>
    <a class="btn" href="${startUrl}">${GOOGLE_ICON}<span>Continue with Google</span></a>
  </main>
  <script>${PARALLAX}</script>
</body>
</html>`;
}
