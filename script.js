(() => {
  document.documentElement.classList.add("js");
  const initializeNavigation = () => {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.getElementById("primary-navigation");
    if (!toggle || !nav || toggle.dataset.initialized) return;
    toggle.dataset.initialized = "true";
    const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded","false"); };
    toggle.addEventListener("click", () => { const open=toggle.getAttribute("aria-expanded")!=="true"; nav.classList.toggle("is-open",open); toggle.setAttribute("aria-expanded",String(open)); });
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));
    document.addEventListener("keydown",event=>{ if(event.key==="Escape"&&toggle.getAttribute("aria-expanded")==="true"){close();toggle.focus();} });
  };
  const updateYear=()=>{const year=document.getElementById("copyright-year");if(year)year.textContent=new Date().getFullYear();};
  initializeNavigation(); updateYear();
  Promise.all([["site-header","header.html"],["site-footer","footer.html"]].map(async ([id,path])=>{
    const element=document.getElementById(id);
    if(!element)return;
    try{const response=await fetch(path);if(response.ok)element.innerHTML=await response.text();}catch{/* Static fallback remains usable. */}
  })).then(()=>{initializeNavigation();updateYear();});
  const more=document.getElementById("more-projects");
  const cards=[...document.querySelectorAll("#work-grid .project-card")];
  const twoColumns=window.matchMedia("(min-width:571px) and (max-width:1000px)");
  if(more && cards.length){
    const render=()=>{
      const expanded=more.getAttribute("aria-expanded")==="true";
      const limit=twoColumns.matches?2:3;
      cards.forEach((card,index)=>card.hidden=!expanded&&index>=limit);
      more.textContent=expanded?"Show less":"More work";
    };
    more.hidden=false;
    more.addEventListener("click",()=>{
      more.setAttribute("aria-expanded",String(more.getAttribute("aria-expanded")!=="true"));
      render();
    });
    twoColumns.addEventListener("change",render);
    render();
  }
})();
