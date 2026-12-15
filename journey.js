document.addEventListener("DOMContentLoaded", () => {
    const weeks = [2, 3, 4, 5, 6, 7, 8, 9];
    let visited = new Set();
    try {
        const saved = JSON.parse(localStorage.getItem("vicky-journey") || "[]");
        if (Array.isArray(saved)) visited = new Set(saved.filter(w => weeks.includes(w)));
    } catch (_) { /* Navigation works without browser storage. */ }
    const week = Number(document.querySelector("[data-reflection-week]")?.dataset.reflectionWeek);
    if (weeks.includes(week)) {
        visited.add(week);
        try { localStorage.setItem("vicky-journey", JSON.stringify([...visited])); } catch (_) {}
    }
    document.querySelectorAll(".map-stop").forEach(stop => {
        const value = Number(stop.dataset.week);
        stop.classList.toggle("completed", visited.has(value));
        stop.classList.toggle("current", value === weeks.find(w => !visited.has(w)));
        stop.setAttribute("aria-label", `Explore Week ${value}`);
    });
    const progress = document.getElementById("journey-progress");
    if (progress) progress.textContent = visited.size === weeks.length
        ? "Journey completed! ✦" : `${visited.size} / ${weeks.length} discoveries explored ♡`;
    const filename = location.pathname.split("/").pop();
    document.querySelectorAll("nav a").forEach(link => {
        if (link.getAttribute("href") === filename) link.setAttribute("aria-current", "page");
    });
    // Preserve links to the former weekly sections on the homepage.
    if (document.getElementById("digital-practices") && /^#week[2-9]$/.test(location.hash)) {
        location.replace(`week${location.hash.slice(5)}.html`);
    }
});


const rail=document.querySelector('#trail');
if(rail){
 const [prev,next]=document.querySelectorAll('.arrow'), tabs=[...document.querySelectorAll('.pages button')];
 const page=()=>Math.round(rail.scrollLeft/rail.clientWidth);
 function sync(){
  const n=page();
  prev.disabled=n===0;next.disabled=n===tabs.length-1;
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===n)));
 }
 function go(n,instant=false){
  rail.scrollTo({left:n*rail.clientWidth,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 prev.onclick=()=>go(page()-1);next.onclick=()=>go(page()+1);
 tabs.forEach((t,i)=>t.onclick=()=>go(i));
 rail.addEventListener('scroll',sync,{passive:true});
 rail.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();rail.focus({preventScroll:true});go(page()+(e.key==='ArrowRight'?1:-1))}
 });
 if(/^#map[123]$/.test(location.hash))go(Number(location.hash.slice(-1))-1,true);
 sync();
}
