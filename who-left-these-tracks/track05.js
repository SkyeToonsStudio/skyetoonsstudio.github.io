// Local stop 05. activity.js supplies the shared voice, song, coloring and tabs.
window.startGame = function startTracks(_, root, speak, fx) {
 const friends = [
  {name:'Molly', marks:'zigzags', hint:'Trace the sharp turns with your finger.', why:'Three zigzags make the same sharp turns.'},
  {name:'Star', marks:'six dots', hint:'Count the little circles in each row.', why:'Two dots in each of three rows. Six dots match!'},
  {name:'Bella', marks:'two hearts', hint:'Look at the little shape on the heel.', why:'A big heart at the toe and a little one at the heel.'},
  {name:'Parker', marks:'a wheel', hint:'Look for lines that meet in the middle.', why:'The spokes of the wheel meet in the middle.'}
 ]
 const asset = (name,alt='',cls='')=>'<img draggable="false" class="'+cls+'" alt="'+alt+'" src="'+name+(name.startsWith('friend')?'.webp':'.png')+'">'
 const get = s=>root.querySelector(s)
 const mix = arr=>{
  const a=[...arr]
  for(let n=a.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1)); [a[n],a[i]]=[a[i],a[n]]}
  return a
 }
 let order, round, choices, covered, done, drag, lastOrder
 function begin(replay) {
  stopDrag()
  order=replay?mix([0,1,2,3]):[0,1,2,3]
  if(lastOrder===order.join())order.push(order.shift())
  lastOrder=order.join()
  round=0
  prepare(replay)
 }
 function prepare(focus){
  done=false
  covered=round===2
  const key=order[round]
  const others=mix([0,1,2,3].filter(i=>i!==key)).slice(0,[1,1,2,3][round])
  choices=mix([...others,key])
  render(focus)
 }
 function render(focus){
  stopDrag()
  const key=order[round], friend=friends[key], total=round+Number(done), last=total===4
  const question=done?friend.name+' made this track!':covered?'Snow covered the trail!':'Which boot fits?'
  const prop=['flag','bench','sack','apple'][round]
  const progress=order.map((id,i)=>'<span class="'+(i<total?'stamped':i===round?'current':'')+'">'+(i<total?'★':i+1)+'</span>').join('')
  const trail=covered?'':Array.from({length:6},(_,j)=>asset('track'+key,'','trail mark'+j)).join('')
  const picture=covered?'<span class="noPrint" role="img" aria-label="Snow with no visible marks">?</span>':asset('track'+key,'Snow print with '+friend.marks,'printMark')
  root.innerHTML=`
  <div class="snowgame">
   <div class="view05 ${done?'solved':''} ${covered?'covered':''}">
    <div class="rail05"><div role="img" aria-label="${total} of 4 tracks solved" class="pass05">${progress}</div></div>
    <h3 tabindex="-1" id="question05">${question}</h3>
    <div class="land05"></div>${trail}
    ${done?asset('friend'+key,friend.name+' showing the boot','winner05'):asset(prop,'','prop05 '+prop)}
    <div class="lens05" id="target05">${picture}</div>
    ${done?'<div class="proof05">'+asset('boot'+key,'Boot with '+friend.marks)+'</div>':''}
    ${covered?'<div class="flurry05"></div>':''}
   </div>
   <div class="pad05">
    <p class="note05" id="message05" role="status" aria-live="polite">${done?friend.why:covered?'Can we tell who walked here?':'Tap a boot or drag it to the print.'}</p>
    ${done?`<div class="row"><button id="next05" class="yellow">${last?'Collect your badge ★':'Next track →'}</button><button id="why05" data-say="lesson" ${muted?'disabled':''}>▶ Hear why</button></div>`:
    `<div class="boots05" style="--count:${choices.length}">${choices.map(i=>`<button class="sole05" data-id="${i}" aria-label="${friends[i].name}’s boot with ${friends[i].marks}"><span>${asset('boot'+i)}</span>${friends[i].name}</button>`).join('')}</div>
    <div class="options05"><button id="clue05">${covered?'Another clue':'Hint'}</button><button id="hint05" class="sub05" data-say="prompt" ${muted?'disabled':''}>▶ Hear clue</button></div>`}
   </div>
  </div>
  <div class="foot05"><span>${total} of 4 tracks solved</span><button class="sub05" id="restart05">Start over</button></div>`
  if(done){
   get('#why05').onclick=()=>speak(lesson.lesson)
   get('#next05').onclick=()=>{
    speak('')
    if(last)return celebrate()
    round++;prepare(true)
    speak(covered?'Snow covered every mark. Can we tell?':'Who left this track? Compare each boot sole with the print.')
   }
  }else{
   for(const b of root.querySelectorAll('.sole05')){
    b.onclick=()=>choose(+b.dataset.id,b)
    b.onpointerdown=ev=>startDrag(ev,b)
   }
   get('#clue05').onclick=()=>{
    if(!covered){hint();return}
    covered=false;render(true);fx('yes')
    get('#message05').textContent='A fresh print! Now find its boot.'
    speak('Right! No print means we need another clue.')
   }
   get('#hint05').onclick=()=>speak(covered?'Snow covered every mark. Can we tell?':'Who left this track? Compare each boot sole with the print.')
  }
  get('#restart05').onclick=()=>{speak('');begin(true)}
  if(focus)get('#question05').focus({preventScroll:true})
 }
 function hint(){
  get('#message05').textContent=covered?'No marks? Ask for another clue.':friends[order[round]].hint
  speak(covered?'Snow covered every mark. Can we tell?':'Who left this track? Compare each boot sole with the print.')
  get('#target05').classList.add('magnify')
 }
 function choose(id,b){
  if(done||!b.isConnected)return
  if(covered||id!==order[round]){
   get('#message05').textContent=covered?'Snow hid every mark. Ask for another clue.':'Look again. '+friends[order[round]].hint
   if(!covered){
    const panel=get('.view05')
    panel.classList.add('compare05')
    panel.querySelector('.proof05')?.remove()
    panel.insertAdjacentHTML('beforeend','<div class="proof05">'+asset('boot'+id,'Compare with '+friends[id].marks)+'</div>')
   }
   b.classList.remove('retry05');void b.offsetWidth;b.classList.add('retry05')
   speak(covered?'Snow covered every mark. Can we tell?':'Try matching the shape, not the color.')
   return
  }
  done=true;render(true);fx('yes')
  const line=friends[id].name+' made the track!'
  speak(sounds[line]?line:'You found it!')
 }
 function celebrate(){
  stopDrag()
  root.innerHTML=`<div class="snowgame"><div class="view05 finale05">
    <h3 id="question05" tabindex="-1">Snow detective!</h3>
    <div class="medal05" role="img" aria-label="Golden snow detective badge">★</div>
    <div class="land05"></div>
    <div class="cast05">${order.map(i=>asset('friend'+i,friends[i].name)).join('')}</div></div>
    <div class="pad05"><p class="note05">You matched all four tracks and asked for a clue!</p>
    <div class="row"><button class="yellow" id="again05">Play again</button><a class="btn sea" href="#color">Color the scene</a></div></div></div>`
  get('#question05').focus({preventScroll:true})
  get('#again05').onclick=()=>{speak('');begin(true)}
  fx('yes');speak('You found it!')
 }
 function startDrag(ev,b){
  if(drag||ev.button!==0||!ev.isPrimary)return
  b.setPointerCapture(ev.pointerId)
  drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,b}
 }
 function overLens(e){
  const r=get('#target05').getBoundingClientRect()
  return e.clientX>=r.left-10&&e.clientX<=r.right+10&&e.clientY>=r.top-10&&e.clientY<=r.bottom+10
 }
 function stopDrag(){
  if(!drag)return
  const {b,id,ghost}=drag;drag=null
  if(b.hasPointerCapture(id))b.releasePointerCapture(id)
  ghost?.remove();b.classList.remove('moving05')
  get('#target05')?.classList.remove('over05')
 }
 // A completed drag removes the source. Mobile Chrome can swallow the next
 // compatibility click after that removal. Commit stationary Next taps directly.
 let advanceTouch
 root.addEventListener('touchstart',e=>{
  advanceTouch=e.target.id==='next05'&&e.touches.length===1?e.touches[0]:null
 },{passive:true})
 root.addEventListener('touchend',e=>{
  const a=advanceTouch,b=e.changedTouches[0];advanceTouch=null
  if(a&&b&&e.target.id==='next05'&&b.identifier===a.identifier&&!e.touches.length&&
     Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)<10&&e.cancelable){
   e.preventDefault();e.target.click()
  }
 },{passive:false})
 root.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return
   drag.ghost=drag.b.querySelector('img').cloneNode()
   drag.ghost.className='floating05';document.body.append(drag.ghost)
   drag.b.classList.add('moving05')
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'
  get('#target05').classList.toggle('over05',overLens(e))
 })
 root.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const {b,ghost}=drag
  stopDrag()
  if(!ghost)return
  // Consume only the compatibility click following this pointer release.
  const block=e=>{if(e.detail){e.stopImmediatePropagation();e.preventDefault()}b.removeEventListener('click',block,true)}
  b.addEventListener('click',block,true)
  setTimeout(()=>b.removeEventListener('click',block,true),120)
  if(overLens(e))choose(+b.dataset.id,b)
  else get('#message05').textContent='Drop it on the circle, or tap a boot.'
 })
 for(const kind of ['lostpointercapture','pointercancel'])root.addEventListener(kind,e=>{if(e.pointerId===drag?.id)stopDrag()})
 window.addEventListener('blur',stopDrag);window.addEventListener('hashchange',stopDrag)
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape')stopDrag()
  if(!e.target.matches('.sole05')||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  const items=[...root.querySelectorAll('.sole05')]
  items[(items.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+items.length)%items.length].focus()
 })
 begin(false)
}
