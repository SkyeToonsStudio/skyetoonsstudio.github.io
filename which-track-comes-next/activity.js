const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const voice=new Audio(),bg=new Audio(''+num+'.mp3')
let muted=false,serial=0,ac=null
function quiet(){serial++;voice.pause();window.speechSynthesis?.cancel();bg.volume=.55}
function say(s){quiet();if(muted||!s)return;let id=serial;bg.volume=.08
 const end=()=>{if(id===serial)bg.volume=.55}
 const fallback=()=>{if(id!==serial)return;if(!window.speechSynthesis){end();return}let v=new SpeechSynthesisUtterance(s);v.lang='en-US';v.rate=.88;v.onend=v.onerror=end;speechSynthesis.speak(v)}
 if(sounds[s]){voice.src=sounds[s];voice.onended=end;voice.play().catch(fallback)}else fallback()
}
function fx(type){if(muted)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()
 const a=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=type==='yes'?560+idx*19:305+idx*17;o.frequency.exponentialRampToValueAtTime(o.frequency.value*(type==='yes'?1.5:.6),a+.11);g.gain.setValueAtTime(.055,a);g.gain.exponentialRampToValueAtTime(.0001,a+.2);o.connect(g).connect(ac.destination);o.start();o.stop(a+.21)}catch(e){}}
$('#mute').onclick=()=>{muted=!muted;quiet();bg.pause();musicLabel();$('#mute').textContent=muted?'Unmute':'Mute';all('[data-say],#music').forEach(b=>b.disabled=muted)}
function musicLabel(){$('#music').textContent=bg.paused?'Song intro':'Stop intro'}
bg.volume=.55;bg.onended=musicLabel;$('#music').onclick=()=>{quiet();if(bg.paused){bg.currentTime=0;bg.play().then(musicLabel)}else{bg.pause();musicLabel()}}
all('[data-say]').forEach(b=>b.onclick=()=>say(b.dataset.say==='steps'?lesson.steps.join(' '):lesson[b.dataset.say]))
window.addEventListener('pagehide',()=>{quiet();bg.pause()})
function show(){let id=location.hash.slice(1);if(!['play','color','try','print'].includes(id))id='play';quiet()
 all('section').forEach(el=>el.hidden=el.id!==id);all('.tabs a').forEach(b=>{if(b.hash==='#'+id)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
window.addEventListener('hashchange',()=>{show();$('.tabs').scrollIntoView()});show()
window.startGame(idx,$('#tray'),say,fx)
const pal='Red:e13949 Orange:ff8834 Gold:ffb51e Yellow:ffde45 Lemon:fff89e Lime:b5df37 Green:54b844 Forest:128258 Mint:79e7bd Teal:11b8b1 Sky:74d6ff Blue:2488ee Navy:183666 Violet:6843b8 Lilac:cba1ff Berry:a62269 Pink:fa71a8 Blush:ffc7d9 Peach:ffbb8d Tan:ddb277 Brown:965434 Gray:99a8bb Black:171d2e White:ffffff'.split(' ')
let col,historyStack=[],parts=all('#canvas [data-paint]')
function select(b){all('.colors button').forEach(o=>o.setAttribute('aria-pressed',String(b===o)));col=b.dataset.val;$('#status').textContent=b.title+' selected'}
pal.forEach(p=>{let [name,h]=p.split(':'),b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--c','#'+h);b.dataset.val='#'+h;b.onclick=()=>{select(b);fx('tap')};$('.colors').append(b)})
select($('.colors button'))
function change(list,c){historyStack.push(list.map(e=>[e,e.getAttribute('fill')]));list.forEach(e=>e.setAttribute('fill',c));$('#undo').disabled=false}
parts.forEach(e=>{e.setAttribute('role','button');e.setAttribute('tabindex','0');e.setAttribute('aria-label',e.dataset.paint);e.onclick=()=>{change([e],col);fx('tap')};e.onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();e.click?e.click():e.onclick()}}})
$('#undo').onclick=()=>{historyStack.pop()?.forEach(([e,c])=>e.setAttribute('fill',c));$('#undo').disabled=!historyStack.length}
$('#clear').onclick=()=>change(parts,'#ffffff')
$('#save').onclick=()=>{let svg=$('#canvas svg').cloneNode(true);svg.querySelectorAll('[data-paint]').forEach(e=>e.removeAttribute('tabindex'));let img=new Image();img.onload=()=>{let c=document.createElement('canvas');c.width=2000;c.height=1500;c.getContext('2d').drawImage(img,0,0,2000,1500);let a=document.createElement('a');a.download='Mitten-'+num+'.png';a.href=c.toDataURL();a.click()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg))}
