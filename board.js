import {cardPrompt,wordCardsForm,writingHint,esc,bankFor,shuffled,resultsFrom,PACK_LABELS,isCorrect,answerLabel,validText,cleanText,comboHTML,rewardHTML,choiceLabel,accuracyHTML} from './common.js?v=19';

// No student data or extra database schema: only temporary class answers in this tab.
export function activePlayers(room){return Object.values(room?.public?.roster||{}).filter(p=>p.status!=='removed')}
export function pendingRequests(room){return Object.keys(room?.requests||{}).some(id=>!room?.public?.roster?.[id])}
export function canStartBoard(room){return !!room&&room.public?.status==='lobby'&&!activePlayers(room).length&&!pendingRequests(room)}
export function isBoardRoom(room,marked=false){
 if(!room||!['running','finished'].includes(room.public?.status)||activePlayers(room).length||pendingRequests(room))return false;
 return marked||(room.public.mode==='classic'&&!Object.keys(room.public.roster||{}).length&&!Object.keys(room.requests||{}).length);
}
export class BoardGame{
 constructor(uid,code,pack,storage=sessionStorage){
  this.key='yesBoard:'+uid+':'+code;this.pack=pack||'legacy';this.storage=storage;this.bank=bankFor(pack);this.answers={};this.marked=false;this.index=-1;this.tiles=[];this.options=[];this.letters=[];this.draft='';this.clock=null;
  try{const saved=JSON.parse(storage.getItem(this.key)||'null');if(saved?.pack===this.pack&&saved.marked===true){this.marked=true;if(Number.isInteger(saved.clock?.index)&&saved.clock.index>=0&&saved.clock.index<this.bank.length&&Number.isFinite(saved.clock.deadline)){this.clock={index:saved.clock.index,deadline:saved.clock.deadline,stoppedAt:Number.isFinite(saved.clock.stoppedAt)?saved.clock.stoppedAt:null,pausedAt:Number.isFinite(saved.clock.pausedAt)?saved.clock.pausedAt:null,duration:Math.max(30,Math.min(120,Number(saved.clock.duration)||30))}}for(const [i,a] of Object.entries(saved.answers||{})){const q=this.bank[i];if(q&&typeof a==='string'&&(q.type==='letters'?a.length===q.answer.length&&[...a].sort().join('')===[...q.answer].sort().join(''):q.type==='text'?validText(a):q.type==='social'&&!q.options?a==='Done':q.options.includes(a)))this.answers[i]=a}}}catch{}
 }
 save(){if(this.clock?.index===this.index&&this.answered()&&this.clock.stoppedAt===null)this.clock.stoppedAt=this.clock.pausedAt??Date.now();try{this.storage.setItem(this.key,JSON.stringify({marked:this.marked,pack:this.pack,answers:this.answers,clock:this.clock}))}catch{}}
 activate(){this.marked=true;this.save()}
 clear(){try{this.storage.removeItem(this.key)}catch{}this.marked=false;this.answers={};this.clock=null}
 round(i){if(this.index!==i){this.index=i;const q=this.bank[i];this.options=q?.options?shuffled(q.options):[];this.letters=q?.letters?shuffled(q.letters):[];this.tiles=[];this.draft='';if(q&&this.clock?.index!==i){this.clock={index:i,deadline:Date.now()+30000,pausedAt:null,duration:30,stoppedAt:this.answers[i]!==undefined?Date.now():null};this.save()}}return this.bank[i]}
 remaining(now=Date.now()){if(!this.clock||this.clock.index!==this.index)return 30;return Math.max(0,Math.min(this.clock.duration||30,Math.ceil((this.clock.deadline-(this.clock.stoppedAt??this.clock.pausedAt??now))/1000)))}
 togglePause(now=Date.now()){if(!this.clock||this.answered()||this.remaining(now)===0)return false;if(this.clock.pausedAt!==null){this.clock.deadline+=now-this.clock.pausedAt;this.clock.pausedAt=null}else this.clock.pausedAt=now;this.save();return true}
 addTime(now=Date.now()){if(!this.clock||this.answered()||this.remaining(now)===0)return false;const base=this.clock.pausedAt??now,ms=Math.max(0,this.clock.deadline-base);this.clock.deadline=base+Math.min(120000,ms+10000);this.clock.duration=Math.max(30,Math.ceil((this.clock.deadline-base)/1000),this.clock.duration||30);this.save();return true}
 resetClock(now=Date.now()){if(!this.clock||this.answered()||this.remaining(now)===0)return false;this.clock={index:this.index,deadline:now+30000,stoppedAt:null,pausedAt:null,duration:30};this.save();return true}
 answered(){return this.answers[this.index]!==undefined}
 expired(){return !this.answered()&&this.remaining()===0}
 canAnswer(){return !this.answered()&&!this.expired()}
 choose(i){const q=this.bank[this.index];if(!this.canAnswer()||!q?.options||!Number.isInteger(i)||i<0||i>=this.options.length)return false;this.answers[this.index]=this.options[i];this.save();return true}
 text(v){const q=this.bank[this.index];if(!this.canAnswer()||q?.type!=='text')return false;v=cleanText(v);if(!validText(v))return false;this.answers[this.index]=v;this.save();return true}
 spoke(){const q=this.bank[this.index];if(!this.canAnswer()||q?.type!=='social'||q.options)return false;this.answers[this.index]='Done';this.save();return true}
 letter(i){if(!this.canAnswer()||!Number.isInteger(i)||i<0||i>=this.letters.length||this.tiles.includes(i))return;this.tiles.push(i)}
 remove(i){if(this.canAnswer()&&Number.isInteger(i)&&i>=0&&i<this.tiles.length)this.tiles.splice(i,1)}
 check(){const q=this.bank[this.index];if(!this.canAnswer()||q?.type!=='letters'||this.tiles.length!==q.answer.length)return false;this.answers[this.index]=this.tiles.map(i=>this.letters[i]).join('');this.save();return true}
}
const button=(action,label,secondary=false,disabled=false)=>'<button class="btn '+(secondary?'secondary':'')+'" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
export function boardHTML(game,pub,online,busy=false){
 const bank=game.bank,calc=resultsFrom(game.answers,bank);
 const header='<div class="board-toolbar"><button class="btn secondary slim" data-action="dashboard">← Minhas salas</button><button class="btn secondary slim" data-action="board-fullscreen">⛶ Tela cheia</button></div>';
 const foot='<div class="board-foot"><div class="connection" id="connection" role="status"'+(online?' hidden':'')+'>'+(online?'':'○ Reconectando ao Firebase…')+'</div><button class="btn secondary slim danger-text" data-action="close">Encerrar sala e excluir dados</button></div><div id="error" role="alert"></div>';
 if(pub.status==='finished'){
  return '<div class="board stack">'+header+'<section class="card board-finished result-hero"><div class="visual">🏆</div><div class="eyebrow">Game complete</div><h1>Well done, class!</h1><p class="board-score">'+calc.points+' XP</p><div class="stats"><div class="stat"><b>'+calc.correct+'/'+bank.filter(q=>q.type!=='social').length+'</b><span>Correct answers</span></div><div class="stat"><b>'+calc.best+'</b><span>Best combo</span></div><div class="stat"><b>'+calc.answered+'/'+bank.length+'</b><span>Questions</span></div></div>'+accuracyHTML(calc.correct,bank.filter(q=>q.type!=='social').length)+'<p class="muted">Every little step counts.</p></section><section class="card stack"><h2>Class review</h2>'+bank.map((q,i)=>{let a=game.answers[i],wrong=a!==undefined&&q.type!=='social'&&!isCorrect(q,a);return '<div class="mod-player'+(wrong?' review-wrong':'')+'"><strong>'+(a===undefined?'—':q.type==='social'?'💬':wrong?'💡':'✅')+' '+(i+1)+'. '+esc(q.prompt)+'</strong><div>Class answer: '+esc(answerLabel(q,a)??'No answer')+'</div>'+(q.type==='social'?'<div>'+esc(q.tip)+'</div>':'<div>Correct answer: <strong>'+esc(q.answer)+'</strong></div>')+'</div>'}).join('')+'</section>'+foot+'</div>';
 }
 const i=pub.current,q=game.round(i);if(!q)return '<section class="card stack"><h2>Question unavailable</h2>'+foot+'</section>';
 const answer=game.answers[i],answered=answer!==undefined,expired=game.expired(),social=q.type==='social',correct=answered&&!social&&isCorrect(q,answer);
 let options='';
 if(q.type==='letters'){
  const slots=answered?[...answer]:Array.from({length:q.answer.length},(_,k)=>game.tiles[k]!=null?game.letters[game.tiles[k]]:'·');
  options='<div class="slots board-slots">'+slots.map((l,k)=>'<button class="slot '+(l!=='·'?'filled':'')+'" data-board-slot="'+k+'" '+(answered||expired||l==='·'?'disabled':'')+'>'+esc(l)+'</button>').join('')+'</div>';
  if(!answered&&!expired)options+='<div class="lettertray board-lettertray">'+game.letters.map((l,k)=>'<button class="letter" data-board-letter="'+k+'" '+(game.tiles.includes(k)?'disabled':'')+'>'+esc(l)+'</button>').join('')+'</div>'+button('board-check','Check answer',false,game.tiles.length!==q.answer.length);
 }else if(q.type==='text'){
  options=q.wordCards?(answered?'':wordCardsForm(q,'board-answer-form','boardAnswer',game.draft,expired||busy||!online)):answered?'<div class="written-answer '+(correct?'correct':'incorrect')+'">'+esc(answer)+'</div>':'<form id="board-answer-form" class="stack written-form"><label for="boardAnswer"'+(q.hint?' class="guided-label"':'')+'>'+(q.hint&&q.prompt.includes('___')?'Complete the blank':'Your answer')+'</label>'+writingHint(q)+'<input id="boardAnswer"'+(q.hint?' aria-describedby="writingHint"':'')+' maxlength="80" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="'+(q.hint&&q.prompt.includes('___')?'Write the missing word(s)…':'Type in English…')+'" required '+(expired?'disabled':'')+'><button class="btn" type="submit" '+(expired?'disabled':'')+'>Check answer</button></form>';
 }else if(social&&!q.options){options='<div class="board-speech note">'+esc(q.tip)+'</div>'+(answered||expired?'':button('board-spoke','We spoke! · Done'))}
 else options='<div class="choices board-choices">'+game.options.map((o,k)=>'<button class="choice '+(answered&&!social&&o===q.answer?'good':answered&&!social&&o===answer?'bad':answered&&social&&o===answer?'good':'')+'" data-board-choice="'+k+'" '+(answered||expired?'disabled':'')+'>'+choiceLabel(k,o)+'</button>').join('')+'</div>';
 const timer='<div class="board-timer" id="boardTimer" data-state="running"><div class="board-timer-ring" role="timer" aria-label="Time remaining"><span id="boardTimerValue">30</span><small>SEC</small></div><div class="board-timer-label" id="boardTimerLabel" aria-live="polite">Time left</div></div>';
 let feedback=answered?'<div class="feedback board-feedback '+(social?'neutral':correct?'':'error')+'">'+(social?esc(q.tip):correct?'🎉 Great job! '+rewardHTML(game.answers,bank,i):'💛 Keep going! Answer: '+esc(q.answer))+'</div>':'';
 let next=(answered||expired)?button('board-next',i===bank.length-1?'See results':'Next question →',false,busy||!online):'';
 return '<div class="board stack">'+header+'<div class="board-progress"><span class="board-challenge">Question '+(i+1)+' / '+bank.length+'</span><div class="score-group">'+comboHTML(game.answers,bank,answered?i:i-1)+'<strong class="score">⚡ '+calc.points+' XP</strong></div></div><div class="progress"><div style="width:'+((i+1)/bank.length*100)+'%"></div></div><section class="card board-question stack"><div class="question board-timed-question">'+timer+'<div class="eyebrow">'+esc(social?'No wrong answers!':q.skill)+'</div><div class="visual">'+esc(q.visual)+'</div><h1 class="board-prompt">'+cardPrompt(q,answered?answer:game.draft,answered||expired||busy||!online,answered)+'</h1></div>'+options+feedback+(!answered&&!expired?'<div class="timer-controls"><button class="btn secondary slim" data-action="board-pause" id="boardPause">Pause</button><button class="btn secondary slim" data-action="board-add">+10 sec</button><button class="btn secondary slim" data-action="board-reset">Reset timer</button></div>':'')+(next?'<div class="board-next">'+next+'</div>':'')+'</section>'+foot+'</div>';
}


// Two clipped copies of the original card, no extra assets or layout shifts.
export function shatterBoardCard(card){
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!card||reduced)return {duration:160,cleanup(){}};
 const overlay=document.createElement('div');overlay.className='board-shards';overlay.setAttribute('aria-hidden','true');overlay.inert=true;
 for(const side of ['left','right']){
  const piece=card.cloneNode(true);piece.removeAttribute('id');piece.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  piece.classList.add('board-shard','board-shard-'+side);overlay.append(piece);
 }
 card.append(overlay);card.classList.add('board-shattering');card.inert=true;
 return {duration:760,cleanup(){overlay.remove();card.classList.remove('board-shattering');card.inert=false}};
}
