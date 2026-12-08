import { firebaseConfig } from './firebase-config.js';
import { BANK, FACES, PACKS, PACK_LABELS, bankFor, LEVEL_NAMES, packsFor, levelForPack } from './questions.js?v=17';
export {BANK,FACES,PACKS,PACK_LABELS,bankFor,LEVEL_NAMES,packsFor,levelForPack};
export const app=document.getElementById('app');
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const render=h=>app.innerHTML='<div class="screen">'+h+'</div>';
export const message=(m,heading='Atenção')=>render('<section class="card stack"><h2>'+esc(heading)+'</h2><p class="muted">'+esc(m)+'</p></section>');
export const btn=(a,t,secondary=false,disabled=false)=>'<button class="btn '+(secondary?'secondary':'')+'" data-action="'+a+'" '+(disabled?'disabled':'')+'>'+t+'</button>';
export const byId=id=>document.getElementById(id);
export const val=id=>byId(id)?.value?.trim()||'';
export const codeCheck=s=>/^[A-Z2-9]{8}$/.test(s);
export const safeFace=f=>FACES.includes(f)?f:'🐱';
export const normalizeCode=s=>s.toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,8);
export const cleanText=s=>String(s??'').replace(/\s+/g,' ').trim();
export const normalizeText=s=>cleanText(s).normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase().replace(/[.!?]+$/,'').trim();
export const isCorrect=(q,v)=>q.type==='text'?v!==undefined&&[q.answer,...(q.aliases||[])].some(a=>normalizeText(a)===normalizeText(v)):v===q.answer;
export const writingHint=q=>q.hint?'<div class="writing-hint" id="writingHint"><span class="writing-hint-label">Hint</span><span>'+esc(q.hint)+'</span>'+(q.pattern?'<strong class="writing-pattern" aria-label="Spelling clue">'+esc(q.pattern)+'</strong>':'')+'</div>':'';
export const answerLabel=(q,a)=>q.type==='social'&&!q.options&&a==='Done'?'Participou':a;
export const validText=v=>typeof v==='string'&&cleanText(v).length>0&&v.length<=80;
export const resultsFrom=(answers,bank=BANK)=>{let points=0,correct=0,streak=0,best=0,answered=0;for(let i=0;i<bank.length;i++){const a=answers?.[i];if(a===undefined){streak=0;continue}answered++;if(bank[i].type==='social')continue;if(isCorrect(bank[i],a)){streak++;best=Math.max(best,streak);correct++;points+=100+Math.min(50,(streak-1)*10)}else streak=0}return {points,correct,best,answered}};
export const rankings=(roster={},scores={})=>Object.entries(roster).filter(([,p])=>p.status!=='removed').map(([id,p])=>({id,name:p.name,face:safeFace(p.face),points:scores[id]?.points||0,answered:scores[id]?.answered||0})).sort((a,b)=>b.points-a.points||b.answered-a.answered||a.name.localeCompare(b.name));
export const rankHTML=(roster,scores,me)=>rankings(roster,scores).map((p,i)=>'<div class="rank '+(p.id===me?'me':'')+'"><strong>#'+(i+1)+'</strong><span class="face">'+p.face+'</span><span class="wide">'+esc(p.name)+'</span><span class="points">'+p.points+' XP</span></div>').join('')||'<p class="muted">Nenhum participante ainda.</p>';
export function shuffled(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
export function showError(e){let text=e?.code==='PERMISSION_DENIED'||e?.code==='permission-denied'?'Operação não permitida. Confira as permissões e o estado da sala.':e?.message||String(e);let n=byId('error');if(n){n.textContent=text;n.className='notice-error'}else message(text)}
export async function connect(){
 if(!firebaseConfig.apiKey||!firebaseConfig.databaseURL||!firebaseConfig.projectId){message('O projeto Firebase ainda precisa ser configurado. Siga o guia LEIA-ME e preencha firebase-config.js. O treino offline continua disponível.','Configuração pendente');return null}
 const base='https://www.gstatic.com/firebasejs/12.11.0/';
 const [core,auth,rtdb]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')]);
 const f=core.initializeApp(firebaseConfig);const a=auth.getAuth(f),db=rtdb.getDatabase(f);
 return {a,db,...auth,...rtdb};
}
export function statusLabel(v){return ({lobby:'Aguardando alunos',running:'Em andamento',finished:'Finalizada'})[v]||'Desconhecido'}
export const errBox='<div id="error" role="alert"></div>';
export const connectLabel='<div class="connection" id="connection">Conectando…</div>';

// Same scoring formula and stored score fields; display individual rewards locally.
export function streakAt(answers,bank,i=bank.length-1){let streak=0;for(let k=0;k<=i;k++){const q=bank[k],a=answers[k];if(a===undefined){streak=0;continue}if(q.type==='social')continue;streak=isCorrect(q,a)?streak+1:0}return streak}
export function rewardAt(answers,bank,i){const q=bank[i];if(!q||q.type==='social'||!isCorrect(q,answers[i]))return 0;return 100+Math.min(50,Math.max(0,streakAt(answers,bank,i)-1)*10)}
export const rewardHTML=(answers,bank,i)=>{const reward=rewardAt(answers,bank,i);return reward?'<span class="reward-chip">+'+reward+' XP</span>':''};
export const comboHTML=(answers,bank,i)=>{const streak=streakAt(answers,bank,i);return '<span class="combo-chip'+(streak>=3?' hot':'')+'">🔥 '+streak+' combo</span>'};
export const choiceLabel=(i,option)=>'<span class="choice-key" aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span class="choice-text">'+esc(option)+'</span>';
export function podiumHTML(roster,scores,me){
 const top=rankings(roster,scores).filter(p=>p.answered>0).slice(0,3);if(top.length<2)return '';
 return '<div class="podium" aria-label="Top players">'+top.map((p,i)=>'<div class="podium-place place-'+(i+1)+(me===p.id?' podium-me':'')+'"><span class="podium-medal">'+['🥇','🥈','🥉'][i]+'</span><span class="podium-avatar">'+p.face+'</span><strong>'+esc(p.name)+'</strong><span class="podium-xp">'+p.points+' XP</span></div>').join('')+'</div>'
}
export function accuracyHTML(correct,total){const pct=total?Math.round(correct/total*100):0;return '<div class="accuracy"><div class="row between"><span>Accuracy</span><strong>'+pct+'%</strong></div><div class="accuracy-track" role="progressbar" aria-label="Accuracy" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><div style="width:'+pct+'%"></div></div></div>'}
