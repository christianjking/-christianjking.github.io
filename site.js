// Shared helpers, theme and menu used by every page. You normally don't need to edit this.
(function(){
const S=window.SITE||{}, T=S.theme||{}, E=S.effects||{};
const h=(tag,attrs,...kids)=>{const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs||{})){if(v==null||v==="")continue;k==="class"?e.className=v:e.setAttribute(k,v)}
  kids.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c)});return e};
const link=l=>h("a",{href:l.url,...(/^https?:/.test(l.url)?{target:"_blank",rel:"noopener"}:{})},l.label);
const list=(items,cls)=>h("ul",{class:cls},(items||[]).map(i=>h("li",{},typeof i==="string"?i:link(i))));
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches, root=document.documentElement;
const slug=(p,i)=>p.slug||"p"+(i+1);

// Theme colors and fonts
const st=document.createElement("style");
st.textContent=`:root{--accent:${T.accent||"#00195E"};--glow:${T.glow||"#263DBD"};${T.headingFont?`--heading:"${T.headingFont}",system-ui,sans-serif;`:""}${T.bodyFont?`--body:"${T.bodyFont}",system-ui,sans-serif;`:""}}`;
document.head.append(st);
const fams=[T.headingFont,T.bodyFont].filter(Boolean).map(f=>encodeURIComponent(f).replace(/%20/g,"+")+":400,600,700");
if(fams.length)document.head.append(h("link",{rel:"stylesheet",href:"https://fonts.googleapis.com/css?family="+fams.join("|")+"&display=swap"}));
document.title=`${S.name||"Portfolio"} – ${S.role||"Engineer"}`;

// Pop-out menu
const titles={about:"About",projects:"Projects",experience:"Experience",skills:"Skills",contact:"Contact"};
function menu(order,onHome){
  const here=k=>k==="projects"?"projects.html":(onHome?"":"index.html")+"#"+k;
  const items=[["Home",(onHome?"":"index.html")+"#home"],...order.map(k=>[titles[k],here(k)])];
  const btn=h("button",{class:"menu-btn",id:"mb","aria-expanded":"false","aria-controls":"mp"},h("i",{"aria-hidden":"true"}),"Menu");
  const panel=h("nav",{class:"menu-panel",id:"mp","aria-label":"Pages and sections"},
    h("ul",{},items.map(([t,u])=>h("li",{},h("a",{href:u,...(u==="projects.html"&&!onHome?{"aria-current":"page"}:{})},t)))));
  document.body.prepend(btn,panel);
  const set=o=>{panel.classList.toggle("open",o);btn.setAttribute("aria-expanded",String(o))};
  btn.addEventListener("click",e=>{e.stopPropagation();set(!panel.classList.contains("open"))});
  panel.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  document.addEventListener("click",e=>{if(!panel.contains(e.target))set(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open")){set(false);btn.focus()}});
}

// Fade-in on scroll
function reveal(sel){
  if(E.reveal===false||calm||!("IntersectionObserver"in window))return;
  root.classList.add("fx-reveal");
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(sel).forEach(el=>{el.classList.add("rv");io.observe(el)});
}
window.UI={S,T,E,h,link,list,calm,root,slug,menu,reveal,titles};
})();
