// Compact simulations. A successful trial stays visible until the reader moves on.
const labs = [
  [
    "Free the pod. Stop the pull, then lift the pod off the screen.",
    [
      "Fan",
      "Lift pod"
    ],
    "The air stops pushing. The pod lifts free!",
    "The moving air is still pushing the pod against the screen."
  ],
  [
    "Connect the speaker to the rail. Then tap back three times.",
    [
      "Slide speaker",
      "Tap rail"
    ],
    "Three vibrations traveled down the solid rail.",
    "The speaker needs to touch the rail first."
  ],
  [
    "Test the pale tray for a week. Keep the things that already match the healthy tray the same.",
    [
      "Lamp",
      "Water",
      "Grow"
    ],
    "A week later, the leaves can make sugars again.",
    "Keep the soil damp and give the leaves light."
  ],
  [
    "Aim the beam at the sensor Gran named. Then scan.",
    [
      "Turn mirror",
      "Scan"
    ],
    "The reflected beam hits the upper sensor!",
    "That beam misses the top sensor. Follow the red line."
  ],
  [
    "Move the magnet over the key. Lower it close, then lift.",
    [
      "Move right",
      "Height",
      "Lift"
    ],
    "The steel key rises through the gap.",
    "Line up the magnet with the middle slot. Get close enough to pull the key."
  ],
  [
    "Recover the missing water. Look at the plate and the path each drop will take.",
    [
      "Plate",
      "Drain",
      "Collect"
    ],
    "The vapor cools into drops. The tank fills!",
    "Look for drops on a cold plate, then check where they fall."
  ],
  [
    "Complete the loop to light the signal. Test the lamp.",
    [
      "Red switch",
      "Blue switch",
      "Test"
    ],
    "No gaps! Current flows through the whole loop.",
    "Trace the whole loop. Is either switch still open?"
  ],
  [
    "Rebuild the tank. Add the food source first, then each animal that eats it.",
    [
      "Fish",
      "Algae",
      "Shrimp"
    ],
    "Algae use light to make food. Shrimp eat algae. Fish eat shrimp.",
    "Add what this creature eats before adding it."
  ],
  [
    "Set the cargo mass and the hook reading on the Moon. On Earth it was 6 kg and 6 bars.",
    [
      "Mass",
      "Force",
      "Lift"
    ],
    "Same 6 kg of matter. Only one bar of force!",
    "The seal held. Divide the Earth force by six and keep all the matter."
  ],
  [
    "Help BOLT count both newts in a single picture. Try the mats and camera.",
    [
      "Mat",
      "Freeze frame",
      "Count"
    ],
    "Two sets of stripes, two little newts!",
    "Use a plain background and freeze their movement."
  ],
  [
    "Get the request to Earth in three steps. Follow Gran’s advice.",
    [
      "Send",
      "Save",
      "Wait"
    ],
    "Earth received the whole request.",
    "Keep the message safe before you wait. Send after the alert clears."
  ],
  [
    "Test the model door in the order Gran gave you.",
    [
      "Aim mirror",
      "Tap rail × 3",
      "Close loop"
    ],
    "The model opened! The duck is through.",
    "Check the signal. The mirror needs light. The rail comes last."
  ]
];
const chains={7:[1,2,0],10:[1,2,0],11:[2,0,1]};
function attempt(i,v,k){
 const chain=chains[i];
 if(chain){
   if(k!==chain[v[0]]) return -1;
   return ++v[0]===3?1:0;
 }
 if(k===labs[i][1].length-1){
   if(i===1 && v[0]) return ++v[1]===3?1:0;
   const [a,b]=v;
   const pass={0:a,2:a&&!b,3:a===2,4:a===1&&b,5:a&&b,6:a&&b,8:a===2&&b===1,9:a&&b};
   return pass[i]?1:-1;
 }
 if(i===9&&k===0)v[1]=0;
 v[k]=(v[k]+1)%([3,8].includes(i)||(i===4&&k===0)?3:2);
 if(i===1) v[1]=0;
 return 0;
}
function labView(i,[a,b],done){
 const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="5"/>`;
 const line=(d,c='#fff',w=5)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const label=(x,y,t,c='#fff')=>`<text x="${x}" y="${y}" fill="${c}" stroke="none" text-anchor="middle" font-size="15" font-weight="bold">${t}</text>`;
 const gold='#ffda37', blue='#45edff',green='#a1ec39', red='#ff6745', gray='#a2b6cd';
 const seq=Array.from({length:3},(_,j)=>j);
 let scene='';
 if(chains[i]){
   scene=seq.map(j=>box(9+102*j,40,98,58,j<a?green:'#415281')+label(58+102*j,74,j<a?labs[i][1][chains[i][j]]:j+1,j<a?'#13132a':'white')).join('');
 }else switch(i){
 case 0:{
   const x=done?120:209;
   scene=box(232,12,65,110,gray)+seq.map(j=>box(238,30+29*j,51,13,'#253456')).join('')+
   dot(x,70,23,green)+dot(x-9,66,5,'white')+dot(x+8,66,5,'white')+
   (a?'':seq.map(j=>line('M30 '+(38+j*30)+' h125 l-11 -8 m11 8 l-11 8',blue)).join(''))+label(82,126,a?'Fan off':'Fan on');
   break;
 }
 case 1:scene=box(30,79,260,14,gray)+box(51,a?42:8,53,37,gold)+seq.map(j=>dot(150+j*50,59,12,b>j?blue:'#334875')).join('')+label(160,120,a?'Taps: '+b+' / 3':'Speaker loose');break;
 case 2:scene=box(100,6,120,15,a?gold:gray)+(a?line('M125 26l-15 20 M160 26v20 M195 26l15 20',gold):'')+box(115,92,90,38,'#b95936')+line('M160 90v-28',green)+dot(149,64,done?16:9,green)+dot(171,60,done?16:9,green)+label(56,87,b?'Dry':'Damp',b?red:blue)+label(264,87,a?'Lit':'Dark');break;
 case 3:scene=box(142,5,36,16,a===2?green:gray)+label(221,18,'TOP')+box(142,118,36,16,a===0?gold:gray)+line('M14 70H160'+['V115','H299','V24'][a],red,4)+line(['M137 47l46 46','M130 70h60','M137 93l46 -46'][a],blue,8);break;
 case 4:scene=seq.map(j=>box(14+j*102,92,87,38,gray)).join('')+label(56,117,'Brass','#111')+label(262,117,'Plastic','#111')+label(160,done?80:117,'Key',done?gold:'#111')+line('M'+(57+a*102)+' 0v'+(b&&!done?52:10))+box(30+a*102,b&&!done?52:10,54,32,red)+label(57+a*102,b&&!done?74:32,b?'Low':'High');break;
 case 5:scene=box(54,8,212,19,a?blue:red)+line(b?'M160 28l65 38':'M160 28L90 66',gray,8)+box(48,91,87,38,'#714166')+box(182,91,87,38,done?blue:'#29355c')+label(92,115,'Boot')+label(225,115,'Tank')+(a?dot(b?225:90,78,7,blue):'')+label(32,22,a?'Cold':'Hot');break;
 case 6:scene=line('M160 115H40V41H85 M124 41H197 M236 41H280V115H160',a&&b?gold:gray)+line(a?'M85 41H124':'M85 41L118 13',red,8)+line(b?'M197 41H236':'M197 41L230 13',blue,8)+dot(160,41,24,a&&b?gold:gray)+box(125,99,70,31,green)+label(160,120,'−    +','#111');break;
 case 8:scene=label(80,30,'Cargo mass')+label(236,30,'Hook force')+box(20,45,120,72,'#283866')+box(180,45,120,72,'#283866')+label(80,87,[1,3,6][a]+' kg',gold)+label(240,87,[6,1,3][b]+(b===1?' bar':' bars'),blue);break;
 case 9:scene=box(10,5,300,130,a?'#fef2ca':green)+(a?'':Array.from({length:15},(_,j)=>line('M'+(18+j*20)+' 9v122','#558925',10)).join(''))+`<g class="${b?'':'wiggle'}">`+[80,193].map(x=>box(x,53,53,30,green)+line('M'+(x+11)+' 56v24 m11 -24v24','#558925')+dot(x+44,63,5,'white')).join('')+'</g>'+label(160,120,b?'Frozen':'Moving','#101536');break;
 }
 const state=[
  a?'Fan off':'Fan on', (a?'Attached':'Loose')+', taps '+b,
  (a?'Lit':'Dark')+(b?', dry':', damp'), ['Down','Straight','Up'][a],
  ['Left','Center','Right'][a]+(b?', low':', high'), (a?'Cold':'Warm')+(b?', tank':', boot'),
  'Red '+(a?'closed':'open')+', blue '+(b?'closed':'open'), a+' steps complete',
  [1,3,6][a]+' kilograms, '+[6,1,3][b]+(b===1?' bar':' bars'), (a?'Plain':'Striped')+(b?', frozen':', moving'),
  a+' steps complete',a+' steps complete'
 ][i];
 return `<svg class="trial"  viewBox="0 0 320 140" stroke="#0a1121" stroke-width="3" stroke-linecap="round" role="img" aria-label="${issues[i].topic} experiment. ${state}">${scene}</svg>`;
}

// Mapped detours. A robot moves through adjacent cells and picks up two items
// in story order. Movement and backtracking are free. No time or speed score.
const detours={
  "3": {
    "title": "Catch that cake!",
    "story": "The key is under the cake. The cart rolls toward the loudest sound. Cross the quiet foam to start the drum. Pick up the cake while the cart is beside it, then head for the exit. Avoid the noisy metal tiles.",
    "map": [
      "..XG",
      "X.X.",
      "D..C",
      "SX.."
    ],
    "first": "Drum",
    "second": "Cake",
    "safe": "Foam",
    "hazard": "Metal",
    "fail": "CLANG! The cart rolled away. Try the foam tiles.",
    "win": "The cart rolls toward the drum. BOLT grabs the cake plate. What’s sliding off the bottom?",
    "row": 0
  },
  "7": {
    "title": "Escape from Big Fin",
    "story": "We can only move the old tank once Big Fin leaves. Swim through clear water. Get algae to attract a shrimp. Then lead the shrimp toward the exit. Big Fin will follow. Avoid the nets.",
    "map": [
      "..DG",
      ".XX.",
      "..X.",
      "S..C"
    ],
    "first": "Algae",
    "second": "Shrimp",
    "safe": "Water",
    "hazard": "Net",
    "fail": "SNAG! That net grabbed BOLT. Swim around it.",
    "win": "The shrimp climbs onto BOLT. Big Fin follows them through the passage. All the fish are safe!",
    "row": 1
  },
  "11": {
    "title": "The hall of mirrors",
    "story": "Those extra BOLTs are reflections. Guide the real BOLT along solid tiles. Pick up the replacement mirror, bring it to the lamp, then go to the exit to signal Gran. A cracked tile makes BOLT back up.",
    "map": [
      "D.XG",
      "X..C",
      "..X.",
      "S.X."
    ],
    "first": "Mirror",
    "second": "Lamp",
    "safe": "Solid",
    "hazard": "Crack",
    "fail": "WOBBLE! BOLT backed up one step. Look for solid tiles.",
    "win": "The new mirror sends the light to the upper sensor. Only one thing left to do.",
    "row": 2
  }
};
function journey(id,path){
 const d=detours[id];
 let pos=12,step=0,error='';
 if(!d)return {pos,step,error};
 for(const next of path){
   const row=Math.floor(next/4);
   if(step===3||!integer(next,15)||Math.abs(pos%4-next%4)+Math.abs(Math.floor(pos/4)-row)!==1){
     error='Move one tile at a time. Try a glowing edge next to BOLT.';break;
   }
   const symbol=d.map[row][next%4];
   if(symbol==='X'){error=d.fail;break}
   if(symbol==='C'&&!step){error='Hold on! What do you need before the '+d.second.toLowerCase()+'?';break}
   if(symbol==='G'&&step<2){error='The exit needs both steps. Check the mission again.';break}
   if(symbol==='D'&&!step) step=1;
   if(symbol==='C'&&step===1) step=2;
   if(symbol==='G') step=3;
   pos=next;
 }
 return {pos,step,error};
}
function battle(id,path){
 const d=detours[id],{pos,step}=journey(id,path);
 const names={S:'Start',D:d.first,C:d.second,G:'Exit',X:d.hazard,'.':d.safe};
 if(step===3)return `<div class="split">${pic(d.row*3+2,'gags','BOLT celebrates')}<div><small>BOSS CLEARED</small><h2>${d.title}</h2><p>${d.win}</p>${cta('escape','Back to the story')}</div></div>`;
 const board=d.map.join('').split('').map((v,i)=>{
   const here=pos===i,near=Math.abs(pos%4-i%4)+Math.abs(Math.floor(pos/4)-Math.floor(i/4))===1;
   const label=here?'BOLT':names[v];
   return btn('step:'+i,here?pic(1,'cast','BOLT'):label,'tile tile'+v+(near?' near':'')+(here?' robot':''),`aria-label="${label} • row ${1+Math.floor(i/4)}, column ${1+i%4}"`);
 }).join('');
 return `<div class="split"><div><small>BOSS ROOM • ${step} / 2 TASKS</small><h2>${d.title}</h2><p>${d.story}</p><b>Tap a tile next to BOLT to move.</b></div><div><div class="board">${board}</div><div class="controls">${btn('undo','Undo')}${btn('restart','Start over')}</div></div></div>`;
}

// Targets use the same 320 by 140 coordinate system as the drawing.
function labRig(i,v,done){
 const display=labView(i,v,done);
 if(done)return display;
 if(chains[i])return '<div class="rig sequence">'+display+'</div><p class="guide">Tap a tile or drag it into the next slot.</p>';
 const [a,b]=v;
 const targets=[
   [[266,71],[202,70]],[[76,a?60:26],[224,87]],[[160,23],[56,52],[185,90]],
   [[160,70],[260,30]],[[57+a*102,b?68:26],[282,28],[160,108]],
   [[94,22],[150,58],[257,87]],[[94,36],[223,36],[160,87]],[],
   [[80,62],[240,62],[160,110]],[[40,70],[159,50],[280,70]]
 ][i];
 const knobs=targets.map(([x,y],k)=>btn('trial:'+k,k+1,'knob',
   'style="left:'+x/3.2+'%;top:'+y/1.4+'%" aria-label="Use '+labs[i][1][k]+'"')).join('');
 return '<div class="rig">'+display+knobs+'</div><p class="guide">Tap the numbered parts or use the controls below.</p>';
}
function labButtons(i){
 return labs[i][1].map((name,k)=>btn('trial:'+k,chains[i]?name:'<span>'+(k+1)+'</span>'+name,
  chains[i]?'blue dragTile':'blue numbered','aria-label="'+name+'"')).join('');
}
// Keep taps and keyboard clicks native. Only a real drag onto the diagram
// commits a move. Cancelling a drag never submits a trial.
let moving=null;
document.addEventListener('pointerdown',e=>{
 const tile=e.target.closest?.('.dragTile');
 if(!tile||e.button!==0||!e.isPrimary||moving)return;
 tile.setPointerCapture(e.pointerId);
 moving={tile,x:e.clientX,y:e.clientY,pointer:e.pointerId};
});
function dragStep(e){
 if(!moving||e.pointerId!==moving.pointer)return;
 const {tile,x,y}=moving;
 const dx=e.clientX-x,dy=e.clientY-y;
 if(Math.hypot(dx,dy)>7)moving.started=true;
 if(moving.started){
   tile.style.transform='translate('+dx+'px,'+dy+'px)';
   tile.style.zIndex='5';
 }
}
function endDrag(e){
 if(!moving||moving.pointer!==e.pointerId)return;
 const {tile,started}=moving;
 moving=null;
 if(!started)return;
 tile.style.transform='';tile.style.zIndex='';
 if(!tile.isConnected)return;
 const target=document.querySelector('.sequence')?.getBoundingClientRect();
 if(e.type==='pointerup'&&target&&e.clientX>=target.left&&e.clientX<=target.right&&e.clientY>=target.top&&e.clientY<=target.bottom){
   action(tile.dataset.do);
 }else render(false);
}
document.addEventListener('pointermove',dragStep);
for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,endDrag);
