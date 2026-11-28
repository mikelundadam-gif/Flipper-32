/* ===== SITE CONFIG – edit these ===== */
const CONFIG = {
  GITHUB_URL: "https://github.com/mikelundadam-gif/Flipper-32",
  FLASHER_URL: "https://esp.huhn.me/",
  RELEASES: [
    {version:"1.0.0", date:"", file:"Flipper32_v1.0.0.bin", notes:["Initial release of Flipper32 firmware.","Experimental and still in development.","Requires an ESP32 board and a 0.96-inch I2C OLED display."]}
  ]
};
/* ==================================== */
const pages=[["index.html","Home"],["about.html","About"],["features.html","Features"],["downloads.html","Downloads"],["installation.html","Installation"],["github.html","GitHub"]];
const cur=document.body.dataset.page;
document.querySelector("header").innerHTML=`<div class="wrap"><a class="brand" href="index.html"><img src="logo-badge.png" alt="Flipper32 logo">Flipper32</a>
<button id="menu" aria-label="Open menu" aria-expanded="false">☰</button>
<nav id="nav">${pages.map(([h,t])=>`<a href="${h}" class="${h.startsWith(cur)?"on":""}">${t}</a>`).join("")}</nav></div>`;
document.querySelector("footer").innerHTML=`<div class="wrap"><div><b>Flipper32</b><p>Free and open-source experimental ESP32 firmware. Currently in development. Not affiliated with Flipper Devices Inc.</p></div>
<div><p>${pages.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}</p><p>Use security-testing features only on systems and networks you own or have permission to test.</p></div></div>`;
const m=document.getElementById("menu"),n=document.getElementById("nav");
m.onclick=()=>{const o=n.classList.toggle("open");m.setAttribute("aria-expanded",o)};
document.querySelectorAll("[data-github]").forEach(a=>{a.href=CONFIG.GITHUB_URL+(a.dataset.github||"")});
document.querySelectorAll("[data-flasher]").forEach(a=>a.href=CONFIG.FLASHER_URL);
const box=document.getElementById("releases");
if(box){
  const L=CONFIG.RELEASES;
  box.innerHTML=L.length?L.map((r,i)=>`<div class="rel"><div class="top"><div><h3>Version ${r.version}${i?"":" (latest)"}</h3><p>${r.date||""}</p></div><a class="btn" href="${r.file}" download>Download .bin</a></div>
<ul class="list">${(r.notes||[]).map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join(""):
  `<div class="rel empty"><h3>No public release yet</h3><p>Flipper32 is still in development, so no stable firmware version has been published. Builds appear here as soon as they are released.</p><div class="row" style="justify-content:center"><a class="btn" data-github="/releases" href="#">Check GitHub releases</a></div></div>`;
  box.querySelectorAll("[data-github]").forEach(a=>a.href=CONFIG.GITHUB_URL+a.dataset.github);
}
