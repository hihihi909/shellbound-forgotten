/* Original Shellbound soundtrack: "Crystal Caravan".
   Bright retro arcade instrumentation and an original 16-bar melody.
   Web Audio generated at playback; no external recordings. */
(function(){
'use strict';
const safeGet=(k)=>{try{return localStorage.getItem(k)}catch{return null}};
const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let enabled=safeGet('shellbound.music')!=='off', volume=Math.max(0,Math.min(1,Number(safeGet('shellbound.music-volume')??.42))),globalMuted=false;
let ctx=null,master=null,timer=null,requested=false,paused=false,unlocked=false,theme='overworld',step=0,next=0;
const chords=[[62,66,69],[59,62,66],[55,59,62],[57,61,64],[62,66,69],[64,67,71],[55,59,62],[57,61,64],[59,62,66],[55,59,62],[62,66,69],[64,67,71],[55,59,62],[57,61,64],[59,62,66],[62,66,69]];
const melody=[
[74,0,69,71,76,0,73,71],[71,74,0,66,69,74,0,78],
[79,0,76,74,71,0,74,71],[73,76,0,69,71,0,73,69],
[78,74,71,0,69,74,76,0],[76,79,83,0,79,76,0,74],
[71,0,74,78,76,0,74,71],[73,0,71,69,76,73,0,69],
[66,69,74,0,71,69,74,0],[71,74,79,0,76,74,71,0],
[74,76,78,81,0,78,74,0],[79,76,74,0,71,76,79,0],
[74,71,0,67,71,74,79,0],[76,73,0,69,71,73,76,0],
[78,74,71,0,69,71,74,78],[76,73,71,69,74,0,0,0]
];
const active=()=>requested&&!paused&&enabled&&!globalMuted&&!document.hidden;
const tempo=()=>theme==='underground'?116:theme==='snow'?124:136;
const freq=m=>440*2**((m-69)/12);
function tone(m,t,d,amp,type='triangle'){
 if(!m||!ctx||!master)return;
 const osc=ctx.createOscillator(),g=ctx.createGain();osc.type=type;osc.frequency.value=freq(m);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.008);g.gain.exponentialRampToValueAtTime(Math.max(.0001,amp*.45),t+d*.50);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 osc.connect(g);g.connect(master);osc.start(t);osc.stop(t+d+.02);
}
function tick(t,d,hi){
 const osc=ctx.createOscillator(),g=ctx.createGain();osc.type='triangle';osc.frequency.setValueAtTime(hi?1500:125,t);osc.frequency.exponentialRampToValueAtTime(hi?250:55,t+.04);
 g.gain.setValueAtTime(hi?.012:.040,t);g.gain.exponentialRampToValueAtTime(.0001,t+.055);osc.connect(g);g.connect(master);osc.start(t);osc.stop(t+.061);
}
function schedule(){
 if(!ctx||ctx.state!=='running'||!active())return;
 const d=60/tempo()/2;
 if(next<ctx.currentTime-.10)next=ctx.currentTime+.04;
 while(next<ctx.currentTime+.13){
  let bar=Math.floor(step/8)%16,sub=step%8,ch=chords[bar],note=melody[bar][sub];
  const octave=theme==='underground'?-12:0;
  if(note)tone(note+octave,next,d*(sub%2?.72:.89),.12,theme==='snow'?'sine':'triangle');
  if(sub===0||sub===3||sub===4||sub===6){let root=ch[sub===3?1:sub===6?2:0]-24;tone(root,next,d*1.55,.105,'triangle');}
  if(sub===1||sub===5){tone(ch[1],next,d*.65,.033,'triangle');tone(ch[2],next,d*.65,.022,'triangle');}
  if(sub===0||sub===4)tick(next,d,false);if(sub===2||sub===6)tick(next,d,true);
  step=(step+1)%128;next+=d;
 }
}
function gate(){
 if(!ctx||!master)return;
 const on=active()&&unlocked&&ctx.state==='running';
 const now=ctx.currentTime;master.gain.cancelScheduledValues(now);master.gain.setTargetAtTime(on?volume*.58:0,now,.035);
 if(on){if(!timer){next=now+.045;timer=setInterval(schedule,65);schedule()}}
 else if(timer){clearInterval(timer);timer=null}
}
function unlock(){
 if(!unlocked){try{ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);unlocked=true}catch{return}}
 if(ctx?.state==='suspended')ctx.resume().then(gate).catch(()=>{});else gate();
}
document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
document.addEventListener('keydown',unlock,{capture:true,passive:true});
document.addEventListener('visibilitychange',gate);
window.ShellMusic={
 start(kind){theme=kind||'overworld';requested=true;paused=false;step=0;gate()},
 stop(){requested=false;paused=false;gate()},
 pause(){paused=true;gate()},
 resume(){paused=false;gate()},
 setMuted(v){globalMuted=!!v;gate()},
 setEnabled(v){enabled=!!v;safeSet('shellbound.music',enabled?'on':'off');gate()},
 setVolume(v){volume=Math.max(0,Math.min(1,v));safeSet('shellbound.music-volume',volume);gate()},
 get enabled(){return enabled},get volume(){return volume}
};
const dlg=document.getElementById('game-settings'),swap=document.getElementById('swap-controls'),music=document.getElementById('music-toggle'),slider=document.getElementById('music-volume'),label=document.getElementById('swap-state');
const sync=()=>{const side=document.getElementById('touch-controls')?.classList.contains('swapped');label.textContent=side?'Joystick right · buttons left':'Joystick left · buttons right';music.textContent=enabled?'Music: On':'Music: Off';music.setAttribute('aria-pressed',String(enabled));slider.value=String(Math.round(volume*100));};
window.ShellSettings={open(){sync();if(!dlg.open){if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','')}},close(){if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')}};
document.getElementById('settings-launch').addEventListener('click',()=>window.ShellSettings.open());
document.getElementById('settings-done').addEventListener('click',()=>window.ShellSettings.close());
swap.addEventListener('click',()=>setTimeout(sync,0));
music.addEventListener('click',()=>{window.ShellMusic.setEnabled(!enabled);sync()});
slider.addEventListener('input',()=>window.ShellMusic.setVolume(+slider.value/100));
dlg.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();window.ShellSettings.close()}});
dlg.addEventListener('keyup',e=>e.stopPropagation());sync();
})();
