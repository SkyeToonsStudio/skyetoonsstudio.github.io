/* The Missing Mitten | self-checking discovery trays. No network or timers. */
(function(){
'use strict';
const ink='#18344f', gold='#ffca4c', red='#df4251', blue='#2878d9', teal='#009988', cream='#fff9e9';
const palette=[red,teal,blue,'#9452ac'];
const wrap=(body,view='0 0 100 100')=>`<svg aria-hidden="true" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" fill="${cream}" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const path=(d,c='none',extra='')=>`<path d="${d}" fill="${c}" ${extra}/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const at=(x,y,size,body)=>`<g transform="translate(${x},${y}) scale(${size})">${body}</g>`;
const motifs={
 star:path('M50 10 62 37 92 40 69 61 75 90 50 76 24 90 30 60 8 40 38 37Z',gold),
 dot:dot(50,50,33,blue)+dot(40,40,8,cream),
 stripes:path('M15 32H85 M15 60H85','none','stroke="#fff5be" stroke-width="14"'),
 wheel:dot(50,50,40,cream)+path('M50 10V90M10 50H90M22 22L78 78M22 78L78 22','none','stroke-width="7"')+dot(50,50,9,gold),
 zigzag:path('M9 47 29 23 50 47 71 23 91 47M9 79 29 55 50 79 71 55 91 79','none','stroke-width="8"'),
 dots:dot(50,20,11,cream)+dot(50,50,11,cream)+dot(50,80,11,cream),
 heart:path('M50 88C-20 40 23-4 50 31C77-4 120 40 50 88Z','#ff8181')
};
const mitten=(k,flip=false)=>`<g transform="${flip?'translate(100,0) scale(-1,1)':''}">${path('M28 80Q20 74 7 51C0 38 15 29 26 43V31C26-4 82-4 82 31V59Q82 75 72 80Z',red)+path('M35 31Q35 17 51 14','none','stroke="#ffb79c" stroke-width="5"')+at(30,16,.5,motifs[k])+box(22,73,59,20,6,cream)+path('M31 78V88M41 78V88M51 78V88M61 78V88M71 78V88','none','stroke="#9acad7"')}</g>`;
const sole=k=>path('M23 81Q22 66 18 46C9-8 91-8 82 46Q78 66 77 81C74 101 26 101 23 81Z','#9bd9f6')+at(19,6,.62,motifs[k])+path('M29 69H71M32 78H68M39 86H61');
const apple=path('M50 31C25 9 4 38 15 66S38 96 50 88C64 96 82 92 88 62S72 13 50 31Z',red)+path('M49 33 44 10M25 52Q26 41 36 40','none','stroke-width="5"')+path('M50 26Q53 4 77 8Q70 25 50 26Z','#81c96d');
const train=box(9,44,78,32,9,red)+box(52,15,36,55,5,teal)+box(60,24,20,21,3,cream)+box(46,10,48,9,4,gold)+box(22,24,14,20,2,blue)+box(18,22,22,7,3,gold)+dot(25,76,13,ink)+dot(25,76,6,cream)+dot(68,76,18,ink)+dot(68,76,9,gold);
const ticket=path('M5 24H95V40C81 40 81 60 95 60V76H5V60C19 60 19 40 5 40Z',gold)+box(19,30,62,40,5,teal)+at(24,32,.36,motifs.star)+path('M68 33V67','none','stroke="#fff" stroke-dasharray="3 6"');
const bell=dot(50,14,8,gold)+path('M17 68C34 56 11 20 50 20S66 56 83 68Z',gold)+box(12,64,76,22,10,'#ff9938')+'<ellipse cx="50" cy="76" rx="31" ry="8" fill="#60301a"/>'+dot(50,76,7,gold)+path('M32 46Q33 33 44 31','none','stroke="white" stroke-width="5"');
const drum=box(12,31,76,57,9,red)+path('M14 43 32 78 50 43 68 78 86 43','none','stroke="#ffdf89" stroke-width="5"')+box(9,77,82,10,4,teal)+box(8,25,84,17,7,cream)+path('M8 5 35 30M90 5 65 30','none','stroke-width="6"')+dot(35,30,6,gold)+dot(65,30,6,gold);
const ice=path('M12 25 43 10 88 22 88 72 55 90 12 77Z','#9bdeff')+path('M12 25 55 37 88 22 43 10Z','#efffff')+path('M55 37 88 22 88 72 55 90Z','#4cace0')+path('M21 53V37L36 41','none','stroke="white" stroke-width="5"');
const water=path('M50 9C43 30 16 51 22 70C29 99 76 98 79 67C80 46 57 29 50 9Z','#43baff')+path('M33 64Q34 74 44 77','none','stroke="white" stroke-width="6"');
const rays=Array.from({length:8},(_,j)=>`<g transform="rotate(${j*45},50,50)">${path('M50 6V16','none','stroke="#de8210" stroke-width="6"')}</g>`).join('');
const sun=rays+dot(50,50,25,gold)+path('M41 45V48 M59 45V48 M43 56Q50 64 57 56');
const snow=Array.from({length:6},(_,j)=>`<g transform="rotate(${j*60},50,50)">${path('M50 6V50M38 15 50 27 62 15','none','stroke="#247fb9" stroke-width="6"')}</g>`).join('');
const art={ice,water,train,ticket,mitten:mitten('dot').replace(red,'#139858'),bell,drum,sun,snow,apple,
 passenger:dot(26,38,16,'#b47545')+dot(74,38,16,'#b47545')+dot(50,55,34,'#df9965')+dot(36,48,3,ink)+dot(64,48,3,ink)+dot(50,66,16,cream)+dot(50,59,5,ink)+path('M45 70Q50 76 55 70'),
 snowman:dot(50,67,27,cream)+dot(50,32,21,cream)+box(31,44,38,10,4,red)+dot(43,28,2,ink)+dot(58,28,2,ink)+path('M49 34 75 38 49 41Z',gold)+dot(50,64,2,ink)+dot(50,75,2,ink),
 go:dot(50,50,40,teal)+path('M19 41H51V23L81 50 51 77V59H19Z',cream),
 slow:dot(50,50,36,cream)+path('M50 50V24M50 50 67 58','none','stroke-width="7"')+dot(50,50,5,red),
 fast:path('M10 28H42M7 49H30M10 72H42','none','stroke-width="5"')+at(33,12,.73,motifs.wheel),
 glow:path('M38 69C37 53 21 54 21 34C21-2 79-2 79 34C79 54 63 53 62 69Z',gold)+box(36,66,28,19,4,teal)+path('M40 76H60M46 89H54'),
 boat:path('M8 61H93L75 84H24Z',red)+path('M46 9V57H12ZM54 18V57H84Z',gold),
 hat:box(19,21,62,53,15,teal)+box(19,56,62,18,4,gold)+box(6,68,88,12,5,teal),
 bed:box(8,44,84,30,4,'#be7950')+box(5,23,10,62,3,'#be7950')+box(85,34,10,51,3,'#be7950')+box(16,34,26,15,5,cream)+box(39,39,45,24,3,teal)
};
const shuffle=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const button=(key,body,label='',state='')=>`<button type="button" data-choice="${key}" ${state}>${body}${label?'<span>'+label+'</span>':''}</button>`;
const row=(n,html)=>`<div class="ml-row" style="--cols:${n}">${html}</div>`;
function startGame(i,root,say=()=>{},fx=()=>{}){
 root.classList.add('game');
 let rnd=0,score=0,feedback='',done=false,action=null,task='',view='',show='',hint='';
 let pickup=[],pause=null,deck,picked,pairs,taps,sequence,answer,chosen,apples,aligned,temp,story,order,hidden,rounds;
 const start=()=>{
 pickup=[];pause=null;rnd=score=taps=0;done=false;feedback='';picked=-1;pairs=[];aligned=false;temp='ice';story=[];chosen=[];hidden=true;
 deck=shuffle(['star','dot','stripes','star','dot','stripes']);apples=2;
 sequence=[['bell','drum'],['bell','bell','drum'],['drum','drum','bell']];
 order=shuffle([0,1,2]);if((i===10&&order.join('')==='201')||(i===8&&order.join('')==='012'))order.reverse();rounds=[0,3,4,3,3,4,3,3,3,3,3][i]; render()
 };
 function notice(s){feedback=s;render();say(s)}
 function hit(s){score++;fx('yes');done=score>=rounds;feedback=s;render();say(s)}
 function draw(){
 view='';hint='';show='';task='';
 switch(i){
 case 1:{
 task='Find three pairs';
 hint='Tap two mittens with matching marks.';
 view=row(3,deck.map((k,j)=>button(j,wrap(mitten(k,deck.indexOf(k)!==j)),pairs.includes(j)?'✓':'',`aria-label="${k} mitten ${j+1}" aria-pressed="${j===picked}" ${pairs.includes(j)?'disabled':''}`)).join(''));
 action=k=>{let j=+k;if(picked===j){picked=-1;feedback='';return render()}if(picked<0){picked=j;feedback='Pick its partner.';render();return}let old=picked;picked=-1;if(deck[old]===deck[j]){pairs.push(old,j);hit(score===2?'Three pairs! Six mittens.':'A matching pair!')}else{picked=j;notice('Different marks. Match the mitten you just chose.')}};
 break}
 case 2:{
 let [word,num,parts]=[['train',1,'Train'],['ticket',2,'Tick, et'],['snowman',2,'Snow, man'],['passenger',3,'Pas, sen, ger']][rnd];
 task='Tap the beats';hint='Say the word. Tap once for each part.';
 view=row(2,button('listen',wrap(art[word]),'Hear '+word)+button('tap',wrap(ticket),'Tap here'))+
 '<div class="ml-holes">'+[0,1,2,3].map(n=>'<b class="'+(n<taps?'ml-punch':'')+'">'+(n<taps?n+1:'')+'</b>').join('')+'</div>'+
 row(2,button('clear','','Clear taps')+button('check','','Check'));
 action=k=>{if(k==='listen')return say(word);if(k==='clear'){taps=0;feedback='';return render()}if(k==='tap'){taps=Math.min(4,taps+1);feedback=taps+' tap'+(taps===1?'':'s');return render()}if(taps!==num){taps=0;return notice('Try again. Say it slowly. '+parts+'.')}taps=0;rnd=Math.min(3,rnd+1);hit(word+'. '+num+(num===1?' beat.':' beats.'))};
 break}
 case 3:{
 let unit=sequence[rnd],line=unit.concat(unit);answer=line.pop();task='What comes next?';hint='Tap to listen. Drag or tap the missing sound.';
 view=row(line.length+1,line.map((a,j)=>button('hear'+j,wrap(art[a]),'',`aria-label="Hear ${a}"`)).join('')+'<div class="ml-slot ml-add" data-pocket="0">'+(pause?wrap(art[answer]):'?')+'</div>')+row(2,['bell','drum'].map(a=>button(a,wrap(art[a]),a==='bell'?'Bell • ding':'Drum • boom')).join(''));
 action=k=>{if(k.startsWith('hear'))return say(line[+k.slice(4)]==='bell'?'Ding!':'Boom!');if(k!==answer)return notice('Find the part that repeats. Listen from the start.');pause=()=>{rnd++};hit('Yes! '+unit.map(a=>a==='bell'?'ding':'boom').join(', ')+', twice.')};
 break}
 case 4:{
 let stage=[['under the bridge',1],['between the trees',2],['over the bridge',0]][rnd];task='Put the ticket '+stage[0]+'.';hint='Find the right place for Lulu.';
 show=task;
 const tree=`<g stroke-width="1.5">${box(8,23,5,18,1,'#ad643a')+path('M10 0 0 20H5L0 32H21L16 20H21Z',teal)}</g>`;
 view='<div class="ml-bridge"><img draggable="false" class="snow" src="DoubleBridge.png" alt="The large arch over the river and two snowy trees on the right">'+['over','under','between'].map((k,j)=>button(j,chosen[0]===j?'<img class="pass" src="RailPass.svg" alt="">':'<i></i>', '',`aria-label="${k}"`)).join('')+'</div>'+(!pause?'<div class="ticketdock"><img src="RailPass.svg" draggable="false" alt="Green train ticket with gold star"> Drag the ticket or tap a ring</div>':'');
  action=k=>{chosen=[+k];if(+k!==stage[1])return notice('Try again. Look '+stage[0]+'.');pause=()=>{rnd++;chosen=[]};hit('Yes, '+stage[0]+'!')};
 break}
 case 5:{
 let owners=['Molly','Star','Bella','Parker'],types=['zigzag','dots','heart','wheel'];let f=[0,1,-1,2][rnd];task='Who left this track?';hint='Compare each boot sole with the print.';
 let boot=j=>box(25,10,46,66,6,palette[j])+box(20,4,56,14,6,gold)+box(23,58,71,31,12,palette[j])+box(19,79,76,12,5,ink)+at(-4,10,.88,sole(types[j]));
 view='<div class="ml-print">'+(f<0?wrap(snow):wrap(sole(types[f])))+'</div>'+row(4,types.map((_,j)=>button(j,wrap(boot(j)),owners[j])).join(''))+row(1,button(-1,'','We need another clue'));
 action=k=>{if(+k!==f)return notice(f<0?'Snow covered every mark. Can we tell?':k==='-1'?'Look for a clue.':'Try matching the shape, not the color.');rnd=Math.min(3,rnd+1);hit(f<0?'Right! No print means we need another clue.':owners[f]+' made the track!')};
 break}
 case 6:{
 const n=[2,4,1][rnd], ids=[0,1,2,3,4], filled=j=>j<n||pickup.some(o=>o.dest===j)
 task='How many more make five?';hint='Drag an apple to an empty pocket or tap to pack it.'
 show=task+' Tap one apple at a time. Count the new apples.'
 const fruit='<img class="fruit6" src="apple6.png" draggable="false" alt="">'
 view='<div class="ml-pack">'+row(5,ids.map(j=>'<div data-pocket="'+j+'" class="ml-slot '+(filled(j)?'taken '+(j<n?'given6':'added6'):'ml-add')+'">'+(filled(j)?fruit:j+1)+'</div>').join(''))+'</div>'+row(5,ids.map(j=>{
 const used=j<n||pickup.some(o=>o.src===j)
 return button(j,used?'✓':fruit,'','aria-label="Apple '+(j+1)+'" data-fruit="'+j+'" '+(used?'disabled':''))
 }).join(''))+row(2,button('undo','','Take one out')+button('check','','Check'))
 if(score>rnd){
 task='Five apples packed!'
 hint='You started with '+n+' and added '+(5-n)+'.'
 show=feedback
 const tray=document.createElement('div')
 tray.innerHTML=view
 view=tray.querySelector('.ml-pack').outerHTML+
 '<div class="sum6" aria-label="'+feedback+'"><b class="given6">'+n+'</b><span>+</span><b class="added6">'+(5-n)+'</b><span>=</span><b class="total6">5</b></div>'+
 (done?'':button('more6','','Next pack →'))
 action=k=>{if(k==='more6'){rnd++;pickup=[];feedback='';render()}}
 break
 }
 action=(k,dest)=>{
 if(k==='undo'){pickup.pop();feedback='';return render()}
 if(k==='check'){if(pickup.length+n!==5)return notice('Look for an empty space.');return hit(n+' plus '+(5-n)+' makes five!')}
 if(dest===undefined)dest=ids.find(j=>!filled(j))
 if(dest===undefined||filled(dest)||+k<n||pickup.some(o=>o.src===+k))return
 pickup.push({src:+k,dest});notice(['','One','Two','Three','Four'][pickup.length])
 }
 break}
 case 7:{
 let [options,target]=[[['go','sun'],'go'],[['fast','slow'],'slow'],[['glow','bed'],'glow']][rnd];
 task='What rhymes with snow?';hint='Hear each word. Then choose the matching ending.';
 view='<div class="ml-snow">'+button('hear-snow',wrap(snow),'Hear snow')+'</div>'+row(2,options.map(k=>button('hear-'+k,wrap(art[k]),'Hear '+k)).join(''))+row(2,options.map(k=>button(k,'','Choose '+k)).join(''));
 action=k=>{if(k.startsWith('hear-'))return say(k.slice(5));if(k!==target)return notice(k+' and snow have different endings. Try again.');rnd=Math.min(2,rnd+1);hit(target+' and snow rhyme!')};
 break}
 case 8:{
 task='Short, longer, longest';hint=aligned?'Choose the shortest scarf left on the line.':'Tap the line-up button to compare lengths.';
 const scarves=['Yellow','Red','Blue'];
 view=row(3,order.map(j=>{let y=aligned?4:[58,32,5][j],h=[41,65,93][j],c=[gold,red,blue][j];let scarf=box(10,y,30,h,3,c)+box(8,y,34,9,2,c)+path('M14 '+(y+h)+'v6m7-6v6m8-6v6m7-6v6')+path('M12 '+(y+h-8)+'h26','none','stroke="white" stroke-width="4"');return button(j,wrap(scarf,'0 0 50 108'),chosen.includes(j)?'✓ '+(j+1):scarves[j],(!aligned||chosen.includes(j))?'disabled':'')}).join(''))+row(1,button('align','',aligned?'Tops aligned':'Line up the tops',aligned?'disabled':''));
 action=k=>{if(k==='align'){aligned=true;return notice('Look at the bottom ends. Which is shortest?')}if(+k!==score)return notice('Check the ends again.');chosen.push(+k);hit(['Yellow is shortest.','Red is longer.','Blue is longest!'][+k])};
 break}
 case 9:{
 let want=['water','ice','water'][rnd];
 task=pause?(temp==='ice'?'Frozen!':'Melted!'):want==='water'?'Can you melt the ice?':'Can you freeze the water?';hint='Choose what to change. This model speeds up time.';show=task;
 view='<div class="ml-state">'+wrap(art[temp])+'<b>'+(temp==='water'?'Liquid water':'Solid ice')+'</b></div>'+row(2,button('water',wrap(sun),'Warm it')+button('ice',wrap(snow),'Cool it'));
 action=k=>{if(k!==want)return notice(k==='water'?'It is still liquid. Try cooling it.':'It is still ice. Try warming it.');temp=k;pause=()=>{rnd++};hit(k==='water'?'The ice melted into water.':'The water froze into ice!')};
 break}
 case 10:{
 task=['What happened first?','What happened next?','What happened last?'][rnd];hint='Build the adventure from left to right.';show=task;
 let cards=['ticket','train','mitten'],all=['train','mitten','ticket'];
 view=row(3,cards.map((k,j)=>'<div class="ml-slot">'+(story.includes(k)?wrap(art[k]):['First','Next','Last'][j])+'</div>').join(''))+row(3,order.map(n=>{let k=all[n];return button(k,wrap(art[k]),k,story.includes(k)?'disabled':'')}).join(''));
 action=k=>{if(k!==cards[rnd])return notice(['How did we get on the train?','What did we ride?','What warmed the other paw?'][rnd]);story.push(k);pause=()=>{rnd++};hit(['First, we found a ticket.','Next, we rode the train.','Last, we found the missing mitten!'][score])};
 break}
 }
 }
 function render(){
 const focus=root.contains(document.activeElement)?document.activeElement.dataset.choice:null;
 draw();
 if(i===4 && pause){
 const phrase=['Under the bridge','Between the trees','Over the bridge'][rnd]
 view='<div class="solved04" inert>'+view+'</div><div class="answer04">'+phrase+'</div>'+(done?'':button('next','','Next turn →'))
 hint=done?'':'Look where your ticket landed.'
 task='You found it!'
 }else if(pause&&!done) {view='<div class="ml-locked" inert>'+view+'</div>'+button('next','','Next turn');hint='Look at what changed.'}
 let trophy=['','Three matching pairs','Four words tapped','Three patterns','Three positions','Four clues','Three full packs','Three rhymes','Three scarves','Three changes','One whole story'][i];
 let finish=['','star','ticket','bell','ticket','heart','apple','snow','star','water','mitten'][i];
 let recap=['','Try matching socks at home.','Clap the parts of your name.','Make your own repeating sound.','Put your hands over your head.','What shape is on your shoe?','Show five fingers another way.','Can you say another rhyme?','Find a shorter piece of paper.','What would happen in the freezer?','Tell it back to a friend.'][i];
 root.innerHTML=`<div class="ml-tray ml-n${i}">
 <div class="ml-top"><span>${score} / ${rounds}</span><button type="button" data-choice="speak">▶ Hear clue</button></div>
 <div class="ml-task">${done?trophy+'!':task}</div>
 <p class="ml-hint">${done?recap:hint}</p>
 ${done&&i!==6&&i!==4?'<div class="ml-finish">'+(i===9?wrap(water):i===10?row(3,story.map(w=>wrap(art[w])).join('')):i===8?row(3,['Yellow','Red','Blue'].map((x,j)=>wrap(box(30,0,40,35+j*30,4,[gold,red,blue][j]))).join('')):wrap(art[finish]||motifs[finish]))+'</div>':view}
 <div class="ml-feedback" role="status">${feedback}</div>
 <button class="ml-reset" type="button" data-choice="reset">${done?'Play again':'Start over'}</button></div>`;
 if(focus!==null&&focus!==undefined){
  let next=pause&&!done?root.querySelector('[data-choice=next]'):[...root.querySelectorAll('button:enabled')].find(el=>el.dataset.choice===focus);
  (next||root.querySelector(done?'.ml-reset':'.ml-row button:enabled')||root.querySelector('button')).focus({preventScroll:true});
 }
 }
 if(i===6||i===3){
 let drag=null,block=false
 const pocket=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.ml-add[data-pocket]')
 const clean=()=>{if(!drag)return;drag.ghost.remove();drag.b.style.opacity='';root.querySelectorAll('.near6').forEach(x=>x.classList.remove('near6'));drag=null}
 root.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||drag)return
 block=false
 const b=e.target.closest(i===3?'button[data-choice=bell],button[data-choice=drum]':'[data-fruit]:enabled');if(!b||pause||done)return
 const ghost=b.querySelector(i===3?"svg":"img").cloneNode(true);ghost.setAttribute('class','drag6')
 drag={b,ghost,id:e.pointerId,x:e.clientX,y:e.clientY}
 b.setPointerCapture(e.pointerId)
 }
 root.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let {b,ghost,x,y}=drag
 if(!ghost.isConnected){
 if(Math.hypot(e.clientX-x,e.clientY-y)<6)return
 document.body.append(ghost);b.style.opacity='.35'
 }
 ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'
 let drop=pocket(e)
 root.querySelectorAll('[data-pocket]').forEach(el=>el.classList.toggle('near6',el===drop))
 }
 root.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dest=pocket(e),key=drag.b.dataset.choice,moved=drag.ghost.isConnected
 clean();if(!moved)return
 block=true;e.preventDefault()
 if(dest&&root.contains(dest)){fx('tap');action(key,+dest.dataset.pocket)}
 else root.querySelector('.ml-feedback').textContent=i===3?'Drag to the question mark.':'Try an empty pocket.'
 }
 root.onpointercancel=root.onlostpointercapture=clean
 root.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();e.stopImmediatePropagation();block=false}},true)
 }
 root.onclick=e=>{let b=e.target.closest('[data-choice]');if(!b||!root.contains(b)||b.disabled)return;
 let k=b.dataset.choice;
 if(k==='speak')return say(i===6&&score>rnd?feedback:done?recapText():pause?feedback:show||task+' '+hint);
 if(k==='reset')return start();if(k==='next'){pause();pause=null;feedback='';render();if(i===4)say(show);return}if(pause||done)return;
 fx('tap');action(k)
 };
 function recapText(){return root.querySelector('.ml-hint').textContent}
 start()
}
window.startGame=startGame;
})();