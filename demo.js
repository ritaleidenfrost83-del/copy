const toggle=document.querySelector('button.menu-toggle');
const bp=matchMedia('(max-width:921px)');
function layout(){document.body.classList.toggle('ast-header-break-point',bp.matches);document.body.classList.toggle('ast-desktop',!bp.matches);}
layout();bp.addEventListener('change',layout);
function menu(on){document.body.classList.toggle('demo-open',on);toggle?.setAttribute('aria-expanded',String(on));}
toggle?.addEventListener('click',()=>menu(!document.body.classList.contains('demo-open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
