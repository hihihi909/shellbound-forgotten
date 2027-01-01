(()=>{'use strict';
const avatars=[{name:'Moss Scout',color:0xffffff,mark:0x9ccb74},{name:'Azure Knight',color:0x75c9ff,mark:0x8de8ff},{name:'Ember Ranger',color:0xff926d,mark:0xffdb8c},{name:'Amethyst Mage',color:0xe6a0ff,mark:0xe9b4fd}];
const powers={
glider:{name:'Wingcap • hold jump to glide / tap again to lift',color:0xffca75},
frost:{name:'Frostcap • freeze targets with B',color:0x72dfff},
ember:{name:'Embercap • fast flaming shots',color:0xff8c58},
bubble:{name:'Bubblecap • one-hit shield',color:0x79f3bb},
spring:{name:'Springcap • super jumps',color:0xffa1e3},
volt:{name:'Voltcap • quick pulse bolts',color:0xf7ef81}
};
let selected=0,preview=null;
try{selected=Math.max(0,Math.min(3,Number(localStorage.getItem('shellbound.avatar'))||0))}catch{}
function choose(i){selected=Math.max(0,Math.min(3,i));try{localStorage.setItem('shellbound.avatar',String(selected))}catch{};const dialog=document.getElementById('avatar-picker');dialog?.querySelectorAll('[data-avatar]').forEach((e,n)=>e.setAttribute('aria-pressed',String(n===selected)));const label=document.getElementById('avatar-label');if(label)label.textContent='Hero: '+avatars[selected].name;if(preview?.active)apply(preview);}
function apply(p){if(p?.setTint)p.setTint(avatars[selected].color);return p}
function registerPreview(p){preview=p;return apply(p)}
function init(p){p.ability=p.scene.registry?.get('shellPower')||'none';apply(p);if(p.scene.add?.graphics)p.powerFX=p.scene.add.graphics().setDepth(3);}
function set(p,kind){p.ability=kind;p.scene.registry?.set('shellPower',kind);p.liftUsed=false;apply(p);return kind}
function clear(p){set(p,'none');p.powerFX?.clear()}
function drop(scene,block){let i=scene._powerDropCount||0;scene._powerDropCount=i+1;const num=Number(String(scene.levelId).match(/\d+/)?.[0]||1);const kinds=['glider','frost','ember','bubble','spring','volt','oneup','star','mushroom'];return kinds[(num-1+i)%kinds.length]}
function tintItem(item,k){if(powers[k])item.setTint(powers[k].color)}
function collect(scene,p,k){if(!powers[k])return false;set(p,k);if(p.powerState==='SMALL')p.grow();const pop=scene.add.text(p.x,p.y-30,powers[k].name,{fontFamily:'monospace',fontSize:'11px',color:'#ffffff',wordWrap:{width:170},align:'center'}).setOrigin(.5).setStroke('#17263d',3).setDepth(12);scene.tweens.add({targets:pop,y:pop.y-24,alpha:0,delay:600,duration:1000,onComplete:()=>pop.destroy()});return true}
function motion(p,body,ground,held,pressed,launched,now){p.glideActive=false;if(ground){p.liftUsed=false;p.liftUntil=0}
if(p.ability==='spring'&&launched&&!ground&&body.velocity.y<0)body.setVelocityY(body.velocity.y*1.13);else if(p.ability==='spring'&&launched&&ground)body.setVelocityY(-570);
if(p.ability!=='glider'||ground||p.jumpWindupUntil)return;
if(pressed&&!launched&&!p.liftUsed){p.liftUsed=true;p.liftUntil=now+480;body.setVelocityY(-265)}
if(held&&now<(p.liftUntil||0)){body.setGravityY(-420);p.glideActive=true}
else if(held&&body.velocity.y>0){body.setGravityY(-330);body.setVelocityY(Math.min(78,body.velocity.y));p.glideActive=true}
}
function draw(p){const g=p.powerFX;if(!g)return;g.clear();if(!p.active||!p.visible||p.isDead||!p.body?.enable)return;const x=p.x,y=p.y,z=p.baseScale||1;g.fillStyle(avatars[selected].mark,.95);if(selected===1){g.fillRect(x-5*z,y-12*z,10*z,3*z)}else if(selected===2){g.fillTriangle(x+3*z,y-9*z,x+11*z,y-3*z,x+3*z,y-2*z)}else if(selected===3){g.fillTriangle(x-6*z,y-10*z,x,y-18*z,x+7*z,y-10*z)}
if(p.ability==='glider'){g.fillStyle(0xffd59a,.86);const flap=p.glideActive?10+Math.sin(p.scene.time.now/65)*3:5;g.fillTriangle(x-5*z,y-2*z,x-(12+flap)*z,y-11*z,x-10*z,y+8*z);g.fillTriangle(x+5*z,y-2*z,x+(12+flap)*z,y-11*z,x+10*z,y+8*z);g.lineStyle(1,0x8d532d,1);g.strokeLineShape({x1:x-7*z,y1:y-1*z,x2:x-(12+flap)*z,y2:y-11*z});}else if(p.ability==='bubble'){g.lineStyle(2,0x89f8cd,.78);g.strokeCircle(x,y,17*z)}else if(powers[p.ability]){g.fillStyle(powers[p.ability].color,.95);g.fillCircle(x+(p.flipX?-9:9)*z,y,3*z)}}
function shot(scene,p,ball,dir){const k=p.ability;if(k==='frost'){ball.setData('shellShot','frost');ball.setTint(0x86e9ff);ball.setVelocity(dir*310,-15)}else if(k==='ember'){ball.setTint(0xff7e31);ball.setVelocity(dir*410,20)}else if(k==='volt'){ball.setTint(0xfff788);ball.setVelocity(dir*500,-30)}}
function hit(scene,enemy,ball){if(ball.getData?.('shellShot')==='frost'&&!enemy.shellFrozen){enemy.shellFrozen=true;enemy.setTint(0x9fdaff);enemy.setVelocityX(0);enemy.body.moves=false;scene.time.delayedCall(1800,()=>{if(enemy.active&&enemy.shellFrozen){enemy.shellFrozen=false;enemy.body.moves=true;enemy.clearTint()}});scene.sparkle(enemy.x,enemy.y,0x8ae7ff);scene.poof(ball);return true}if(enemy.shellFrozen){enemy.body.moves=true;enemy.shellFrozen=false}return false}
function protect(scene,p){if(p.ability==='bubble'){clear(p);p.invulnerable=true;scene.sparkle(p.x,p.y,0x79f3bb);scene.time.delayedCall(950,()=>{if(p.active)p.invulnerable=false});return true}if(p.ability!=='none')clear(p);return false}
window.ShellPowers={avatars,powers,choose,apply,registerPreview,init,set,clear,drop,tintItem,collect,motion,draw,shot,hit,protect};
const trigger=document.getElementById('avatar-launch'),dialog=document.getElementById('avatar-picker');
if(trigger&&dialog){trigger.addEventListener('click',()=>{choose(selected);dialog.showModal()});dialog.querySelectorAll('[data-avatar]').forEach((e,n)=>e.addEventListener('click',()=>{choose(n);dialog.close()}));dialog.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());choose(selected);}
})();