import { firebaseConfig } from './firebase-config.js';
import { BANK, FACES, PACKS, PACK_LABELS, bankFor, LEVEL_NAMES, packsFor, levelForPack } from './questions.js?v=10';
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
