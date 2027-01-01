// The field guide: forest friends met along the trail, and badges for memorable moments.
const GUIDE=(()=>{
const art=s=>`<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
// A button with four holes, `d` its darker color.
const knob=(x,y,r,c,d)=>`<circle cx="${x}" cy="${y+r*.11}" r="${r}" fill="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r*.68}" fill="none" stroke="${d}" stroke-width="${r*.11}"/><g fill="#3a1a20">${[-1,1].map(a=>[-1,1].map(b=>`<circle cx="${x+a*r*.24}" cy="${y+b*r*.24}" r="${r*.13}"/>`).join('')).join('')}</g>`;
const eyes=(a,b,y,r=4.5)=>[a,b].map(x=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3a1a20"/><circle cx="${x+r*.3}" cy="${y-r*.35}" r="${r*.32}" fill="#fff"/>`).join('');
const smile=(x,y,w=5)=>`<path d="M${x-w} ${y}q${w} ${w} ${w*2} 0" fill="none" stroke="#3a1a20" stroke-width="2.400" stroke-linecap="round"/>`;
// Turns one wing, paw or ear into two.
const both=s=>s+`<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
// One friend for each five levels: a name, a line and a picture.
const FRIENDS=[
['Dot the ladybird','Counts her spots every night. So far, still six.',
  both('<path d="M44 20Q41 8 32 7M26 84l-7 7M16 66l-9 3" fill="none" stroke="#3a1a20" stroke-width="3.500" stroke-linecap="round"/><circle cx="31" cy="7" r="3.500" fill="#3a1a20"/>')+'<path fill="#4a2530" d="M25 42q0-27 25-27t25 27z"/>'+'<circle cx="40" cy="28" r="6" fill="#fff"/><circle cx="60" cy="28" r="6" fill="#fff"/>'+eyes(41,59,29,3.2)+'<ellipse cx="50" cy="65" rx="39" ry="31" fill="#b5293c"/><ellipse cx="50" cy="62" rx="39" ry="30" fill="#f0514f"/><path d="M50 33v59" stroke="#b5293c" stroke-width="3"/>'+both(knob(33,46,7,'#fff3cf','#d9b07c')+knob(23,64,7,'#fff3cf','#d9b07c')+knob(38,76,7,'#fff3cf','#d9b07c'))],
['Bramble the hedgehog','Sews, naturally. Has never once lost a needle.',
  `<path fill="#7a4a35" d="${Array.from({length:15},(_,i)=>{const p=(a,r)=>`${(50+Math.cos(a)*r).toFixed(1)} ${(55+Math.sin(a)*r*.95).toFixed(1)}`,a=Math.PI*(.86+i*1.28/14);return `${i?'L':'M'}${p(a-.1,37)}L${p(a,47)}`}).join('')}L85 74Q80 91 50 91T15 74z"/>`+both('<ellipse cx="35" cy="91" rx="10" ry="5" fill="#b98a5a"/><circle cx="25" cy="49" r="8" fill="#e2bd7d"/><circle cx="25" cy="50" r="4" fill="#c98f6a"/>')+'<path fill="#f3d9a4" d="M50 36q27 0 27 28 0 26-27 26t-27-26q0-28 27-28z"/><path fill="#7a4a35" d="M31 43q5-10 19-10t19 10l-8-2-4 5-7-5-7 5-4-5z"/>'+both('<circle cx="33" cy="68" r="5" fill="#f4693c" opacity=".35"/>')+eyes(37,63,57)+knob(50,67,8.5,'#dc4150','#8f2238')+smile(50,81)],
['Puddle the frog','Sat on a button once. Nobody has asked for it back.',
  '<ellipse cx="50" cy="84" rx="46" ry="14" fill="#b8741c"/><ellipse cx="50" cy="80" rx="46" ry="14" fill="#ffd045"/><ellipse cx="50" cy="80" rx="36" ry="9.500" fill="none" stroke="#b8741c" stroke-width="2.500"/><g fill="#3a1a20"><ellipse cx="18" cy="77" rx="3" ry="1.800"/><ellipse cx="82" cy="77" rx="3" ry="1.800"/></g>'+both('<path fill="#4f9a45" d="M34 54Q12 56 16 76q1 5 8 5h16z"/><circle cx="31" cy="23" r="13" fill="#7cc35f"/><path fill="#7cc35f" d="M34 62q-4 14-10 20-2 4 4 4h11q4 0 4-6V62z"/>')+'<path fill="#7cc35f" d="M50 20q35 0 35 24 0 11-13 16l-2 14q-4 9-20 9t-20-9l-2-14Q15 55 15 44q0-24 35-24z"/><ellipse cx="50" cy="69" rx="14" ry="12" fill="#dff0b5"/>'+both('<circle cx="31" cy="22" r="8.500" fill="#fff"/><circle cx="25" cy="44" r="4.500" fill="#f4693c" opacity=".4"/>')+eyes(33,67,23,5)+'<path d="M33 42q17 13 34 0" fill="none" stroke="#2d5a30" stroke-width="2.800" stroke-linecap="round"/>'],
['Marigold the fox','Already has a fine coat. Came for the fastenings.',
  '<path fill="#e0702c" d="M66 90q26 2 27-22 0-13-9-20-1 12-10 17t-12 15z"/><path fill="#fff3cf" d="M93 66q0-12-9-18-1 8-5 12 6 5 14 6z"/><path fill="#f08a3c" d="M29 91q-4-36 21-36t21 36q0 3-4 3H33q-4 0-4-3z"/><path fill="#fff3cf" d="M39 94q-2-28 11-28t11 28z"/>'+both('<path fill="#f08a3c" d="M18 42L17 9q0-4 4-2l23 15z"/><path fill="#7a3a2a" d="M23 29V15l12 9z"/>')+'<path fill="#f08a3c" d="M50 17q24 0 34 25-10 19-34 24-24-5-34-24 10-25 34-25z"/>'+both('<path fill="#fff3cf" d="M16 42q17-5 26 5 5 7 8 19-24-5-34-24z"/>')+eyes(36,64,42,4.2)+'<path fill="#3a1a20" d="M44 54h12q0 6-6 8-6-2-6-8z"/><path fill="#2f7f86" d="M28 66q22 9 44 0 4 7-1 11-21 8-42 0-5-4-1-11z"/>'+knob(50,76,9,'#ffd045','#b8741c')],
['Hush the moth','Ate a hole in a scarf. Left a button to say sorry.',
  both('<path d="M47 24Q42 8 29 8" fill="none" stroke="#6b4a63" stroke-width="3" stroke-linecap="round"/><path d="M42 15l-5-7M37 11l-6-5M43 15l-8 2M37 12l-7 2" stroke="#6b4a63" stroke-width="2" stroke-linecap="round"/><path fill="#a786c9" d="M48 50q-9 42-27 41-14-2-10-20 3-14 20-20z"/><path fill="#d3b6e6" d="M48 32Q34 20 10 20q-7 0-6 8 2 31 28 34 12 0 16-9z"/><path d="M10 27q2 24 23 28" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>'+knob(28,39,10,'#ffd045','#b8741c')+knob(24,76,6,'#ff9c3d','#a8541c'))+'<path fill="#8b6a80" d="M41 46h18q3 24-9 42-12-18-9-42z"/><path d="M42 60h16M43 69h14M46 78h8" stroke="#6b4a63" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="47" rx="13" ry="8" fill="#fff3cf"/><circle cx="50" cy="33" r="12.500" fill="#f3e3d0"/>'+eyes(45,55,32,3.6)+smile(50,38,3)],
['Oona the owl','Sees every path in the dark. Only tells if you ask.',
  '<path fill="#6d4a3a" d="M22 12q1-7 8-3 9 6 20 6t20-6q7-4 8 3 1 10 5 24 4 16 2 30-3 24-35 24T15 66q-2-14 2-30 4-14 5-24z"/><path fill="#f3d9a4" d="M50 50q23 0 23 20 0 17-23 17T27 70q0-20 23-20z"/><path d="M36 66q4 5 8 0M46 66q4 5 8 0M56 66q4 5 8 0M41 75q4 5 8 0M51 75q4 5 8 0" fill="none" stroke="#b98a5a" stroke-width="2.600" stroke-linecap="round"/>'+both('<path fill="#533528" d="M16 42q15 7 13 30-1 12-7 12-8-7-8-22z"/><path d="M36 91v4M41 91v4M46 91v3" stroke="#f0a03c" stroke-width="4" stroke-linecap="round"/><circle cx="33" cy="36" r="18.500" fill="#e2bd7d"/>'+knob(33,36,13,'#46c0cc','#1f7a86'))+'<path fill="#f0a03c" d="M44 44h12q0 7-6 13-6-6-6-13z"/>'],
].map(([name,line,s])=>({name,line,pic:art(s)}));
const GROUP=5, LONG=7, empty=(l,i)=>!l.cells[i]||l.cells[i]===99;
// How many buttons the move from `was` to `l` cleared as a path. 0 for any other move, and for an undo.
const cleared=(l,was)=>was&&was.level===l.level&&l.clears===was.clears+1?was.cells.filter((v,i)=>v&&!l.cells[i]).length:0;
const full=(s,g,least)=>Array.from({length:GROUP},(_,i)=>s[g*GROUP+i]??0).every(n=>n>=least);
// Each badge: its id in the save, a name, how to earn it, its color, and a test of the board now `l`, before
// the move `was`, and the stars `s`. Undo puts `longest` and `clears` back, so nothing here counts twice.
const BADGES=[
['nine','One to nine','Clear a path of all nine numbers.','#ff9c3d',l=>l.longest===9],
['pair','Twice as nice',`Clear two paths of ${LONG} or more in one game.`,4,(l,was)=>cleared(l,was)>=LONG&&was.longest>=LONG],
['lights','Fairy lights','Have three paths lit at once.','#ffd045',l=>l.lit.length>=3],
['full','Breathing room','Clear a path when the board is full.','#46c0cc',(l,was)=>cleared(l,was)>0&&was.full],
['bare','Bare moss','Empty the board with your fifth path or later.','#fff0b0',(l,was)=>cleared(l,was)>0&&l.clears>=5&&l.cells.every((_,i)=>empty(l,i))],
['last','By a thread','Beat a level with one button left, or none.','#dc4150',l=>l.won&&l.spare<=1],
['three','Neatly done','Earn three stars on a level.','#ffd045',(l,was,s)=>s.some(n=>n===3)],
['group','Not a stitch wrong','Earn every star in five levels that share a friend.','#9b6bd6',(l,was,s)=>FRIENDS.some((_,g)=>full(s,g,3))],
['ten','Ten thousand','Score 10,000 in Classic.','#cc57a0',l=>!l.level&&l.best>=10000],
['twenty','Deep in the woods','Score 20,000 in Classic.','#5f86e6',l=>!l.level&&l.best>=20000],
].map(([id,name,how,c,test])=>({id,name,how,test,pic:`<svg class="knob" style="--c:${c}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="17"/><circle class="top" cx="20" cy="19" r="17"/><circle class="rim" cx="20" cy="19" r="11.500"/><g fill="#3a1a20"><circle cx="16" cy="15" r="2.300"/><circle cx="24" cy="15" r="2.300"/><circle cx="16" cy="23" r="2.300"/><circle cx="24" cy="23" r="2.300"/></g></svg>`}));

return (load,save,stars)=>{
  const $=i=>document.getElementById(i), main=document.querySelector('main'), note=$('notice');
  let have=new Set(),met=[],levels=0,queue=[],busy=false;
  const friends=()=>FRIENDS.slice(0,Math.floor(levels/GROUP)), known=()=>{const s=stars();return friends().map((_,g)=>full(s,g,1))};
  function check(l,was,quiet){
    const s=stars(),won=BADGES.filter(b=>!have.has(b.id)&&b.test(l,was,s));if(!won.length)return;
    won.forEach(b=>have.add(b.id));save('badges',[...have]);
    if(!quiet){queue.push(...won);if(!busy)next()}
  }
  // One notice at a time. They wait while a sheet is open, which would hide them from screen readers.
  function next(){
    busy=queue.length>0;if(!busy)return;
    if(document.querySelector('dialog[open]')){setTimeout(next,400);return}
    const b=queue.shift();note.innerHTML=`<span>${b.pic}<span>New badge: <b>${b.name}</b></span></span>`;spot();
    setTimeout(()=>{note.textContent='';setTimeout(next,250)},3800);
  }
  // In play a notice sits over the count or the goal, clear of the board. Elsewhere it's at the top.
  function spot(){
    const row=main.hidden||!$('end').hidden?null:($('goal').hidden?$('tape'):$('goal')).getBoundingClientRect(),el=note.firstChild;if(!el)return;
    note.style.top=row?Math.max(4,row.bottom+2-el.offsetHeight)+'px':'calc(10px + var(--st))';note.style.left=(row?row.x+row.width/2:innerWidth/2)+'px';
  }
  const seen=new MutationObserver(spot);for(const e of [main,$('end')])seen.observe(e,{attributes:true,attributeFilter:['hidden']});
  addEventListener('resize',spot);
  function open(){
    const k=known();
    $('gf').innerHTML=friends().map((f,g)=>{const a=g*GROUP+1;return `<li class="${k[g]?'':'unmet'}"><span class="pic">${f.pic}</span><b>${k[g]?f.name:'Someone new'}</b><p>${k[g]?f.line:`Beat levels ${a} to ${a+GROUP-1} to meet them.`}</p></li>`}).join('');
    $('gm').textContent=`${k.filter(Boolean).length} of ${k.length} met`;
    $('gb').innerHTML=BADGES.map(b=>{const on=have.has(b.id);return `<li class="${on?'':'unmet'}">${b.pic}<p><b>${b.name}</b>${b.how}<span class="sr">${on?' Earned.':' Not earned yet.'}</span></p></li>`}).join('');
    $('gn').textContent=`${have.size} of ${BADGES.length} earned`;
    $('guide').showModal();$('guide').scrollTop=0;
  }
  document.querySelectorAll('.guide').forEach(b=>b.onclick=open);
  return {
    // Before the first draw. What the saves already show is given without a notice.
    start(...games){have=new Set([].concat(load('badges')??[]));levels=games[0].levels;met=known();games.forEach(l=>check(l,null,true))},
    saw:check,
    // When a won level's dialog opens. Its stars were saved with the move, so `met` is who had been met by the
    // last dialog, or at the start. Returns the friend just met, for the win dialog.
    won(l){check(l,null);const now=known(),g=now.findIndex((m,i)=>m&&!met[i]);met=now;
      return g<0?'':`<span class="pic">${FRIENDS[g].pic}</span><p>You met <b>${FRIENDS[g].name}!</b></p>`},
  };
};
})();
