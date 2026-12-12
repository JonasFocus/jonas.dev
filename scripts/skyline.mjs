import { writeFileSync } from "node:fs";

// A repeatable cut-paper panorama of Lady Bird Lake.
let seed = 512;
const rand = (n) => (seed = (seed * 16807) % 2147483647) % n;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" width="1200" height="500">
<title>Austin, Texas at twilight</title>
<style>
@media(prefers-reduced-motion:no-preference) {
.cloud {animation:float 32s ease-in-out infinite alternate}
.stars {animation:glow 3s ease infinite alternate}
.wave {animation:drift 4s ease-in-out infinite alternate}
.fly {animation:fly 35s linear infinite}
@keyframes glow{to{opacity:.24}}
@keyframes drift{to{transform:translateX(12px);opacity:.48}}
@keyframes float{to{transform:translateX(80px)}}
@keyframes fly{from{transform:translate(-810px,70px)}to{transform:translate(610px,-70px)}}
}
</style>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#181d47"/><stop offset=".32" stop-color="#524e99"/><stop offset=".61" stop-color="#c978a2"/><stop offset=".83" stop-color="#ff936f"/><stop offset="1" stop-color="#ffd691"/></linearGradient>
<linearGradient id="lake" x2=".08" y2="1"><stop stop-color="#9a6292"/><stop offset=".18" stop-color="#564879"/><stop offset=".65" stop-color="#332e59"/><stop offset="1" stop-color="#151730"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffd492" stop-opacity=".9"/><stop offset="1" stop-color="#ff8266" stop-opacity="0"/></radialGradient>
<pattern id="glass" width="9" height="7" patternUnits="userSpaceOnUse"><path fill="#aea0dd" opacity=".28" d="M0 0h6v3H0z"/></pattern>
</defs>
<path fill="url(#sky)" d="M0 0h1200v372H0z"/>
<circle cx="868" cy="268" r="310" fill="url(#halo)"/>
<circle cx="868" cy="268" r="56" fill="#ffeba7"/>
<g class="stars" fill="white">`;
for (let i = 0; i < 125; i++)
  svg += `<circle cx="${rand(1200)}" cy="${rand(160)}" r="${rand(3) * 0.42 + 0.25}" opacity=".${rand(7) + 2}"/>`;
svg += '</g><g class="cloud">';
for (let i = 0; i < 37; i++) {
  const y = 65 + rand(237),
    x = rand(1550) - 280;
  svg += `<path d="M${x} ${y}l70 -4 28 -7 27 1 30 5 45 -1 80 6z" opacity=".${rand(3) + 1}" fill="${y < 160 ? "#aba1ec" : "#ffb9ad"}"/>`;
}
svg += '</g><g class="fly" fill="#262049">';
for (let i = 0; i < 11; i++)
  svg += `<path transform="translate(${646 + rand(180)} ${135 + rand(42)}) scale(.${rand(5) + 4})" d="M-15 -5Q-5 -6 0 0Q8 -9 14 -7Q4 -3 0 5Q-7 -2 -15 -5"/>`;
svg += '</g><g id="city">';
for (let x = 0; x < 1200; x += 22) {
  const y = 290 + rand(45) - Math.floor(Math.abs(x - 850) / 10) * 0.5;
  svg += `<path fill="#6b4876" opacity=".73" d="M${x} ${y}h${22 + rand(36)}V370H${x}z"/>`;
}
function tower(x, w, y, color, side) {
  const left = x + Math.floor(w * 0.69);
  svg += `<path d="M${x} ${y}h${w}V365H${x}z" fill="${color}"/><path d="M${left} ${y}H${x + w}V365H${left}z" fill="${side}"/><path d="M${x} ${y}H${left}V358H${x}z" fill="url(#glass)"/>`;
  for (let i = 0; i < ((355 - y) * w) / 310; i++) {
    const a = x + 3 + rand(Math.max(1, Math.floor(w / 9) - 1)) * 9,
      b = y + 4 + rand(Math.max(1, Math.floor((355 - y) / 7))) * 7;
    svg += `<path fill="${rand(3) ? "#ffc288" : "#accdf7"}" opacity=".${rand(7) + 3}" d="M${a} ${b}h5v2h-5z"/>`;
  }
}
const ink = "#201d43",
  light = "#584679",
  dark = "#141733";
for (const [x, w, y] of [
  [0, 76, 258],
  [78, 48, 226],
  [144, 80, 271],
  [245, 56, 179],
  [297, 55, 220],
  [386, 62, 170],
  [461, 65, 211],
  [542, 66, 135],
  [610, 50, 179],
  [695, 58, 225],
  [763, 43, 265],
  [960, 56, 201],
  [1030, 65, 254],
  [1124, 78, 229],
])
  tower(x, w, y, light, ink);
// The stepped silhouette of the Independent and the Frost Bank crown.
for (const [x, w, y, h] of [
  [183, 65, 205, 162],
  [193, 65, 150, 55],
  [180, 65, 106, 44],
  [189, 58, 76, 30],
])
  svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#343061" stroke="#e3a2a0"/><rect x="${x}" y="${y}" width="${w - 18}" height="${h}" fill="url(#glass)"/>`;
tower(390, 53, 120, ink, dark);
svg +=
  '<path d="M390 120L410 82H443V120Z" fill="#26234d"/><path d="M410 82V120H443" fill="none" stroke="#ffb888" stroke-width="2"/>';
tower(635, 64, 170, ink, dark);
svg +=
  '<path d="M635 170l-7-38 18 8 21-40 20 40 19-8-7 38z" fill="#494078" stroke="#fbb8a0" stroke-width="2"/><path d="m628 132 39 29 39-29-39 14z" fill="#ffcf9e"/>';
for (const [x, w, y] of [
  [42, 72, 300],
  [114, 54, 268],
  [165, 123, 319],
  [272, 72, 265],
  [339, 72, 305],
  [433, 69, 252],
  [509, 40, 177],
  [546, 84, 286],
  [686, 46, 276],
  [729, 44, 248],
  [931, 58, 268],
  [1007, 72, 295],
  [1094, 52, 243],
  [1150, 60, 269],
])
  tower(x, w, y, ink, dark);
svg +=
  '</g><rect y="362" width="1200" height="138" fill="url(#lake)"/><use href="#city" transform="translate(0 728) scale(1 -1)" opacity=".35"/>';
for (let i = 0; i < 168; i++) {
  const y = rand(135),
    x = i % 3 ? 815 + rand(108) - y / 4 : rand(1200);
  svg += `<path class="wave" style="animation-delay:-${rand(5)}s" stroke="${i % 3 ? "#ffb37b" : "#c3a0e0"}" opacity=".${rand(6) + 1}" stroke-width="${rand(3) + 1}" d="M${Math.round(x)} ${365 + y}h${rand(38) + 4}"/>`;
}
svg += '<path fill="#141329" d="M0 346h1200v11H0z"/>';
for (let x = -40; x < 1200; x += 148)
  svg += `<path fill="#141329" d="M${x} 354h149v38h-11q-2-30-63-30t-62 30h-13z"/><path d="M${x + 5} 348v-19h6" stroke="#151527" stroke-width="3" fill="none"/><circle cx="${x + 11}" cy="330" r="3" fill="#ffdc96"/>`;
for (let x = 0; x < 1200; x += 18)
  svg += `<circle cx="${x}" cy="346" r="1.6" fill="#ffc48c"/>`;
for (let x = 0; x < 1200; x += 10) {
  const y = 500 - Math.max(0, Math.abs(x - 640) - 345) * 0.28;
  svg += `<circle cx="${x}" cy="${Math.round(y + rand(25))}" r="${15 + rand(39)}" fill="#111328"/>`;
}
writeFileSync("public/assets/austin.svg", svg + "</svg>\n");
