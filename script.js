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
  const extras=[...document.querySelectorAll("[data-extra]")];
  if(more && extras.length){
    extras.forEach(card=>card.hidden=true);
    more.hidden=false;
    more.addEventListener("click",()=>{const expanded=more.getAttribute("aria-expanded")!=="true";extras.forEach(card=>card.hidden=!expanded);more.setAttribute("aria-expanded",String(expanded));more.textContent=expanded?"Show less":"More work";});
  }
})();
