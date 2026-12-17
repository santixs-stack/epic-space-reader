// Run node integration.cjs . stress probes for the full simulated playthrough.
// Only emitted button labels select actions. game storage never touches a browser.
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');
const dist = path.resolve(process.argv[2] || '.');
const html = fs.readFileSync(path.join(dist,'index.html'),'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(([,src])=>new vm.Script(fs.readFileSync(path.join(dist,src.split('?')[0]),'utf8'),{filename:src}));
let checks=0, clicks=0, loads=0, completed=0, ui;
function check(ok,msg) { checks++; if(!ok) throw Error(msg+' \n'+ (ui?.what()||'')) }
check(html.includes('id="game"')&&html.includes('id="popup"')&&scripts.length>0,'Game entry point');
const text = html=>html.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function makeUI(storage={},mode='silent',search=''){
  loads++;
  const events={},on=(name,fn)=>{(events[name]??=[]).push(fn)},fire=(name,e)=>events[name]?.forEach(fn=>fn(e)),speech=[],game={innerHTML:''},popup={innerHTML:'',open:false,showModal(){this.open=true},close(){this.open=false}};
  const strip={scrollBy(){},children:Array.from({length:12},(_,i)=>({offsetLeft:i*100})),offsetLeft:0,clientWidth:360};
  const document={hidden:false,documentElement:{classList:{toggle(){}}},querySelector(s){return {'#game':game,'#popup':popup,'#feedback':{scrollIntoView(){}},'.strip':strip}[s]},addEventListener(e,fn){on(e,fn)}};
  const room={location:{search},addEventListener(e,fn){on('window:'+e,fn)},setTimeout(){return 1},clearTimeout(){},scrollTo(){},clearInterval(){},setInterval(){return 1},document,localStorage:{removeItem(k){if(mode==='blocked')throw Error('blocked');delete storage[k]},getItem(k){if(mode==='blocked')throw Error('blocked');return storage[k]||null},setItem(k,v){if(mode==='blocked')throw Error('blocked');storage[k]=v}}};
  const clips=[];
  function pathForAudio(src){
    const [file,revision]=src.split('?');
    if(/^o13-(cadet|quip|bolt|room)/.test(src))check(revision==='v=2','Stale audio path');
    return file;
  }
  if(mode==='recordings')room.Audio=class {
    constructor(src){
      src=pathForAudio(src);
      check(/^o13-[a-z]+[0-9]*[.](mp3|wav)$/.test(src)&&fs.statSync(path.join(dist,src)).size>1024,'Missing audio '+src);
      this._src=src;clips.push(this)
    }
    get src(){return this._src}
    set src(src){
      src=pathForAudio(src);
      check(/^o13-[a-z]+[0-9]*[.](mp3|wav)$/.test(src)&&fs.statSync(path.join(dist,src)).size>1024,'Missing audio '+src);
      this._src=src;
    }
    play(){return {catch(){}}}
    pause(){this.paused=true}
  };
  if(mode==='voice'||mode==='voiceError'||mode==='recordings'){
    room.SpeechSynthesisUtterance=class {constructor(t){this.text=t}};
    room.speechSynthesis={getVoices(){return [{lang:'en-US',localService:true,default:true,name:'Dummy voice'}]},speak(u){speech.push(u);u.onstart?.();if(mode==='voiceError')u.onerror()},cancel(){}};
  }
  room.window=room;
  const box=vm.createContext(room);
  scripts.forEach(s=>s.runInContext(box));
  const body=()=>popup.open?popup.innerHTML:game.innerHTML;
  const what=()=>text(body());
  function buttons(){return [...body().matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([,attrs,h])=>({
    label:attrs.match(/aria-label="([^"]+)"/)?.[1]||text(h)||h.match(/aria-label="([^"]+)"/)?.[1],
    dataset:{do:attrs.match(/data-do="([^"]+)"/)?.[1]},isConnected:true
  }))}
  function has(needle){return buttons().find(b=>typeof needle==='string'?b.label===needle:needle.test(b.label))}
  function click(...targets){for(const needle of targets){
    const button=has(needle);
    check(button,'No button '+String(needle)+' visible. Choices '+buttons().map(b=>b.label));
    clicks++;
    fire('click',{target:{closest(s){return s==='button[data-do]'?button:null}}});
  }}
  if((mode==='voice'||mode==='voiceError')&&has('Settings')&&(!storage['outpost13.v1']||search.includes('practice=1')||!JSON.parse(storage['outpost13.v1']).deviceVoice)){
    click('Settings','Device voice • Off','Close');
  }
  return {clips,storageEvent(key,oldValue){fire('window:storage',{storageArea:room.localStorage,key,oldValue,newValue:storage[key]??null})},click,buttons,what,speech,has,storage,contains:(s)=>check(what().includes(s),'Missing text '+s),raw:body,hidden(){document.hidden=true;fire('visibilitychange');document.hidden=false}};
}
// Clues and intended event sequences selected from the stories, with no access to game state or index keys.
const scenarios=[
 ['Pickle’s Signal','travel pod','Air intake',['Lift pod'],['Fan','Lift pod'],'Loose pages',['fan started','against a screen','collar flashed','steered his pod']],
 ['Silent Boom','ship touched','Metal rail',['Tap rail'],['Slide speaker','Tap rail','Tap rail','Tap rail'],'only after',['beacon broke','through metal','note about beans','raced through']],
 ['Hungry Garden','working light','Grow lamp',['Grow'],['Lamp','Grow'],'light energy',['tray sat','restored light','New leaves','colder room']],
 ['Turnaround Beam','upper one','Flat mirror',['Scan'],['Turn mirror','Turn mirror','Scan'],'Tilting the mirror',['beam missed','mirror redirected','key fell','by making it brighter']],
 ['Key Below','Steel clips','Magnetic crane',['Lift'],['Move right','Height','Lift'],'magnet lifted clips',['wrapped steel','pulled it up','damp cabinet','brass token']],
 ['Last Drop','cold pipe','Cooling plate',['Collect'],['Plate','Drain','Collect'],'Drops formed',['leave the tray','surface formed','caught the drops','escaped through']],
 ['Lights Out','lamp works','Switch board',['Test'],['Red switch','Blue switch','Test'],'One break',['lamp went dark','closed the gaps','cracked mirror','broken lamp']],
 ['Shrimp Trouble','removed the green fuzz','Algae nursery',['Fish'],['Algae','Shrimp','Fish'],'more fish would need',['scrubbed away','lost their food','rebuilt the chain','Extra fish']],
 ['One Giant Hop','Mass','Hook gauge',['Lift'],['Mass','Mass','Force','Lift'],'seal held',['weighed less','same mass','moving stripe','vanished in transit']],
 ['Hide and Squeak','footsteps','Striped boxes',['Count'],['Mat','Freeze frame','Count'],'outline shows',['stripe blinked','plain mat','safe before the cart','thin air']],
 ['Solar Soup','local cable','Dock cable',['Send'],['Save','Wait','Send'],'cable and lights',['flare disrupted','local message','after the alert','lights went out']],
 ['Other Me','Aim the beam','Lamp circuit',['Aim mirror'],['Close loop','Aim mirror','Tap rail × 3'],'without the sock',['explained the door','powered the lamp','brought the crew','sock powered']]
];
const num=i=>String(i+1).padStart(2,'0');
function choice(fragment,wrong){
 const choices=ui.buttons().filter(b=>/^[ABC] /.test(b.label));
 check(choices.length===3&&choices.filter(b=>b.label.includes(fragment)).length===1,'Unclear answer '+fragment);
 if(wrong)for(const b of choices.filter(b=>!b.label.includes(fragment))) {ui.click(b.label);check(/role="status">[^<]+</.test(ui.raw()),'Expected wrong-answer hint')}
 ui.click(choices.find(b=>b.label.includes(fragment)).label);
}

function play(i,wrong=false,reload=false){
 const [title,radio,spot,fail,trial,proof,recap]=scenarios[i];
 const resume=()=>{if(reload){ui=makeUI(ui.storage);ui.click('Resume issue '+num(i))}};
 ui.contains(title);
 if(wrong&&i>0){
    ui.click('Previously…');ui.contains('Which event really happened');
    const mistake=ui.buttons().find(b=>b.label.includes(scenarios[i-1][6][3]));
    ui.click(mistake.label);ui.contains('Remember the clues');ui.click('Try again');
    const recall=ui.buttons().find(b=>b.label.includes(scenarios[i-1][6][2]));
    ui.click(recall.label);ui.contains('You remembered!');ui.click('Back to the story');
 }
 if(wrong){
   ui.click('Notebook');ui.contains('Your mission');ui.contains('Opening panel');check(!ui.what().includes('Radio message'),'Spoiler');ui.click('Close');
 }
 ui.click('Read from start');check(!ui.has('Next page')&&!ui.what().includes('FIELD LOG'),'Unread pages must stay hidden');
 ui.click('Return to game','Next page');resume();ui.click('Previous','Next page','Incoming call');
 ui.click('Read from start','Next page');check(!ui.has('Next page')&&!ui.what().includes('FIELD LOG'),'Radio spoiler');
 ui.click('Return to game');check(!ui.has(/^[ABC] /),'Question shown before listening');
 ui.click('Listen');
 if(wrong){
   ui.contains('Radio text is available');ui.click('Hide text','Read instead');resume();ui.contains('Incoming signal');
 }else{check(ui.speech.at(-1)?.text.length>20,'Radio voice');ui.speech.at(-1).onend()}
 choice(radio,wrong);ui.contains('FIELD LOG');ui.click('Investigate');
 if(wrong){ui.click('Reread clues');ui.contains('Dr. Reyes’ notes');ui.click('Close')}
 choice(spot,wrong);ui.click('Read from start','Next page','Next page','Next page');
 check(!ui.has('Next page')&&!ui.has('Try the experiment'),'No skipping the lab');
 ui.click('Return to game','Try the experiment');resume();
 if(wrong){
   ui.click(...fail);check(!ui.has('Tell BOLT')&&/role="status">[^<]+</.test(ui.raw()),'Wrong lab attempt');
   resume();ui.click('Notebook');ui.contains('What we found');ui.click('Close')
 }
 for(const t of trial){check(!ui.has('Tell BOLT'),'Early lab success');ui.click(t)}
 ui.click('Tell BOLT','Check BOLT’s theory');choice(proof,wrong);
 const paths={3:[8,9,10,11,7,3],7:[8,4,0,1,2,1,0,4,8,12,13,14,15,11,7,3],11:[8,9,5,1,0,1,5,6,7,3]};
 if(paths[i]){ui.click('Guide BOLT');
  const tile=n=>ui.click(new RegExp('row '+(1+Math.floor(n/4))+', column '+(1+n%4)));
  if(wrong){
   tile(3);ui.contains('one tile');tile(8);ui.click('Undo');tile(8);ui.click('Start over');
  }
  paths[i].forEach((n,k)=>{tile(n);if(k===2)resume()});
  ui.contains('BOSS CLEARED');ui.click('Back to the story');ui.contains('Page 6 / 7');ui.click('Next page')
 }
 ui.click('Build the recap');
 const pick=j=>ui.click(new RegExp('^[+123] .*'+recap[j]));
 if(wrong){
   resume();ui.click('Reread clues');ui.contains('Last panel');ui.click('Close');
   pick(1);pick(1);ui.contains('0 / 3 panels');pick(3);pick(1);pick(2);ui.click('Check my story');ui.contains('never happened. Reread');
   pick(1);pick(0);pick(2);ui.click('Check my story');ui.contains('Which one happened first?');
 }
 pick(0);pick(1);pick(2);ui.click('Check my story');ui.contains('Issue solved!');
 check(ui.what().includes('Plus a foil cover')===!wrong,'Unexpected foil');
 ui.contains('Tell it your way');
 if(wrong){ui.click('Flip gag!','Flip!','Flip!');ui.contains('SPLAT!');ui.click('Close')}
 const score=ui.storage['outpost13.v1'];
 ui.click('Read as a book');ui.contains('From Gran’s notebook');ui.contains(title);
 check(!ui.has('Investigate')&&!ui.has('Next page'),'Puzzle interruption in chapter');
 check(!ui.has('Next chapter')||i<11&&!wrong,'Chapter skips an unsolved issue');
 ui.click('Close chapter');ui.contains('Issue solved!');
 ui.click('Read full comic');ui.contains('Read aloud');ui.click('Read aloud');
 if(wrong)ui.contains('Voice unavailable');
 else {check(ui.speech.at(-1).text.length>20,'Missing panel audio');ui.click('Stop reading')}
 ui.click('Next page','Previous','Next page');
 for(let page=2;page<(paths[i]?7:6);page++)ui.click('Next page');
 check(!ui.has('Next page')&&!ui.has('Try the experiment'),'Uninterrupted comic');
 check(score===ui.storage['outpost13.v1'],'Book changed puzzle results');
 ui.click('First page','Close comic');ui.contains('Issue solved!');ui.click('Play recap');
 if(!wrong)check(recap.slice(0,3).every(v=>ui.speech.at(-1).text.includes(v)),'Recap missing events');
 completed++;
}
ui=makeUI();
ui.contains('0 / 12 solved');ui.click('Later issues','Earlier issues',/Other Me/);ui.contains('Finish issue 11');ui.click('Play issue 01');
for(let i=0;i<12;i++){
 play(i,true,true);
 ui.click('My cabin');ui.contains('Foil covers • 0/12');check(!!ui.has('Open the alternate art page')===(i>=2),'Bonus gating');
 ui.click('Close',i===11?'Back to shelf':'Next issue');
}
ui.contains('12 / 12 solved');ui.click('Reading progress');ui.contains('Radio details 0 / 12');ui.contains('0/4 first try');ui.contains('1 lab retry');ui.click('Close');
ui=makeUI(ui.storage,'voice');
for(let i=0;i<12;i++){
 ui.click(new RegExp(scenarios[i][0]),'Replay puzzles');play(i);
 ui.click('My cabin');ui.contains('Foil covers • '+(i+1)+'/12');ui.click(new RegExp(scenarios[i][0]));ui.contains('Foil #'+num(i));ui.click('Back to cabin','Close','Comic shelf');
}
ui=makeUI(ui.storage,'voice');ui.click('Reading progress');ui.contains('Radio details 0 / 12');ui.contains('4/4 first try');ui.click('Close','My cabin',/Moon mug/,/Moon mug/,'Open the alternate art page','Back to cabin','Close','Replay finale');ui.contains('Other Me');ui.click('Comic shelf');
console.log({checks,clicks,loads,completed});
ui.click(/Pickle’s Signal/,'Read as a book','Next chapter');ui.contains('Silent Boom');
 ui.click('Previous chapter');ui.contains('Pickle’s Signal');ui.click('Close chapter');
 ui.click(/Pickle’s Signal/,'Read full comic','Next page','Next page','Close comic');
 ui=makeUI(ui.storage,'voice');ui.click(/Pickle’s Signal/,'Page 3');ui.contains('FIELD LOG');
 ui.click('Toggle text size','Next page','Close comic');ui.contains('12 / 12 solved');
 if(process.argv.includes('stress')){
 for(let j=0;j<97;j++){ui.click('Replay finale');play(11);ui.click('Back to shelf')}
 ui.click('Reading progress');ui.contains('Radio details 0 / 12');ui.click('Close')
}
ui.click('Settings',/Bigger type/,/Music/,/Sound effects/,'Reset this device','Keep playing','Reset this device','Erase my save');
check(!ui.storage['outpost13.bookmarks'],'Uncleared bookmarks');
 ui=makeUI(ui.storage);ui.contains('0 / 12 solved');
ui=makeUI({},'blocked');ui.contains('Temporary session');
ui=makeUI({},'voiceError');ui.click('Play issue 01','Next page','Incoming call','Listen');ui.contains('Radio text is available');
ui=makeUI({},'voice');ui.click('Play issue 01','Next page','Incoming call','Listen');ui.hidden();ui.speech.at(-1).onerror();check(!ui.has('Hide text'),'Stale voice error');
console.log({checks,clicks,loads,completed});

if(process.argv.includes('probes')){
 let probe=makeUI();probe.click('Play issue 01','Next page','Incoming call','Read instead');ui=probe;choice('travel pod');ui.click('Investigate');choice('Air intake');ui.click('Try the experiment');ui.click('Fan');ui.contains('Fan off');
 ui=makeUI(ui.storage);ui.click('Resume issue 01');check((ui.what().includes('Fan off')),'After reload, Fan off saved?');
 if(!ui.what().includes('Fan off'))ui.click('Fan');
 ui.click('Lift pod');ui.contains('Tell BOLT');ui=makeUI(ui.storage);ui.click('Resume issue 01');check((!!ui.has('Tell BOLT')),'After reload, solved lab saved?');
 if(!ui.has('Tell BOLT')){if(!ui.what().includes('Fan off'))ui.click('Fan');ui.click('Lift pod')}
 ui.click('Tell BOLT','Check BOLT’s theory');choice('Loose pages');ui.click('Build the recap',/fan started/,/against a screen/);ui.contains('2 / 3 panels');ui=makeUI(ui.storage);ui.click('Resume issue 01');check((ui.what().includes('2 / 3 panels')),'After reload, panel selections saved?');
 ui=makeUI({},'voice');ui.click('Play issue 01','Next page','Incoming call','Listen');check(!(!!ui.has(/^[ABC] /)),'Before speech ends, answers visible?');ui.hidden();check(!(!!ui.has(/^[ABC] /)),'After cancelling speech, answers visible?');
 ui=makeUI();ui.click('Play issue 01','Next page','Incoming call');const stale=makeUI(ui.storage),old={...ui.storage};ui.click('Settings','Reset this device','Erase my save');ui.contains('0 / 12 solved');for(const key of new Set([...Object.keys(old),...Object.keys(ui.storage)]))if(old[key]!==ui.storage[key])stale.storageEvent(key,old[key]);if(stale.has('Resume issue 01'))stale.click('Resume issue 01');const same=makeUI(ui.storage);check(!(!!same.has('Resume issue 01')),'Stale save reappears?');
}


ui=makeUI({},'voice');ui.click('Play issue 01','Next page','Incoming call','Listen');
check(!ui.has(/^[ABC] /),'Premature voice credit');ui.speech.at(-1).onend();
check(!!ui.has(/^[ABC] /),'Completed voice should show choices');
const previousSave={'outpost13.v1':JSON.stringify({cleared:2,runs:{2:{page:0,panel:1,miss:[0,0,0,0],tries:0,reviews:0}},audio:false})};
const returning=makeUI(previousSave);
returning.contains('2 / 12 solved');returning.click('Resume issue 03');returning.contains('Hungry Garden');returning.contains('Incoming call');
const player={...ui.storage,'outpost13.bookmarks':'{"0":2}'};
const snapshot=JSON.stringify(player);
ui=makeUI(player,'voice','?build=release&practice=1');
ui.contains('Practice mode');ui.click('Play issue 01');play(0);
ui.click('Settings','Reset practice','Erase my save');ui.contains('0 / 12 solved');
check(JSON.stringify(player)===snapshot,'Practice altered the regular player save');
ui=makeUI({},'recordings');
ui.click('Module 01 Air lab next','One panel','Read panel');
check(ui.clips.at(-1).src==='o13-cadet0100.mp3','Opening panel');
ui.clips.at(-1).onended();
check(!ui.has('Hear BOLT')&&!ui.has('Next page')&&!ui.what().includes('rock had hit'),'Leaked upcoming panel');
ui.click('Notebook');check(!ui.what().includes('rock had hit'),'Notebook spoiler');
ui.click('Close','Read from start','Read panel');ui.clips.at(-1).onended();
check(!ui.has('Next panel'),'Reread spoiler');
ui.click('Return to game','Next panel','Pin page 1 panel 2');
ui=makeUI(ui.storage,'recordings');
ui.click('Resume issue 01');ui.contains('Panel 2 / 3');ui.contains('Pinned');
ui.click('Read panel');check(ui.clips.at(-1).src==='o13-cadet0101.mp3','Second panel');
ui.click('Next panel','Next page','Full page','Incoming call','Read instead');
choice(scenarios[0][1]);ui.click('Pin page 3 panel 4','Investigate');
choice(scenarios[0][2]);ui.click('Try the experiment','Use Fan','Use Lift pod','Tell BOLT','Check BOLT’s theory');
ui.contains('Your clue • Page 3, panel 4');
ui.click('Change clue',/^Page 5 • 1/);
ui.contains('Your clue • Page 5, panel 1');
// Exercise recorded dialogue, blocked audio, interrupted calls and mixed page narration.
for(let i=0;i<12;i++){
 const n=num(i),previous={'outpost13.v1':JSON.stringify({cleared:i,audio:false})};
 ui=makeUI(previous,'recordings');
 const expectClip=key=>{const clip=ui.clips.at(-1);check(clip?.src==='o13-'+key+(/^(bolt|room|quip)/.test(key)?'.wav':'.mp3'),'Wrong voice for '+key);return clip};
 ui.click('Play issue '+n,'Hear BOLT');const joke=expectClip('quip'+n);
 ui.click('Next page');check(joke.paused,'Line kept playing after page turn');
 ui.click('Incoming call','Listen');const interrupted=expectClip('gran'+n);
 ui.click('Stop message');interrupted.onended();check(!ui.has(/^[ABC] /),'Cancelled call got listening credit');
 ui.click('Listen');const hidden=expectClip('gran'+n);ui.hidden();hidden.onended();
 check(hidden.paused&&!ui.has(/^[ABC] /),'Background call got credit');
 ui.click('Listen');expectClip('gran'+n).onended();check(!!ui.has(/^[ABC] /),'Call did not reveal question');
 ui.click('Replay');expectClip('gran'+n).onerror();check(!ui.speech.length,'Failed recording started device speech');
 choice(scenarios[i][1]);ui.click('Hear Gran');expectClip('gran'+n).onended();
 ui.click('Investigate');choice(scenarios[i][2]);ui.click('Try the experiment',...scenarios[i][4],'Tell BOLT','Hear BOLT');
 expectClip('bolt'+n).onended();ui.click('Check BOLT’s theory','Hear BOLT');expectClip('bolt'+n).onended();
 ui=makeUI({'outpost13.v1':JSON.stringify({cleared:12})},'recordings');
 ui.click(new RegExp(scenarios[i][0]),'Read full comic','Read aloud');expectClip('cadet'+n+'00').onended();expectClip('cadet'+n+'01').onended();
 expectClip('quip'+n).onended();ui.contains('Read aloud');
 const boss=(i+1)%4===0;
 const panels=[3,3,4,3,3,3,...(boss?[2]:[])];
 for(let p=1;p<panels.length;p++){
   ui.click('Next page','Read aloud');
   for(let j=0;j<panels[p];j++){
     const special={'20':'gran'+n,'41':'bolt'+n,'52':boss?'room'+num(Math.floor(i/4)):null};
     expectClip(special[''+p+j]||'cadet'+n+p+j).onended();
   }
   ui.contains('Read aloud');
 }
 ui.click('First page','One panel');
 for(let p=0;p<panels.length;p++){
   if(p)ui.click('Next page');
   if(p===1){ui.click('Previous page');ui.contains('Panel 3 / 3');ui.click('Next page')}
   for(let j=0;j<panels[p];j++){
     if(j)ui.click('Next panel');
     ui.contains('Panel '+(j+1)+' / '+panels[p]);
     ui.click('Read panel');
     const special={'02':'quip'+n,'20':'gran'+n,'41':'bolt'+n,'52':boss?'room'+num(Math.floor(i/4)):null};
     expectClip(special[''+p+j]||'cadet'+n+p+j).onended();
     check(!ui.has('Stop reading'),'Auto-advanced in single panel mode');
   }
 }
 check(ui.speech.length===0,'A panel unexpectedly used system speech');
 ui=makeUI({'outpost13.v1':JSON.stringify({cleared:i,audio:false,focus:true})},'recordings');
 ui.click('Play issue '+n);
 for(let p=0;p<panels.length;p++){
   for(let j=1;j<panels[p];j++)ui.click('Next panel');
   if(p===0||p===5&&boss)ui.click('Next page');
   if(p===1){ui.click('Incoming call','Read instead');choice(scenarios[i][1])}
   if(p===2){ui.click('Investigate');choice(scenarios[i][2])}
   if(p===3){
     ui.click('Try the experiment');
     const direct=scenarios[i][4].map(x=>ui.has('Use '+x)?'Use '+x:x);
     ui.click(...direct,'Tell BOLT');
   }
   if(p===4){
     ui.click('Check BOLT’s theory');choice(scenarios[i][5]);
     if(boss){
       ui.click('Guide BOLT');
       const route={3:[8,9,10,11,7,3],7:[8,4,0,1,2,1,0,4,8,12,13,14,15,11,7,3],11:[8,9,5,1,0,1,5,6,7,3]}[i];
       for(const tile of route)ui.click(new RegExp('row '+(1+Math.floor(tile/4))+', column '+(1+tile%4)));
       ui.click('Back to the story');
     }
   }
 }
 ui.click('Build the recap');
 for(const event of scenarios[i][6].slice(0,3))ui.click(ui.buttons().find(b=>b.label.includes(event)).label);
 ui.click('Check my story','Play recap');expectClip('cadet'+n+'70').onended();
 ui.click('Comic shelf');ui.contains((i+1)+' / 12 online');
 completed++;
}
ui=makeUI({},'recordings');ui.click('Play issue 01','Next page','Incoming call','Listen');
ui.clips.at(-1).onerror();check(!ui.speech.length,'Unexpected device speech');ui.contains('Radio text is available');
check(!JSON.parse(ui.storage['outpost13.v1']).runs[0].heard,'Failed playback counted as heard');
ui=makeUI({},'recordings');
ui.click('Play issue 01','Next page','Incoming call','Listen');ui.clips.at(-1).onended();
choice('travel pod');ui.click('Investigate');choice('Air intake');
ui.click('Try the experiment','Fan','Lift pod','Tell BOLT','Check BOLT’s theory');choice('Loose pages');
ui.click('Build the recap',/fan started/,/against a screen/,/collar flashed/,'Check my story','Play recap');
const recapClip=ui.clips.at(-1);check(recapClip.src==='o13-cadet0170.mp3','Wrong recap');
ui.click('Stop recap');check(recapClip.paused,'Unstoppable recap');
ui.click('Next issue','Next page','Incoming call','Read instead');choice('ship touched');
ui.click('Investigate');choice('Metal rail');
ui.click('Try the experiment','Slide speaker','Tap rail','Tap rail','Tap rail');
check(ui.clips.filter(clip=>clip.src==='o13-tap.mp3').length===3,'Missing family signal');
for(const asset of ['radio','win','solved','click','page'])check(ui.clips.some(c=>c.src==='o13-'+asset+'.mp3'),'Missing cue '+asset);
ui=makeUI({},'recordings');
ui.click('Play issue 01','Read aloud');
ui.clips.at(-1).onended();
ui.clips.at(-1).onerror();
check(!ui.speech.length,'Mid-page fallback changed the voice');
ui.contains('Voice unavailable');
ui.click('Read aloud');check(ui.clips.at(-1).src==='o13-cadet0100.mp3','Retry did not restart page');
ui.click('Stop reading','Settings','Device voice • Off','Close','Read aloud');
const count=ui.clips.length;
for(let i=0;i<3;i++)ui.speech.at(-1).onend();
check(ui.speech.length===3&&ui.clips.length===count,'Mixed casts on device setting');
ui.click('Settings','Device voice • On','Close','Read aloud');
check(ui.clips.at(-1).src==='o13-cadet0100.mp3','Cast setting ignored');
console.log('Regression paths passed.',{checks,clicks,loads,completed});
