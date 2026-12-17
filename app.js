'use strict';
const game=document.querySelector('#game'), pop=document.querySelector('#popup');
const KEY='outpost13.v1';
// A parent can play a fresh session without reading or changing a child's progress.
const practice=/(?:^|[?&])practice=1(?:&|$)/.test(window.location?.search||'');
const num=i=>String(i+1).padStart(2,'0');
const skills=['Radio details','Inference','Text evidence','Event order'];
const clean=()=>({cleared:0,runs:{},history:[],first:[],audio:true,music:false,large:false,focus:false,decor:[],foil:[]});
const emptyRun=()=>({page:0,path:[],escaped:false,miss:[0,0,0,0],read:false,heard:false,reviews:0,tries:0});
const integer=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n;
const scores=a=>Array.isArray(a)&&a.length===4&&a.every(n=>integer(n,9999));
let temporary=false;
function records(arr){
 return (Array.isArray(arr)?arr:[]).filter(h=>h&&integer(h.id,11)&&scores(h.miss)&&integer(h.tries,9999)&&integer(h.reviews,9999)&&typeof h.read==='boolean'&&typeof h.heard==='boolean')
 .map(({id,miss,tries,reviews,read,heard})=>({id,miss,tries,reviews,read,heard}));
}
function resume(v,i){
 const max=chains[i]?3:[1,1,1,2,2,1,1,0,2,1][i];
 const ok=Array.isArray(v.values)&&v.values.length===2&&integer(v.values[0],max)&&integer(v.values[1],i===1?3:i===8?2:1);
 const picked=Array.isArray(v.selected)&&v.selected.length<=3&&v.selected.every(x=>integer(x,3));
 const path=Array.isArray(v.path)&&v.path.length<=256&&v.path.every(n=>integer(n,15))&&!journey(i,v.path).error?v.path:[];
 return {path,frame:integer(v.frame,3)?v.frame:0,pin:integer(v.pin,42)?v.pin:null,escaped:v.escaped===true,values:ok?v.values:[0,0],solved:ok&&(v.solved===true||chains[i]&&v.values[0]===3),selected:picked?[...new Set(v.selected)]:[]};
}
function restore(){
 const out=clean();
 if(practice)return out;
 try{
   const data=JSON.parse(localStorage.getItem(KEY));
   if(!data||!integer(data.cleared,12)) return out;
   out.cleared=data.cleared;
   for(const k of ['audio','music','large','focus']) if(typeof data[k]==='boolean') out[k]=data[k];
   for(const k of ['decor','foil']) if(Array.isArray(data[k]))out[k]=[...new Set(data[k].filter(x=>integer(x,out.cleared-1)))];
   out.history=records(data.history).slice(-120);
   out.first=records(data.first??data.history).filter((h,i,a)=>a.findIndex(x=>x.id===h.id)===i);
   issues.forEach((_,i)=>{
    const v=data.runs?.[i];
    if(i<=out.cleared&&v&&integer(v.page,7)&&scores(v.miss)&&integer(v.tries,9999)&&integer(v.reviews,9999))
     out.runs[i]={...resume(v,i),page:v.page,
       panel:v.panel===1?1:0,labReady:v.labReady===true||v.solved===true||v.tries>0,
       checked:v.checked===true||v.miss[2]>0,beforeRoom:v.beforeRoom===true,roomRead:v.roomRead===true,
       miss:v.miss,tries:v.tries,reviews:v.reviews,read:v.read===true,heard:v.heard===true};
   });
 }catch{temporary=true}
 return out;
}
loadMarks();
let save=restore();
function persist(){
 if(id>=0&&run.page<8)Object.assign(run,{selected,values,solved:!!solved});
 if(practice)return;
 try{localStorage.setItem(KEY,JSON.stringify(save))}catch{temporary=true}}
let id=-1, run, issue, note='',selected=[],values=[0,0],solved=false,orders={},revealed=false;
let audio,beat,voice,modalType='',speechID=0;
const paths={
 home:'M3 11L12 3l9 8v10H3z M9 21v-8h6v8',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
 sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 muted:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6l-6 6',
 settings:'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4',
 next:'M4 12h16m-7-7 7 7-7 7',prev:'M20 12H4m7-7-7 7 7 7',
 close:'M5 5l14 14M19 5L5 19', lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3',
 check:'M4 12l5 5L20 6',play:'M6 4v16l14-8z',
 stats:'M4 20V9m8 11V4m8 16v-7',retry:'M3 11a9 9 0 1 1 2 7M3 4v7h7'
};
const icon=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
const btn=(action,label,cls='',attr='')=>`<button type="button" data-do="${action}" class="${cls}" ${attr}>${label}</button>`;
const tool=(a,n,t)=>btn(a,icon(n),'tool',`aria-label="${t}" title="${t}"`);
const pic=(i,set='cast',alt='Comic panel')=>`<div role="img" aria-label="${alt}" class="pic ${set==='cast'&&i===8?'gran':set}"  style="--x:${i%3*50}%;--y:${Math.floor(i/3)*((set==='cast'||set==='gags')?50:100/3)}%"></div>`;
const cta=(a,s)=>btn(a,s+' '+icon('next'),'primary');
function shuffle(name,size){
 if(!orders[name]){
   let arr=Array.from({length:size},(_,i)=>i);
   for(let i=size-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
   orders[name]=arr;
 }
 return orders[name];
}
function tone(f,d=.11,delay=0,g=.05){
 if(!save.audio||!audio)return;
 const t=audio.currentTime+delay,o=audio.createOscillator(),v=audio.createGain();
 o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+d);
}
// Same-origin clips only. No credentials, microphone, or generation during play.
const clipPath=key=>'o13-'+key+(/^(bolt|quip|room)\d{2}$/.test(key)?'.wav':'.mp3');
let effect, tapTimers=[];
function stopEffects(){
 for(const timer of tapTimers)window.clearTimeout(timer);
 tapTimers=[];
 if(effect){effect.pause();effect=null}
}
function sound(k){
 stopEffects();
 if(!save.audio||document.hidden||voice)return;
 try{
  if(save.music&&!beat){
   if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   let bar=0;
   beat=setInterval(()=>{
    if(document.hidden||voice)return;
    const f=[196,294,392,330,165,247,330,294,130,196,262,247,147,220,294,370][bar++%16];
    tone(f,.55,0,.019);
   },id>=0&&run.page===4?290:410);
  }
 }catch{/* Background music is optional. */}
 if(!window.Audio||!k)return;
 const play=key=>{
  try{
   if(effect)effect.pause();
   effect=new Audio(clipPath(key));
   effect.volume=({click:.24,radio:.32,duck:.3,page:.38,tap:.58})[key]||.48;
   effect.play().catch(()=>{});
  }catch{/* Effects must never block the story. */}
 };
 if(k==='three'){
  play('tap');
  tapTimers=[410,820].map(ms=>window.setTimeout(()=>play('tap'),ms));
 }else play(k);
}
function quiet(){clearInterval(beat);beat=null}
function stopVoice(){
 speechID++;
 const old=voice;
 voice=null;
 if(old?.player)old.player.pause();
 if(old?.utterance)window.speechSynthesis?.cancel();
}
function panelKey(i,t,speaker,p,j){
 if(speaker==='Dr. Reyes • Gran')return 'gran'+num(i);
 if(speaker!=='BOLT')return p==null?'':'cadet'+num(i)+p+j;
 if(t===issues[i].joke)return 'quip'+num(i);
 if(t===issues[i].claim)return 'bolt'+num(i);
 return 'room'+num(detours[i].row);
}
function castButton(key,name){
 const playing=voice?.key===key;
 const label=(playing?'Stop ':'Hear ')+name;
 return btn('line:'+key,icon(playing?'close':'sound')+' '+(playing?'Stop':name),'castPlay','aria-label="'+label+'"');
}
// One playback session per tap. Only a completed call counts as listening.
function markSpokenPanel(index){
 const frames=game.querySelectorAll?.('.spread .frame');
 if(!frames)return;
 frames.forEach((frame,j)=>frame.classList.toggle('speaking',j===index));
 frames[index]?.scrollIntoView({block:'nearest'});
}
function narrate(parts,mode){
 stopVoice();stopEffects();
 const ticket=speechID;
 const session=voice={mode,key:mode==='line'?parts[0].key:'',player:null,utterance:null};
 const radio=mode==='radio';
 const finish=ok=>{
  if(ticket!==speechID)return;
  voice=null;note='';
  if(radio&&id>=0&&run.page===1){
   if(ok)run.heard=true;
   else {run.read=true;revealed=true;note='Radio text is available below.'}
  }else if(!ok)note='Voice unavailable. You can still read the text.';
  render(radio);
 };
 function next(index){
  if(ticket!==speechID)return;
  if(index===parts.length)return finish(true);
  if(mode==='page'){
   session.index=index;
   if(index>0)markSpokenPanel(index);
  }
  const {key,text}=parts[index];
  const speak=()=>{
   if(ticket!==speechID)return;
   try{
    if(!window.speechSynthesis)return finish(false);
    note='Recording unavailable. Using your device voice.';
    const status=document.querySelector('#feedback');
    if(status)status.textContent=note;
    const u=session.utterance=new SpeechSynthesisUtterance(text);
    u.lang='en-US';u.rate=.92;
    const local=window.speechSynthesis.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
    if(local)u.voice=local;
    u.onend=()=>{if(session.utterance===u){session.utterance=null;next(index+1)}};
    u.onerror=()=>{if(session.utterance===u){session.utterance=null;finish(false)}};
    window.speechSynthesis.speak(u);
   }catch{finish(false)}
  };
  if(!key||!window.Audio)return speak();
  try{
   // Keep the same user-initiated media element across all panels.
   const player=session.player=session.media??=new Audio(clipPath(key));
   if(index>0)player.src=clipPath(key);
   const release=callback=>()=>{
    if(ticket!==speechID||session.player!==player||session.index!==index&&mode==='page')return;
    player.onended=player.onerror=null;session.player=null;
    player.pause();callback();
   };
   player.onended=release(()=>next(index+1));
   player.onerror=release(speak);
   player.play().catch(player.onerror);
  }catch{session.player=null;speak()}
 }
 next(0);
}
function playPanel(key){
 const i=reader?reader.i:id;
 const panel=pages(i).flat().find(([,t,s])=>panelKey(i,t,s)===key);
 if(!panel||!key)return;
 note='';
 if(voice?.key===key)stopVoice();
 else narrate([{key,text:panel[1]}],'line');
 render(false);
}
function logo(){
 // Hand-lettered outlines keep the cover title consistent across platforms.
 const glyph={
 O:'M31 3Q3 0 3 44T30 87Q60 89 60 43T31 3M31 22Q41 19 40 45T30 68Q22 68 23 44T31 22',
 U:'M1 3H22L23 58Q23 70 31 69T39 59L40 2H60L59 58Q59 89 30 88T3 58Z',
 T:'M1 3L60 2L61 23H42L41 87H19L20 23L2 24Z',
 P:'M3 3L31 2Q61 1 60 32Q60 61 25 60L26 87H4ZM25 21V42Q41 43 40 31T25 21',
 S:'M56 12Q22 -8 7 12Q-8 35 25 51Q49 63 31 68Q22 70 10 57L1 76Q28 99 51 81Q73 57 34 36Q16 25 29 21Q38 19 48 30Z',
 1:'M1 18L25 2H44V68H58V87H2V68H21V29L9 36Z',
 3:'M3 12Q28 -6 48 7Q69 24 47 42Q70 56 54 78Q28 99 1 77L12 59Q35 77 38 61Q38 52 16 54V36Q39 37 36 25Q32 16 12 29Z'
 };
 return '<svg class="logo" role="img" aria-label="Outpost 13" viewBox="-9 -10 458 220">'+[...'OUTPOST13'].map((l,i)=>`<path transform="translate(${i<7?i*63:131+(i-7)*84} ${i<7?i%2*3:94}) scale(${i<7?1:1.29}) rotate(${[1,-3,1,-2,2,-2,2,-3,2][i]} 30 45)" fill="${i<7?'#ffdb30':'#ff5b34'}" fill-rule="evenodd" d="${glyph[l]}"/>`).join('')+'</svg>';
}
function header(){
 return `<header>${btn('home','<span class="planet">13</span><b>OUTPOST 13</b>','brand','aria-label="Outpost 13 home"')}<nav>
 ${id<0?btn('quarters',icon('star')+'<span>My cabin</span>','navtext','aria-label="My cabin"'):btn('journal',icon('book')+'<span>Notebook</span>','navtext','aria-label="Notebook"')}
 ${tool('audio',save.audio?'sound':'muted',save.audio?'Mute effects':'Enable effects')}
 ${tool('settings','settings','Settings')}
 </nav></header>`;
}
function home(){
 let current=Math.min(save.cleared,11),active=save.runs[current];
 return `<main class="home"><section class="cover"><div class="headline">
 <div class="tag">★ &nbsp; SEASON ONE &nbsp; ★</div>${logo()}
 <div class="subtitle">Bring the crew home</div>
 ${cta((save.cleared===12?'replay:':'open:')+current,save.cleared===12?'Replay finale':(active?'Resume':'Play')+' issue '+num(current))}
 </div></section>
 ${missionControl()}
 <section class="shelf"><div class="row"><h2>Comic shelf</h2><span class="tally">${save.cleared} / 12 solved</span><div class="arrows">${tool('left','prev','Earlier issues')}${tool('right','next','Later issues')}</div></div>
 ${save.cleared?'<p class="readhint">Pick a solved issue to read the comic, read the book or replay the puzzles.</p>':''}<div class="strip">${issues.map((s,i)=>btn('open:'+i,`<div class="thumb">${pic(i,'issues',s.topic)}<span class="issueNo">#${num(i)}</span>${i!==save.cleared?`<span class="seal">${icon(i>save.cleared?'lock':'check')}</span>`:''}</div><strong>${s.title}</strong>`, 'issue '+(i===save.cleared?'now':''))).join('')}</div></section>
 <footer>${btn('parents',icon('stats')+' Reading progress','link')}<span>OUTPOST 13 • VOL. 1</span></footer></main>`;
}
function modal(title,body,type=''){
 modalType=type;
 pop.innerHTML=`<div class="row"><h2 id="heading">${title}</h2>${tool('close','close','Close')}</div>${body}`;
 if(!pop.open)pop.showModal();pop.scrollTop=0;
}
function journal(){
 return `<h3>Your mission</h3><p>${issue.mission}</p>${clueCard()}<h3>Opening panel</h3><p>${issue.intro}</p>${canSee(0,1)?'<p>'+scenes[id][0]+'</p>':''}`+
 (canSee(1,1)?`<h3>What we noticed</h3><p>${scenes[id][2]}</p>`:'')+
 (run.page>=1?`<h3>Radio message</h3><p>${issue.signal}</p>`:'')+
 (canSee(2,2)?`<h3>Dr. Reyes’ notes</h3><p>${issue.log}</p>`:'')+
 (run.page>=4?`<h3>What we found</h3><p>${issue.find}</p>`:'')+
 (run.page>=5?`<h3>What changed</h3><p>${scenes[id][8]}</p>`:'')+
 (canSee(pageCount(id)-1,pages(id).at(-1).length-1)?`<h3>Last panel</h3><p>${issue.finish}</p>`:'');
}
function progress(){
 const first=save.first;
 const audioOnly=first.filter(h=>h.heard&&!h.read);
 const rate=(a,j)=>a.filter(h=>!h.miss[j]).length+' / '+a.length;
 modal('Reading progress',`<p>First completion of each issue. Scores count challenges solved on the first try. Replays stay separate.</p>
 ${skills.map((s,j)=>`<div class="metric"><b>${s}</b> ${rate(first,j)}</div>`).join('')}
 <div class="metric">Radio without transcript ${rate(audioOnly,0)}</div>
 <p>${first.length?'':'Finish an issue to see results. '}These are game results, not a reading level. Rereading is encouraged.</p>
 <h3>Recent trips</h3>${save.history.slice(-8).reverse().map(h=>`<p>#${num(h.id)} • ${h.miss.filter(n=>!n).length}/4 first try • ${h.reviews} rereads • ${h.tries} lab ${h.tries===1?'retry':'retries'} • ${h.read?'transcript':h.heard?'audio played':'no radio'}</p>`).join('')}
 <p>${practice?'Practice results disappear when you reload.':'Stored in this browser on this device. Anyone using this profile can see the results. No account required.'}</p>`);
}
function cabin(){
 const toys=['☕','☄️','🪴','💡','🏗️','🐠','⚡','🦐','🪨','🦎','☀️','🏆'];
 modal('My cabin',`<div class="cabin">${pic(6)}<div>${save.decor.map(i=>toys[i]).join(' ')}</div></div>
 <p>Earn one souvenir per issue. Tap a souvenir to put it on your shelf or take it down.</p>
 <div class="controls">${issues.slice(0,save.cleared).map((s,i)=>btn('toy:'+i,toys[i]+' '+s.toy,save.decor.includes(i)?'chosen':'')).join('')}</div>
 <h3>Foil covers • ${save.foil.length}/12</h3><p>Get all four reading challenges right on your first try in a run. Replay any solved issue to earn its foil.</p>
 <div class="foils">${save.foil.map(i=>btn('foil:'+i,pic(i,'rare',issues[i].title),'foil')).join('')}</div>
 ${save.cleared>=3?btn('bonus','Open the alternate art page','primary'):''}`,'cabin');
}
function choices(data,key){
 return `<h3>${data[0]}</h3><div class="choices">${shuffle(key,3).map((k,j)=>btn(key+':'+k,`<b>${'ABC'[j]}</b> ${data[k+1]}`)).join('')}</div>`;
}
function previous(){
 const last=issues[id-1];
 const options=shuffle('last',3).map(j=>btn('memory:'+j,[last.recap[2],last.recap[3],issue.recap[3]][j])).join('');
 modal('Previously…','<p>Which event really happened in '+last.title+'?</p><div class="choices">'+options+'</div>');
}
function flipGag(frame){
 const row=Math.floor(id/4);
 const lines=[
 ['BOLT: I baked a cake!','Wait. Where did the cake go?','SPLAT! I found it.'],
 ['BOLT: Today I catch a fish.','The fish has other plans.','SPLAT! Today a fish catches me.'],
 ['BOLT: Is that my reflection?','Two BOLTs! Twice the brains!','SPLAT! I walked into the mirror.']
 ][row];
 modal('Meanwhile…',pic(row*3+frame,'gags',lines[frame])+'<h3>'+lines[frame]+'</h3>'+btn('flip:'+((frame+1)%3),frame===2?'Again!':'Flip!','primary'),'gag');
}
function stage(){
 const s=issue;
 if(run.page===0)return run.panel===1?
   sheet(1,(save.focus?'':btn('backleaf','Previous'))+cta('next','Incoming call')):
   sheet(0,(id?btn('previous','Previously…'):'')+cta('leaf','Next page'));
 if(run.page===2)return sheet(2,cta('next','Investigate'));
 if(run.page===4&&!run.labReady)return sheet(3,cta('lab','Try the experiment'));
 if(run.page===5&&!run.checked)return sheet(4,cta('checkbolt','Check BOLT’s theory'));
 if(run.page===6){
   if(detours[id]&&!run.escaped){
     if(!run.beforeRoom)return '<div class="spread"><article class="frame"><div class="scene">'+pic(detours[id].row*3,'gags')+'</div><div class="caption">'+scenes[id][10]+'</div></article><article class="frame"><div class="scene">'+pic(1)+'</div><div class="caption">'+detours[id].story+'</div></article></div><div class="controls">'+cta('room','Guide BOLT')+'</div>';
     return battle(id,run.path);
   }
   if(detours[id]&&!run.roomRead)return sheet(5,cta('roomread','Next page'));
   return sheet(pageCount(id)-1,cta('next','Build the recap'));
 }
 if(run.page===8){
  const next=id===11?cta('home','Back to shelf'):cta('open:'+(id+1),'Next issue');
  return '<div class="finishHead"><div><h2>Issue solved!</h2><p>You earned the '+issue.toy.toLowerCase()+'!'+(!run.miss.some(Boolean)?' Plus a foil cover!':'')+'</p></div>'+next+'</div>'+
   '<div class="talk"><div><b>Tell it your way</b>'+s.talk+'</div>'+btn('retell',icon('sound')+(voice?.mode==='recap'?' Stop recap':' Play recap'))+'</div>'+
   '<div class="bookprize">'+pic(id,'issues',issue.title)+'<div><small>READ WITHOUT PUZZLES</small><h2>'+issue.title+'</h2><div class="controls">'+btn('book:'+id,'Read full comic','blue')+btn('chapter:'+id,'Read as a book')+'</div></div></div>'+
   '<details class="extras"><summary>Cabin and extras</summary><div class="controls">'+btn('gag','Flip gag!')+btn('quarters','My cabin')+'</div></details>';
 }
 switch(run.page){
 case 1:return `<div class="split">${pic(8,'cast','Dr. Reyes calls')}<div><small>Incoming signal</small><h2>Gran is calling</h2><div class="controls">${btn('hear',icon('sound')+(voice?.mode==='radio'?' Stop message':run.heard?' Replay':' Listen'),'blue')}${btn('transcript',revealed?'Hide text':'Read instead')}</div>${revealed?'<p>'+s.signal+'</p>':''}${run.read||run.heard?choices(s.listen,'radio'):'<p>What does Gran want you to notice?</p>'}</div></div>`;
 case 3:return `<h2>${s.goal}</h2><div class="search" style="--x:${id%3*50}%;--y:${Math.floor(id/3)*100/3}%">${shuffle('spot',3).map((k,j)=>btn('spot:'+k,`<span>${String.fromCharCode(65+j)}</span>${s.spots[k]}`)).join('')}</div><p>Predict where to look. Your notebook has the clues.</p>`;
 case 4:return `<div class="split"><div>${pic(id,'issues',s.topic)}<p>${s.find}</p></div><div><h2>${s.place}</h2><p>${labs[id][0]}</p>${labRig(id,values,solved)}<div class="controls">${solved?cta('next','Tell BOLT'):labButtons(id)}</div></div></div>`;
 case 5:return `<div class="split"><div>${pic(1,'cast','BOLT explaining his theory')}<div class="bubble">${castButton('bolt'+num(id),'BOLT')} ${s.claim}</div></div><div><small>CHECK BOLT’S THEORY</small>${clueCard(true)}${choices(s.evidence,'proof')}</div></div>`;
 case 7:return `<h2>Put the story back together</h2><p>Tap three events in order. One never happened. Tap a number to undo it.</p><div class="recap">${shuffle('recap',4).map(k=>btn('pick:'+k,`<b>${selected.includes(k)?selected.indexOf(k)+1:'+'}</b>${s.recap[k]}`,selected.includes(k)?'chosen':'')).join('')}</div><div class="controls">${selected.length===3?cta('submit','Check my story'):'<b>'+selected.length+' / 3 panels</b>'}</div>`;
 }
}
function render(write=true){
 if(reader){
   document.documentElement.classList.toggle('large',save.large);
   game.innerHTML=comicHeader()+readerHTML();
   if(voice?.mode==='page')markSpokenPanel(voice.index);
   return;
 }
 if(write)persist();
 document.documentElement.classList.toggle('large',save.large);
 game.innerHTML=header()+(practice?'<div class="warn">Practice mode • Nothing is saved. Reload to start over.</div>':temporary?'<div class="warn">Temporary session. Progress may be lost when this page closes.</div>':'')+(id<0?home():`
 <main class="reader"><div class="chapter"><b>#${num(id)} &nbsp; ${issue.title}</b><span>${chapterLabel()}</span></div><div class="meter"><div style="width:${run.page===8?100:run.page===7?96:seen()/(pageCount(id)+1)*100}%"></div></div><section class="paper">${run.page===0&&!run.panel?'<div class="mission"><b>Mission</b> '+issue.mission+'</div>':''}${stage()}<div id="feedback" role="status">${note}</div></section><footer>${btn('home',icon('book')+' Comic shelf','link')}${run.page<8?btn('browse','Read from start','link'):''}${btn('journal','Reread clues','link')}</footer></main>`);
 if(voice?.mode==='page')markSpokenPanel(voice.index);
 if(id<0&&save.cleared>2){const strip=document.querySelector('.strip');strip.scrollLeft=strip.children[Math.min(11,save.cleared)-1].offsetLeft-strip.offsetLeft}
}
function settings(){
 modal('Settings',`<div class="choices">${[['audio','Sound effects'],['music','Music'],['large','Bigger type']].map(([k,s])=>btn(k,s+' • '+(save[k]?'On':'Off'))).join('')}${btn('parents','Reading progress')}${btn('reset',practice?'Reset practice':'Reset this device')}</div><p>Tap a speaker to hear Gran or BOLT. Read aloud plays the recorded cast. If a clip cannot play, your device can read the words. Effects can be muted separately.</p>`,'settings');
}
function advance(){
 stopVoice();quiet();run.page++;run.frame=0;note='';values=[0,0];solved=false;revealed=false;selected=[];
 window.scrollTo(0,0);
}
function finish(){
 save.history.push({id,miss:[...run.miss],tries:run.tries,read:run.read,heard:run.heard,reviews:run.reviews});
 if(!save.first.some(h=>h.id===id))save.first.push(save.history[save.history.length-1]);
 save.history=save.history.slice(-120);
 if(!run.miss.some(Boolean)&&!save.foil.includes(id))save.foil.push(id);
 if(save.cleared===id){save.cleared++;save.decor.push(id)}
 delete save.runs[id];advance();sound('solved');
}
function action(a){
 const [key,param]=a.split(':'),k=Number(param);
 const alert=(j,msg)=>{run.miss[j]++;note=msg;
  if(run.miss[j]>=2&&j===1)note+=' Read the last two sentences in the field log again. '+issue.log.split(/(?<=[.!?]) /).slice(-2).join(' ');
  if(run.miss[j]>=2&&j===2)note+=' Look for a detail that shows what happened, even if another choice is true.';
 sound('oops')};
 if(voice&&!['line','hear','retell','speakleaf','large','audio'].includes(key)){
  stopVoice();note='';render(false);
 }
 switch(key){
 case 'line':return playPanel(param);
 case 'chapter':
   if(integer(k,save.cleared-1))openReader(k,true,0,true);
   return;
 case 'book':case 'continuebook':
   if(integer(k,save.cleared-1))openReader(k,true,key==='continuebook'?marks[k]||0:0);
   return;
 case 'browse':return openReader(id,false);
 case 'exitbook':reader=null;stopVoice();note='';window.scrollTo(0,0);return render(false);
 case 'startbook':return flip(0);
 case 'leaf':return flip(reader?Math.min(reader.idx+1,reader.limit-1):1);
 case 'backleaf':return flip(reader?Math.max(0,reader.idx-1):0);
 case 'focus':
   save.focus=!save.focus;
   if(!save.focus)(reader||run).frame=0;
   persist();return render(false);
 case 'prevpage':return flip(reader?reader.idx-1:0,true);
 case 'frame':{
   const book=reader||run;
   book.frame=k;note='';window.scrollTo(0,0);return render();
 }
 case 'pin':
   if(!canPin(k))return;
   run.pin=run.pin===k?null:k;
   pop.close();persist();return render(false);
 case 'clues':return pickClue();
 case 'speakleaf':{
   if(voice?.mode==='page'){stopVoice();note='';return render(false)}
   const i=reader?.i??id,p=reader?.idx??k;
   const frames=visibleFrames(i,p);
   const parts=frames.map(([,text,who],j)=>({text,key:panelKey(i,text,who,p,j)}));
   note=save.focus?'Reading this panel…':'Reading this page…';
   const selectedParts=save.focus?[parts[currentFrame(frames)]]:parts;
   narrate(window.Audio?selectedParts:[{text:selectedParts.map(row=>row.text).join(' ')}],'page');
   return render(false);
 }
 case 'lab':case 'checkbolt':case 'room':
   run[{lab:'labReady',checkbolt:'checked',room:'beforeRoom'}[key]]=true;
   note='';window.scrollTo(0,0);break;
 case 'home':reader=null;stopVoice();quiet();id=-1;pop.close();window.scrollTo(0,0);break;
 case 'open':case 'replay':
  if(!integer(k,11))return;
  if(key==='open'&&k<save.cleared)return choose(k);
  reader=null;
  if(k>save.cleared)return modal('Issue #'+num(k),pic(k,'issues',issues[k].topic)+'<h3>'+issues[k].title+'</h3><p>Finish issue '+num(k-1)+' to play this story.</p>'+cta('open:'+save.cleared,'Play issue '+num(save.cleared)));
  pop.close();stopVoice();id=k;issue=issues[k];run=save.runs[k]??=emptyRun();
  orders={};selected=run.selected??[];values=run.values??[0,0];solved=!!run.solved;revealed=run.read;
  note=solved?labs[id][2]:'';
  window.scrollTo(0,0);break;
 case 'left':case 'right':{
  const el=document.querySelector('.strip');el.scrollBy({left:(key==='left'?-1:1)*el.clientWidth*.81,behavior:'smooth'});return;
 }
 case 'next':if([0,2,6].includes(run.page)||run.page===4&&solved)advance();break;
 case 'journal':
  stopVoice();note='';
  if(run.page===1){run.read=true;revealed=true}
  run.reviews=Math.min(9999,run.reviews+1);render();return modal('Notebook',journal());
 case 'previous':return previous();
 case 'memory':{
  const last=issues[id-1];
  if(k!==0){sound('oops');return modal('Remember the clues',pic(id-1,'issues',last.title)+'<p>'+last.recap.slice(0,2).join(' ')+'</p>'+btn('previous','Try again'))}
  sound('win');return modal('You remembered!',pic(id-1,'issues',last.title)+'<p>'+last.recap.slice(0,3).join(' ')+'</p>'+btn('close','Back to the story','primary'));
 }
 case 'gag':return flipGag(0);
 case 'flip':return flipGag(k);
 case 'step':{
   const result=journey(id,[...run.path,k]);
   note=result.error;
   if(note){
     sound('oops');
     if(id===11&&note===detours[id].fail)run.path.pop();
   }else if(run.path.length>=256){note='Try Start over for a fresh route.'}
   else{
     const before=journey(id,run.path).step;
     run.path.push(k);
     if(result.step>before){
       sound('win');note=['',detours[id].first+' found!',detours[id].second+' found! Head for the exit.',''][result.step];
     }
   }
   break;
 }
 case 'undo':run.path.pop();note='';break;
 case 'restart':run.path=[];note='';break;
 case 'roomread':run.roomRead=true;run.frame=0;window.scrollTo(0,0);break;
 case 'escape':run.escaped=true;note='';window.scrollTo(0,0);break;
 case 'hear':
  if(voice?.mode==='radio'){stopVoice();note='';break}
  note='Playing the message…';narrate([{key:'gran'+num(id),text:issue.signal}],'radio');break;
 case 'transcript':stopVoice();note='';run.read=true;revealed=!revealed;break;
 case 'radio':case 'spot':case 'proof':{
   const j=['radio','spot','proof'].indexOf(key);
   if(k===0){advance();sound('win');if(j===2)note='Good catch! '+issue.evidence[1]}
   else alert(j,['Try the message again. Listen for what changed.',issue.hint,'Look in your notebook. Which fact actually tests BOLT’s idea?'][j]);
   break;
 }
 case 'trial':{
  if(solved)return;
  const r=attempt(id,values,k);
  note=r===0?'':labs[id][r===1?2:3];solved=r===1;
  if(r<0){run.tries++;sound('oops')}
  else if(id===1&&k===1)sound('tap');
  else if(id===11&&k===1)sound('three');
  else if(id===9&&k===1)sound('duck');
  else sound(solved?'win':'click');
  break;
 }
 case 'pick':
  if(selected.includes(k))selected.splice(selected.indexOf(k),1);else if(selected.length<3)selected.push(k);
  note='';break;
 case 'submit':
  if(selected.join()==='0,1,2')finish();
  else {alert(3,selected.includes(3)?'One panel never happened. Reread the clues.':'Those events are real. Which one happened first?');selected=[]}
  break;
 case 'retell':
  if(voice?.mode==='recap')stopVoice();
  else narrate([{key:'cadet'+num(id)+'70',text:issue.recap.slice(0,3).join(' ')}],'recap');
  return render(false);
 case 'settings':return settings();
 case 'close':pop.close();return;
 case 'parents':return progress();
 case 'quarters':return cabin();
 case 'toy':{
  const d=save.decor;d.includes(k)?d.splice(d.indexOf(k),1):d.push(k);persist();return cabin();
 }
 case 'foil':return modal('Foil #'+num(k),pic(k,'rare',issues[k].title)+'<h3>'+issues[k].title+'</h3>'+btn('quarters','Back to cabin'));
 case 'bonus':return modal('More art from the station','<img class="bonus" alt="A different version of our station, cadet, robot and lab" src="bonus.webp">'+btn('quarters','Back to cabin'));
 case 'audio':case 'large':case 'music':
   if(key==='large'&&reader){save.large=!save.large;persist();return render(false)}
   save[key]=!save[key];if(key==='music'&&save.music)save.audio=true;
   if(!save.audio){save.music=false;stopEffects()}
   if(!save.music)quiet();else sound('click');
   if(pop.open)settings();break;
 case 'reset':return modal('Erase progress?','<p>This clears stories, results and souvenirs on this device.</p><div class="controls">'+btn('settings','Keep playing')+btn('erase','Erase my save','danger')+'</div>');
 case 'erase':
  try{if(!practice){localStorage.removeItem(markKey);localStorage.removeItem(KEY)}marks={}}
  catch{return modal('Could not erase','<p>Your browser blocked storage access. Clear the site data in browser settings to remove any saved copy.</p>')}
  stopVoice();quiet();save=clean();id=-1;pop.close();return render(false);
 default:return;
 }
 render();
 if(note&&key!=='proof')document.querySelector('#feedback')?.scrollIntoView({block:'nearest'});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b||!b.isConnected)return;
 const command=b.dataset.do.split(':')[0];
 if(command==='next'&&run?.page===0)sound('radio');
 else if(['home','exitbook','hear','line','speakleaf','retell','audio'].includes(command))stopEffects();
 else if(['pick','open','replay','investigate','room','lab','checkbolt','transcript','gag','flip','left','right'].includes(command))sound('click');
 else if(command!=='trial')stopEffects();
 const oldID=id,oldPage=run?.page;
 action(b.dataset.do);
 if(e.detail===0&&!pop.open){
   const target=oldID===id&&oldPage===run?.page?game.querySelector('[data-do="'+b.dataset.do+'"]'):null;
   (target??document.querySelector('main button'))?.focus({preventScroll:true});
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopEffects();if(voice){stopVoice();note='';render(false)}}});
window.addEventListener('storage',e=>{
 if(practice)return;
 if(e.key===markKey||e.key===null)loadMarks();
 if(e.key!==KEY&&e.key!==null)return;
 reader=null;
 stopVoice();stopEffects();quiet();pop.close();id=-1;save=restore();render(false);
});
render(false);
