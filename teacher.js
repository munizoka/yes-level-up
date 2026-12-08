import {app,esc,render,message,btn,val,byId,codeCheck,bankFor,PACK_LABELS,LEVEL_NAMES,packsFor,levelForPack,isCorrect,safeFace,resultsFrom,rankHTML,podiumHTML,streakAt,rankings,showError,connect,statusLabel,errBox,connectLabel} from './common.js?v=20';
import {BoardGame,boardHTML,activePlayers,pendingRequests,canStartBoard,isBoardRoom,shatterBoardCard} from './board.js?v=20';
import {installSound,playSound,celebrateOnce} from "./fx.js?v=11";
installSound();
const bank=()=>bankFor(room?.public?.pack);
let boardGame=null,boardBusy=false,boardLastHTML=null,boardTimerInterval=null,lastTickKey=null,lastTickSecond=null,roomLastHTML=null;
let boardTimeout=null,boardTimeoutError=null;
function getBoard(){if(!boardGame||boardGame.key!=='yesBoard:'+me.uid+':'+code||boardGame.pack!==(room?.public?.pack||'legacy'))boardGame=new BoardGame(me.uid,code,room?.public?.pack);return boardGame}
function stopBoardTimer(){if(boardTimerInterval!==null){clearInterval(boardTimerInterval);boardTimerInterval=null}}
function updateBoardTimer(){
 const el=byId('boardTimer'),g=boardGame;
 if(!el||!g||!room||room.public.status!=='running'||!document.body.classList.contains('board-mode')){stopBoardTimer();return}
 const seconds=g.remaining(),answered=g.answered(),paused=g.clock?.pausedAt!=null,state=answered?'answered':seconds===0?'expired':paused?'paused':seconds<=10?'urgent':seconds<=15?'warning':'running';
 const v=byId('boardTimerValue'),label=byId('boardTimerLabel'),pause=byId('boardPause');
 if(v.textContent!==String(seconds))v.textContent=seconds;
 const message=answered?'Answered':seconds===0?"Time’s up!":paused?'Paused':'Time left';
 if(label.textContent!==message)label.textContent=message;
 el.dataset.state=state;el.style.setProperty('--remaining',seconds/(g.clock?.duration||30)*100+'%');
 if(pause){pause.textContent=paused?'Resume':'Pause';pause.disabled=seconds===0;pause.setAttribute('aria-pressed',String(paused))}
 const key=g.key+':'+g.index; if(key!==lastTickKey){lastTickKey=key;lastTickSecond=seconds}
 else if(seconds!==lastTickSecond){if(!paused&&!answered&&seconds<lastTickSecond){if(seconds>0&&seconds<=5)playSound('tick')}lastTickSecond=seconds}
 if(!answered&&seconds===0){stopBoardTimer();if(online&&!boardBusy&&boardTimeoutError!==key)beginBoardTimeout(g);else if(!online&&!boardBusy&&!app.querySelector('[data-action="board-next"]'))showBoard();return}
 if(answered||paused)stopBoardTimer();else if(boardTimerInterval===null)boardTimerInterval=setInterval(updateBoardTimer,200)
}
function cancelBoardTimeout(){
 const t=boardTimeout;if(!t)return;boardTimeout=null;clearTimeout(t.timer);t.effect.cleanup();boardBusy=false;
}
function sameBoardTimeout(t){return boardTimeout===t&&code===t.code&&boardGame===t.game&&room?.public?.status==='running'&&room.public.current===t.index&&isBoardRoom(room,t.game.marked)}
function beginBoardTimeout(g){
 if(boardBusy||!online||!g.expired()||!room||room.public.status!=='running'||room.public.current!==g.index)return;
 stopBoardTimer();boardBusy=true;playSound('timeup');
 const card=app.querySelector('.board-question');const t={code,game:g,index:g.index,card,effect:shatterBoardCard(card),timer:null};
 boardTimeout=t;t.timer=setTimeout(()=>advanceExpiredBoard(t),t.effect.duration);
}
async function advanceExpiredBoard(t){
 if(!sameBoardTimeout(t)){if(boardTimeout===t)cancelBoardTimeout();return}
 if(!online){cancelBoardTimeout();showBoard();return}
 try{
  // Transaction prevents duplicate advancement even if another tab advanced the room.
  const result=await F.runTransaction(path('public'),pub=>{
   if(!pub||pub.status!=='running'||pub.current!==t.index)return;
   return {...pub,...(t.index===t.game.bank.length-1?{status:'finished'}:{current:t.index+1})};
  },{applyLocally:false});
  if(!sameBoardTimeout(t))return;
  const pub=result.snapshot.val();
  if(pub&&(pub.status!=='running'||pub.current!==t.index)){room={...room,public:pub};renderRoom();return}
  throw Error('Não foi possível avançar. Tente continuar novamente.');
 }catch(e){
  if(!sameBoardTimeout(t))return;
  boardTimeoutError=t.game.key+':'+t.index;cancelBoardTimeout();showBoard();showError(e);
 }
}
function boardAnswerFeedback(g){const q=g.bank[g.index];playSound(q.type==='social'?'social':isCorrect(q,g.answers[g.index])?streakAt(g.answers,g.bank,g.index)>=3?'combo':'correct':'wrong')}
function endPresentation(){cancelBoardTimeout();boardTimeoutError=null;stopBoardTimer();if(reconcileTimer!==null){clearTimeout(reconcileTimer);reconcileTimer=null}document.body.classList.remove('board-mode');boardLastHTML=null;roomLastHTML=null;lastTickKey=null;lastTickSecond=null;boardGame=null;boardBusy=false}
function showBoard(){
 const g=getBoard();let arriving=false;
 if(boardTimeout){
  if(sameBoardTimeout(boardTimeout))return;
  arriving=boardTimeout.code===code&&room.public.status==='running'&&room.public.current!==boardTimeout.index;
  cancelBoardTimeout();boardTimeoutError=null;
 }
 if(!g.marked)g.activate();document.body.classList.add('board-mode');
 const html=boardHTML(g,room.public,online,boardBusy);
 if(html!==boardLastHTML||!app.querySelector('.board')){render(html);boardLastHTML=html}
 if(arriving)app.querySelector('.board-question')?.classList.add('board-arrival');
 const field=byId('boardAnswer');if(field&&field.value!==g.draft)field.value=g.draft;
 updateBoardTimer();if(room.public.status==='finished')celebrateOnce('board:'+code)
}
async function startGame(){
 if(!room||room.public.status!=='lobby'||boardBusy)return;
 if(!online)throw Error('Aguarde a conexão com o Firebase.');
 if(pendingRequests(room))throw Error('Aguarde a entrada dos participantes.');
 if(!canStartBoard(room)){await F.update(path('public'),{status:'running',current:0,startedAt:stamp()});return}
 // Transaction prevents switching to the whiteboard if a student joins during startup.
 const g=getBoard(),c=code;boardBusy=true;
 const r=path();try{
  const result=await F.runTransaction(r,data=>{
   if(!canStartBoard(data))return;
   return {...data,public:{...data.public,mode:'classic',status:'running',current:0,startedAt:stamp()}};
  },{applyLocally:false});
  if(!result.committed)throw Error('A sala mudou. Confira os participantes e clique em iniciar novamente.');
  g.activate();if(code===c){room=result.snapshot.val();boardGame=g;}
 }finally{if(code===c){boardBusy=false;if(room)renderRoom()}}
}
async function boardNext(){
 if(!room||!isBoardRoom(room,getBoard().marked)||boardBusy||!online||room.public.status!=='running')return;
 const g=getBoard();g.round(room.public.current);if(g.expired()){boardTimeoutError=null;beginBoardTimeout(g);return}if(!g.answered())return;
 const c=code,i=room.public.current;boardBusy=true;showBoard();
 try{await F.update(path('public'),i===bank().length-1?{status:'finished'}:{current:i+1})}finally{if(code===c){boardBusy=false;if(room)renderRoom()}}
}
async function boardFullscreen(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(document.documentElement.requestFullscreen){try{await document.documentElement.requestFullscreen();return}catch{}}
 const e=byId('error');if(e)e.textContent='Use F11 para abrir a tela cheia no computador.';
}
let reconcileTimer=null;
function scheduleReconcile(){if(reconcileTimer!==null)return;reconcileTimer=setTimeout(()=>{reconcileTimer=null;reconcile().catch(showError)},70)}
let F,me,code='',room=null,listener=null,online=false,roomIndex={},syncing=false,loginBusy=false;
const stamp=()=>F.serverTimestamp();
const path=(s='')=>F.ref(F.db,'rooms/'+code+(s?'/'+s:''));
const safeCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n&31]).join('');
function setConnection(){let el=byId('connection');if(el){el.textContent=online?'':'○ Reconectando ao Firebase…';el.hidden=online;el.setAttribute('role','status')}}
function login(){endPresentation();render('<section class="card stack"><div class="eyebrow">Área privada · Teacher</div><h2>Boas-vindas, professor!</h2><p class="muted">Apenas contas autorizadas podem administrar partidas.</p><form id="loginForm" class="stack"><div class="field"><label for="email">E-mail</label><input type="email" id="email" autocomplete="username" required></div><div class="field"><label for="password">Senha</label><input type="password" id="password" autocomplete="current-password" required></div><button class="btn" type="submit">Entrar</button></form>'+errBox+'</section>')}
const courseFamily=level=>level.replace(/ \d+$/,'').toLowerCase().replace(/ /g,'-');
async function dashboard(){
 endPresentation(); if(listener){listener();listener=null}code='';room=null;sessionStorage.removeItem('yesTeacherRoom');
 render('<section class="card stack"><h2>Carregando salas…</h2>'+connectLabel+errBox+'</section>');
 let snap=await F.get(F.ref(F.db,'teacherRooms/'+me.uid));roomIndex=snap.val()||{};
 // Limpeza oportunista de salas expiradas, sem Cloud Functions/cron.
 for(let [c,expiry] of Object.entries(roomIndex)){if(codeCheck(c)&&typeof expiry==='number'&&expiry<=Date.now()){try{await F.update(F.ref(F.db),{['rooms/'+c]:null,['teacherRooms/'+me.uid+'/'+c]:null});delete roomIndex[c]}catch(e){console.warn('Limpeza pendente',e.code)}}}
 render('<div class="stack"><div class="row between"><span class="pill">🔒 Professor autorizado</span><button class="btn secondary slim" data-action="logout">Sair da conta</button></div><section class="card stack"><div class="eyebrow">Create a game</div><h2>Crie uma partida</h2><div class="field"><label for="level">Nível do curso</label><select id="level" class="course-select" data-course="'+courseFamily(LEVEL_NAMES[0])+'">'+LEVEL_NAMES.map(l=>'<option data-course="'+courseFamily(l)+'">'+esc(l)+'</option>').join('')+'</select></div><div class="field"><label for="pack">Rodada</label><select id="pack">'+packsFor('Finders 1').map(([id,label])=>'<option value="'+id+'">'+esc(label)+'</option>').join('')+'</select></div><div class="field"><label for="mode">Modo de jogo</label><select id="mode"><option value="classic">Classic · Professor controla as perguntas</option><option value="race">Race · Cada aluno avança no próprio ritmo</option></select></div>'+btn('create','Criar sala')+connectLabel+errBox+'</section><section class="card stack"><h3>Minhas salas abertas</h3>'+ (Object.keys(roomIndex).length?Object.keys(roomIndex).map(c=>'<button class="btn secondary" data-open="'+esc(c)+'">'+esc(c)+' · Reabrir sala</button>').join(''):'<p class="muted">Nenhuma sala aberta.</p>')+'</section></div>');setConnection()
}
async function create(){
 if(!online)throw Error('Aguarde a conexão com o Firebase.');
 let mode=val('mode')==='race'?'race':'classic';let pack=val('pack'),level=val('level');if(!Object.hasOwn(PACK_LABELS,pack)||!LEVEL_NAMES.includes(level)||levelForPack(pack)!==level)throw Error('Selecione uma rodada.');let expiry=Date.now()+24*3600e3;
 for(let attempt=0;attempt<5;attempt++){let c=safeCode();try{await F.update(F.ref(F.db),{['rooms/'+c]:{owner:me.uid,public:{level,mode,status:'lobby',current:0,total:bankFor(pack).length,...(pack==='legacy'?{}:{pack}),expiresAt:expiry,createdAt:stamp()}},['teacherRooms/'+me.uid+'/'+c]:expiry});openRoom(c);return}catch(e){if(attempt===4){if(pack!=='legacy'&&/permission.?denied/i.test(e?.code||e?.message||''))throw Error('Atualize as regras do Realtime Database para liberar este nível. O Finders 1 continua disponível.');throw e}}}
}
function openRoom(c){if(!codeCheck(c))return;endPresentation();if(listener)listener();code=c;room=null;sessionStorage.setItem('yesTeacherRoom',c);render('<section class="card stack"><h2>Carregando sala '+esc(c)+'…</h2></section>');listener=F.onValue(path(),s=>{room=s.val();if(!room){if(boardGame)boardGame.clear();dashboard().catch(showError);return}renderRoom();scheduleReconcile()},showError)}
async function reconcile(){
 if(syncing||!room||!online)return;
 let updates={},roster=room.public.roster||{},requests=room.requests||{},scores=room.public.scores||{},submissions=room.answers||{};
 for(let [uid,p] of Object.entries(requests)){if(!roster[uid]&&room.public.status==='lobby'){updates['public/roster/'+uid]={name:'Player '+uid.slice(0,5).toUpperCase(),face:safeFace(p.face),status:'pending'}}}
 for(let [uid,p] of Object.entries(roster)){if(p.status==='removed')continue;let calc=resultsFrom(submissions[uid],bank());let current=scores[uid]||{};if(['points','correct','best','answered'].some(k=>calc[k]!==current[k]))updates['public/scores/'+uid]=calc}
 if(!Object.keys(updates).length)return;syncing=true;let ok=false;try{await F.update(path(),updates);ok=true}finally{syncing=false;if(ok&&room)scheduleReconcile()}
}
function renderRoom(){
 if(!room)return;if(isBoardRoom(room,getBoard().marked)){showBoard();return}cancelBoardTimeout();stopBoardTimer();document.body.classList.remove('board-mode');boardLastHTML=null;const pub=room.public,roster=pub.roster||{},requests=room.requests||{},scores=pub.scores||{},active=Object.entries(roster).filter(([,p])=>p.status!=='removed'),pending=Object.values(roster).filter(p=>p.status==='pending').length;
 const link=new URL('index.html',location.href);link.searchParams.set('room',code);
 let moderation=Object.entries(requests).filter(([id])=>roster[id]?.status!=='removed').map(([uid,p])=>{let r=roster[uid];return '<div class="mod-player"><div class="row between"><div class="row"><span class="mod-face">'+safeFace(p.face)+'</span><div><span class="muted small">Apelido recebido · privado</span><div class="raw-name">'+esc(p.name)+'</div></div></div><span class="pill mod-'+(r?.status||'pending')+'">'+esc(({approved:'Aprovado',masked:'Ocultado',renamed:'Renomeado',pending:'Pendente'})[r?.status]||'Pendente')+'</span></div><div class="public-name"><span class="muted small">Visível aos alunos</span><strong>'+esc(r?.name||'Aguardando…')+'</strong></div><div class="muted small">'+(room.presence?.[uid]?'● Conectado':'○ Offline')+' · '+(scores[uid]?.answered||0)+'/'+bank().length+' respostas</div><div class="mod-actions"><button class="btn secondary slim" data-mod="approve" data-uid="'+uid+'">Aprovar</button><button class="btn secondary slim" data-mod="mask" data-uid="'+uid+'">Ocultar</button><button class="btn secondary slim" data-mod="rename" data-uid="'+uid+'">Renomear</button><button class="btn secondary slim danger-text" data-mod="remove" data-uid="'+uid+'">Remover</button></div></div>'}).join('');
 let answered=active.filter(([uid])=>room.answers?.[uid]?.[pub.current]!==undefined).length;
 const completion=active.length?Math.round(answered/active.length*100):0;
 let control=pub.status==='lobby'?'<div class="qr" id="qr"></div><p class="muted" style="text-align:center">Código: <strong>'+code+'</strong></p>'+btn('copy','Copiar link de entrada',true)+btn('start','Iniciar partida',false,boardBusy||pendingRequests(room))+(!active.length&&!pendingRequests(room)?'<div class="note">Sem participantes? Ao iniciar, o jogo será exibido no quadro interativo.</div>':''):pub.status==='running'?(pub.mode==='classic'?'<h3>Questão '+(pub.current+1)+' de '+bank().length+'</h3><p>'+esc(bank()[pub.current].prompt)+'</p><p class="muted">'+answered+' de '+active.length+' responderam.</p><div class="accuracy-track" role="progressbar" aria-label="Respostas recebidas" aria-valuenow="'+completion+'" aria-valuemin="0" aria-valuemax="100"><div style="width:'+completion+'%"></div></div>'+btn('next',pub.current===bank().length-1?'Finalizar partida':'Próximo desafio'): '<p class="muted">'+active.filter(([u])=>scores[u]?.answered===bank().length).length+' de '+active.length+' terminaram.</p>'+btn('finish','Finalizar partida')):'<h3>Partida finalizada 🏆</h3><p class="muted">Revise os resultados antes de excluir a sala.</p>';
 let recap=pub.status==='finished'?'<section class="card stack"><h2>Revisão da turma</h2><p class="muted">Acertos e participação por questão, sem histórico permanente.</p>'+bank().map((q,i)=>{let answers=active.map(([uid])=>room.answers?.[uid]?.[i]).filter(a=>a!==undefined);let correct=answers.filter(a=>isCorrect(q,a)).length;return '<div class="mod-player"><strong>'+(i+1)+'. '+esc(q.prompt)+'</strong><div class="small muted">'+esc(q.skill)+' · '+(q.type==='social'?answers.length+' de '+active.length+' participaram':correct+' de '+active.length+' acertaram · '+answers.length+' responderam')+'</div>'+(q.type==='social'?'':'<div class="small">Gabarito: '+esc(q.answer)+'</div>')+'</div>'}).join('')+'</section>':'';
 const html='<div class="stack"><div class="row between"><button class="btn secondary slim" data-action="dashboard">← Minhas salas</button><span class="pill">'+esc(statusLabel(pub.status))+'</span></div><div class="teacher-grid"><section class="card stack"><div class="eyebrow">Sala '+code+'</div><h2>'+esc(pub.level)+'</h2><p class="muted small">'+esc(PACK_LABELS[pub.pack]||PACK_LABELS.legacy)+'</p><div class="row"><span class="pill">'+active.length+' participantes</span><span class="pill">'+(pub.mode==='classic'?'Classic':'Race')+'</span></div>'+control+connectLabel+errBox+'</section><section class="card stack"><h2>Ranking público</h2>'+(pub.status==='finished'?podiumHTML(roster,scores):'')+rankHTML(roster,scores)+'</section></div>'+recap+'<section class="card stack"><div class="row between"><h2>Moderação privada</h2><span class="pill">'+pending+' pendentes</span></div><p class="muted">Somente apelidos aprovados ou seguros aparecem na turma.</p>'+(moderation||'<p class="muted">Nenhum aluno entrou ainda.</p>')+'</section><button class="btn secondary danger-text" data-action="close">Encerrar sala e excluir dados</button></div>';
 if(html!==roomLastHTML||!byId('connection')){const oldQR=byId('qr');render(html);roomLastHTML=html;const qr=byId('qr');if(qr&&oldQR?.dataset.room===code){qr.replaceWith(oldQR)}else if(qr&&window.QRCode){new QRCode(qr,{text:link.href,width:220,height:220,correctLevel:QRCode.CorrectLevel.M});qr.dataset.room=code}}
 setConnection();if(pub.status==='finished')celebrateOnce('teacher:'+code)

}
async function moderate(uid,action){
 if(!room?.requests?.[uid])return;let p=room.requests[uid],prev=room.public.roster?.[uid],fallback='Player '+uid.slice(0,5).toUpperCase();let name=fallback,status='masked';
 if(action==='approve'){name=p.name;status='approved'}else if(action==='rename'){let n=prompt('Novo apelido visível para a turma:',prev?.name||fallback);if(n===null)return;n=n.trim().slice(0,18);if(!n)return;name=n;status='renamed'}else if(action==='remove'){if(!confirm('Remover este aluno da sala?'))return;await F.update(path(),{['public/roster/'+uid]:{name:'Removed',face:safeFace(p.face),status:'removed'},['requests/'+uid]:null,['answers/'+uid]:null,['presence/'+uid]:null,['public/scores/'+uid]:null});return}
 await F.set(path('public/roster/'+uid),{name,face:safeFace(p.face),status})
}
async function close(){if(!room||!confirm('Excluir definitivamente os dados desta partida?'))return;const c=code,g=boardGame;await F.update(F.ref(F.db),{['rooms/'+c]:null,['teacherRooms/'+me.uid+'/'+c]:null});g?.clear();await dashboard()}
app.addEventListener('change',e=>{if(e.target.id==='level'){e.target.dataset.course=courseFamily(e.target.value);const select=byId('pack');if(select)select.innerHTML=packsFor(e.target.value).map(([id,label])=>'<option value="'+id+'">'+esc(label)+'</option>').join('')}});
app.addEventListener('input',e=>{if(e.target.id==='boardAnswer'&&room&&isBoardRoom(room,getBoard().marked))getBoard().draft=e.target.value});
app.addEventListener('submit',async e=>{if(e.target.id==='board-answer-form'){e.preventDefault();if(!boardBusy&&room&&room.public.status==='running'&&isBoardRoom(room,getBoard().marked)){const g=getBoard();g.round(room.public.current);if(g.expired()){updateBoardTimer();return}if(g.text(val('boardAnswer'))){boardAnswerFeedback(g);showBoard();}else showError(Error('Digite uma resposta de até 80 caracteres.'))}return}if(e.target.id!=='loginForm')return;e.preventDefault();if(loginBusy)return;loginBusy=true;try{await F.signInWithEmailAndPassword(F.a,val('email'),byId('password').value)}catch(e){showError(e)}finally{loginBusy=false}});
app.addEventListener('click',async e=>{let b=e.target.closest('button');if(!b||b.disabled)return;try{if(b.dataset.boardChoice!=null||b.dataset.boardLetter!=null||b.dataset.boardSlot!=null){if(boardBusy||!room||room.public.status!=='running'||!isBoardRoom(room,getBoard().marked))return;const g=getBoard();g.round(room.public.current);if(b.dataset.boardChoice!=null){if(g.choose(Number(b.dataset.boardChoice)))boardAnswerFeedback(g)}else if(b.dataset.boardLetter!=null)g.letter(Number(b.dataset.boardLetter));else g.remove(Number(b.dataset.boardSlot));showBoard();return}if(b.dataset.open){openRoom(b.dataset.open);return}if(b.dataset.mod){await moderate(b.dataset.uid,b.dataset.mod);return}switch(b.dataset.action){case'logout':if(listener){listener();listener=null}await F.signOut(F.a);break;case'dashboard':await dashboard();break;case'create':b.disabled=true;try{await create()}finally{b.disabled=false}break;case'copy':{let link=new URL('index.html',location.href);link.searchParams.set('room',code);try{await navigator.clipboard.writeText(link.href);b.textContent='Link copiado!'}catch{prompt('Copie o link:',link.href)}break}case'start':await startGame();break;case'board-check':if(!boardBusy&&room&&isBoardRoom(room,getBoard().marked)&&room.public.status==='running'){const g=getBoard();g.round(room.public.current);if(g.check())boardAnswerFeedback(g);showBoard()}break;case'board-spoke':if(!boardBusy&&room&&isBoardRoom(room,getBoard().marked)&&room.public.status==='running'){const g=getBoard();g.round(room.public.current);if(g.spoke())boardAnswerFeedback(g);showBoard()}break;case'board-pause':case'board-add':case'board-reset':{if(room?.public?.status==='running'&&isBoardRoom(room,getBoard().marked)&&!boardBusy){const g=getBoard();g.round(room.public.current);if(b.dataset.action==='board-pause')g.togglePause();else if(b.dataset.action==='board-add')g.addTime();else g.resetClock();updateBoardTimer()}break}case'board-next':await boardNext();break;case'board-fullscreen':await boardFullscreen();break;case'next':if(room.public.current>=bank().length-1)await F.update(path('public'),{status:'finished'});else await F.update(path('public'),{current:room.public.current+1});break;case'finish':await F.update(path('public'),{status:'finished'});break;case'close':await close();break}}catch(e){showError(e)}});
document.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest('input,textarea,select,[contenteditable]')||!document.body.classList.contains('board-mode')||room?.public?.status!=='running'||boardBusy)return;let key=e.key.toLowerCase();if((key==='enter'||key===' ')&&e.target?.closest('button'))return;let button=key==='enter'?app.querySelector('[data-action="board-next"]'):key===' '?byId('boardPause'):/^[a-d]$/.test(key)?app.querySelector('[data-board-choice="'+(key.charCodeAt(0)-97)+'"]'):null;if(button&&!button.disabled){e.preventDefault();button.click()}});
(async()=>{try{F=await connect();if(!F)return;await F.setPersistence(F.a,F.browserSessionPersistence);F.onValue(F.ref(F.db,'.info/connected'),s=>{online=!!s.val();setConnection();if(!online&&boardTimeout){boardTimeout.effect.cleanup();if(boardTimeout.card)boardTimeout.card.inert=true}if(room&&document.body.classList.contains('board-mode'))renderRoom();if(online&&room)scheduleReconcile()});F.onAuthStateChanged(F.a,async user=>{try{if(!user||user.isAnonymous){me=null;login();return}let ok=(await F.get(F.ref(F.db,'teachers/'+user.uid))).val();if(ok!==true){await F.signOut(F.a);login();showError(Error('Conta sem permissão de professor.'));return}me=user;let saved=sessionStorage.getItem('yesTeacherRoom');if(saved&&codeCheck(saved))openRoom(saved);else await dashboard()}catch(e){showError(e)}})}catch(e){showError(e)}})();
