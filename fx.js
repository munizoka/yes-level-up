// Tiny synthesized sound effects: no audio files, network requests or database writes.
let audioContext=null, soundEnabled=true;
try{soundEnabled=localStorage.getItem('yesSound')!=='off'}catch{}
function unlockAudio(){
 if(!soundEnabled)return;
 try{if(!audioContext){const Audio=window.AudioContext||window.webkitAudioContext;if(Audio)audioContext=new Audio()}if(audioContext?.state==='suspended')audioContext.resume().catch(()=>{})}catch{}
}
export function installSound(){
 const header=document.querySelector('header');if(!header||document.getElementById('yesSound'))return;
 const b=document.createElement('button');b.id='yesSound';b.type='button';b.className='sound-toggle';
 const update=()=>{b.textContent=soundEnabled?'🔊 Sound':'🔇 Sound';b.setAttribute('aria-pressed',String(soundEnabled));b.setAttribute('aria-label',soundEnabled?'Mute sound effects':'Enable sound effects')};
 update();header.appendChild(b);
 document.addEventListener('pointerdown',unlockAudio,{capture:true,passive:true});document.addEventListener('keydown',unlockAudio,{capture:true});
 b.addEventListener('click',()=>{soundEnabled=!soundEnabled;try{localStorage.setItem('yesSound',soundEnabled?'on':'off')}catch{}update();if(soundEnabled){unlockAudio();playSound('tap')}});
}
export function playSound(kind){
 if(!soundEnabled||!audioContext||audioContext.state!=='running')return;
 const tones={tap:[[520,0,.07]],correct:[[523,0,.11],[659,.1,.12],[784,.2,.16]],combo:[[523,0,.08],[659,.08,.08],[784,.16,.09],[1047,.25,.19]],wrong:[[330,0,.15],[262,.13,.18]],social:[[523,0,.12],[698,.12,.14]],tick:[[660,0,.07]],timeup:[[392,0,.18],[294,.18,.23]],finish:[[523,0,.12],[659,.12,.12],[784,.24,.12],[1047,.36,.35]]}[kind];
 if(!tones)return;
 try{const start=audioContext.currentTime;for(const [hz,delay,duration] of tones){const o=audioContext.createOscillator(),gain=audioContext.createGain(),t=start+delay;o.type='sine';o.frequency.value=hz;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(kind==='tick'?.035:.075,t+.015);gain.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(gain);gain.connect(audioContext.destination);o.start(t);o.stop(t+duration+.02);o.onended=()=>{o.disconnect();gain.disconnect()}}}catch{}
}
const celebrated=new Set();
export function celebrateOnce(key){
 if(celebrated.has(key))return;celebrated.add(key);playSound('finish');
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const el=document.createElement('div');el.className='celebration';el.setAttribute('aria-hidden','true');
 for(let i=0;i<28;i++){const p=document.createElement('i');p.style.setProperty('--x',((i*37)%101)+'vw');p.style.setProperty('--delay',((i%7)*.065)+'s');p.style.setProperty('--rot',((i*67)%360)+'deg');p.style.setProperty('--piece',['#ed2939','#ffc75b','#ef8c9a','#b9182a','#f9e1e3'][i%5]);el.append(p)}
 document.body.append(el);setTimeout(()=>el.remove(),2400);
}
