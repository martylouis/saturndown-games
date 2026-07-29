import games from "../games.json";

type Game = {
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  path: string;
};

function card(g: Game, i: number): string {
  return `
  <a class="card" href="${g.path}">
    <div class="card-title">${g.title}</div>
    <div class="card-subtitle">${g.subtitle}</div>
    <div class="card-blurb">${g.blurb}</div>
    <div class="card-cta">PLAY →</div>
  </a>`;
}

const cards = (games as Game[]).map(card).join("\n");

// seeded PRNG so the starfield is stable across rebuilds
function mulberry32(seed: number) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(19730);

// three depth layers: far (small, dim, cool) -> near (bigger, brighter, warmer)
const STAR_LAYERS = [
  { count: 65, r: [0.55, 0.9], colors: ["#a89bd0", "#8fb4e0"], opacity: [0.6, 0.85] },
  { count: 35, r: [0.9, 1.3], colors: ["#ffffff", "#e8ddc8", "#e0c8ff"], opacity: [0.85, 1] },
  { count: 18, r: [1.3, 2], colors: ["#8fe3ff", "#ffd24a", "#ff9ac0", "#ffffff"], opacity: [1, 1] },
];
const stars = STAR_LAYERS.map((layer, layerI) =>
  Array.from({ length: layer.count }, () => {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const r = (layer.r[0]! + rand() * (layer.r[1]! - layer.r[0]!)).toFixed(2);
    const color = layer.colors[(rand() * layer.colors.length) | 0];
    const o = (layer.opacity[0]! + rand() * (layer.opacity[1]! - layer.opacity[0]!)).toFixed(2);
    const glow = layerI >= 1 ? ` filter="url(#starGlow)"` : "";
    return `<circle cx="${x}%" cy="${y}%" r="${r}" fill="${color}" opacity="${o}"${glow}/>`;
  }).join("")
).join("");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Saturn Down Games — a directory of arcade games from the Saturn Down universe.">
<title>Saturn Down Games</title>
<style>
  html{
    margin:0; padding:0; min-height:100%;
    background-color:#0b0710;
    background-attachment:fixed;
    background-image:
      radial-gradient(1200px 600px at 50% -10%, #2a0f3a 0%, transparent 60%),
      radial-gradient(900px 500px at 50% 100%, #3a0f14 0%, transparent 55%);
    font-family:"Courier New", monospace; color:#e8ddc8;
  }
  body{
    margin:0; padding:0; min-height:100vh;
    display:grid; grid-template-rows:auto 1fr auto;
  }
  #stars{ position:fixed; inset:0; width:100%; height:100%; z-index:-1; pointer-events:none; opacity:.4; }
  #wrap{ max-width:900px; margin:0 auto; padding:40px 20px 20px; text-align:center;
         display:grid; align-content:start; justify-items:center; }
  #marquee{
    letter-spacing:.35em; font-size:13px; text-transform:uppercase;
    color:#b78be0; text-align:center; padding-top:24px; opacity:.85;
  }
  @keyframes float{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-10px); } }
  #saturn{ margin:0 auto 12px; display:block; animation:float 3.2s ease-in-out infinite; }
  h1{ font-family:Impact,"Arial Black",sans-serif; font-size:96px;
      margin:0; color:#ffd24a; text-shadow:4px 4px 0 #ff5aa0; }
  #subtitle{ font-family:Impact,"Arial Black",sans-serif; font-size:48px;
             letter-spacing:-.02em; color:#b78be0; margin:4px 0 0; }
  #tagline{ color:#b78be0; font-size:18px; margin:12px 0 40px; letter-spacing:.05em; }
  #grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:20px; text-align:left; }
  .card{
    display:block; text-decoration:none; color:inherit;
    background:linear-gradient(180deg,#17081f,#0d0512);
    border:2px solid #46265e; border-radius:10px; padding:20px;
    box-shadow:0 0 30px rgba(160,60,255,.12);
    transition:border-color .15s, box-shadow .15s;
  }
  .card:hover{ border-color:#b78be0; box-shadow:0 0 40px rgba(160,60,255,.28); }
  .card-title{ font-family:Impact,"Arial Black",sans-serif; font-size:26px; color:#ffd24a; }
  .card-subtitle{ font-size:14px; color:#8fe3ff; margin-top:4px; letter-spacing:.05em; }
  .card-blurb{ font-size:15px; color:#e8ddc8; margin-top:12px; line-height:1.5; }
  .card-cta{ font-size:15px; color:#7dffa1; margin-top:16px; letter-spacing:.1em; }
  #footer{ font-size:13px; color:#8a7aa0; letter-spacing:.15em; text-align:center; padding-bottom:24px; }
</style>
</head>
<body>
<svg id="stars" preserveAspectRatio="none">
  <defs><filter id="starGlow" x="-300%" y="-300%" width="700%" height="700%">
    <feGaussianBlur stdDeviation="1.4" result="blur"/>
    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter></defs>
  ${stars}
</svg>
<div id="marquee">★ one night only ★ doors at 8 ★ no refunds ★</div>
<div id="wrap">
  <svg id="saturn" width="360" height="220" viewBox="-95 -60 190 120">
    <ellipse cx="0" cy="0" rx="95" ry="26" transform="rotate(-20)" fill="none" stroke="#e8ddc8" stroke-width="7"/>
    <circle cx="0" cy="0" r="54" fill="#d8a35a"/>
    <circle cx="-14" cy="-10" r="14" fill="#b8843a"/>
  </svg>
  <h1>SATURN DOWN</h1>
  <div id="subtitle">GAMES</div>
  <div id="tagline">wanna go for a ride?</div>
  <div id="grid">${cards}
  </div>
</div>
<div id="footer">more games coming · dignity optional</div>
</body>
</html>
`;

await Bun.write("public/index.html", html);
console.log(`Built public/index.html with ${(games as Game[]).length} game(s).`);
