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

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Saturn Down Games — a directory of arcade games from the Saturn Down universe.">
<title>Saturn Down Games</title>
<style>
  html,body{
    margin:0; padding:0; min-height:100%;
    background:#0b0710;
    background-image:
      radial-gradient(1200px 600px at 50% -10%, #2a0f3a 0%, transparent 60%),
      radial-gradient(900px 500px at 50% 115%, #3a0f14 0%, transparent 55%);
    font-family:"Courier New", monospace; color:#e8ddc8;
  }
  #wrap{ max-width:900px; margin:0 auto; padding:40px 20px 60px; text-align:center; }
  #marquee{
    letter-spacing:.35em; font-size:11px; text-transform:uppercase;
    color:#b78be0; margin-bottom:24px; opacity:.85;
  }
  h1{ position:relative; font-family:Impact,"Arial Black",sans-serif; font-size:56px;
      margin:0; color:#ffd24a; }
  h1 .shadow{ position:absolute; top:-3px; left:-3px; right:0; color:#ff5aa0; z-index:-1; }
  #tagline{ color:#b78be0; font-size:16px; margin:12px 0 40px; letter-spacing:.05em; }
  #grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:20px; text-align:left; }
  .card{
    display:block; text-decoration:none; color:inherit;
    background:linear-gradient(180deg,#17081f,#0d0512);
    border:2px solid #46265e; border-radius:10px; padding:20px;
    box-shadow:0 0 30px rgba(160,60,255,.12);
    transition:border-color .15s, box-shadow .15s;
  }
  .card:hover{ border-color:#b78be0; box-shadow:0 0 40px rgba(160,60,255,.28); }
  .card-title{ font-family:Impact,"Arial Black",sans-serif; font-size:22px; color:#ffd24a; }
  .card-subtitle{ font-size:12px; color:#8fe3ff; margin-top:4px; letter-spacing:.05em; }
  .card-blurb{ font-size:13px; color:#e8ddc8; margin-top:12px; line-height:1.5; }
  .card-cta{ font-size:13px; color:#7dffa1; margin-top:16px; letter-spacing:.1em; }
  #footer{ font-size:11px; color:#8a7aa0; margin-top:50px; letter-spacing:.15em; }
</style>
</head>
<body>
<div id="wrap">
  <div id="marquee">★ one night only ★ doors at 8 ★ no refunds ★</div>
  <h1><span class="shadow">SATURN DOWN GAMES</span>SATURN DOWN GAMES</h1>
  <div id="tagline">a directory of games. pick one and go.</div>
  <div id="grid">${cards}
  </div>
  <div id="footer">more games coming · dignity optional</div>
</div>
</body>
</html>
`;

await Bun.write("public/index.html", html);
console.log(`Built public/index.html with ${(games as Game[]).length} game(s).`);
