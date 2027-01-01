let drag;
document.addEventListener('pointerdown',e=>{
 if(!e.target.matches('.ticketdock img')||!e.isPrimary||e.button!==0)return;
 let g=e.target.cloneNode();g.className='passGhost';g.style.width=e.target.width+'px';document.body.append(g);e.target.setPointerCapture(e.pointerId);drag={id:e.pointerId,g};move(e)
})
function move(e){
 if(!drag||drag.id!==e.pointerId)return;
 Object.assign(drag.g.style,{left:e.clientX+'px',top:e.clientY+'px'});
 drag.b?.classList.remove('lit');drag.b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.ml-bridge button');drag.b?.classList.add('lit')
}
document.addEventListener('pointermove',move)
for(let type of ['pointercancel','pointerup'])document.addEventListener(type,e=>{
 if(!drag||drag.id!==e.pointerId)return;move(e);let {b,g}=drag;drag=null;g.remove();b?.classList.remove('lit');if(type==='pointerup')b?.click()
})
