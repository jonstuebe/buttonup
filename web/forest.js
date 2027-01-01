// The art CSS can't draw: the forest behind everything, Challenge's trail, and the snail who walks it.
const {FOREST,SNAIL,trail}=(()=>{
const all=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
const tree=(x,b,w,h,c)=>`<path fill="${c}" d="M${x} ${b-h}`+[[.3,.36,.14],[.42,.66,.2],[.52,1,.52]].map(([o,y,n])=>`Q${x+w*o*.45} ${b-h*(1-y)-h*.08} ${x+w*o} ${b-h*(1-y)}L${x+w*n} ${b-h*(1-y)}`).join('')+`H${x-w*.52}`+[[.52,1,.2],[.42,.66,.14],[.3,.36,0]].map(([o,y,n],i)=>`L${x-w*o} ${b-h*(1-y)}Q${x-w*o*.45} ${b-h*(1-y)-h*.08} ${x-w*n} ${b-h*[.34,.64,1][i]}`).join('')+'z"/>';
const row=(n,b,w,h,c,o)=>all(n,i=>tree(o+i*1600/n,b+(i*37%23),w,h*(.8+(i*53%40)/100),c)).join('');
const FOREST=svg(1600,900,`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#1b5a63"/><stop offset="1" stop-color="#5fa58a"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h1600v420H0z"/><circle cx="765" cy="42" r="27" fill="#fff3cf"/>${row(19,250,110,210,'#3f8577',20)}${row(13,330,170,270,'#266257',70)}${row(8,450,270,330,'#16443f',-10)}<path fill="#16443f" d="M0 322h1600v578H0z"/>`);
// Its shell is a button.
const SNAIL=svg(100,74,'<path fill="#e2bd7d" d="M4 70q-4-9 10-10l40-2q12-2 13-16l1-12q1-13 13-13t14 14q0 9-7 13l-4 14q-4 12-18 12z"/><path stroke="#e2bd7d" stroke-width="4.500" stroke-linecap="round" d="M77 20l-3-13M88 20l5-12"/><circle cx="74" cy="6" r="4.500" fill="#fff"/><circle cx="93" cy="7" r="4.500" fill="#fff"/><circle cx="75" cy="6" r="2.300" fill="#3a1a20"/><circle cx="94" cy="7" r="2.300" fill="#3a1a20"/><path d="M84 35q4 3 7-1" fill="none" stroke="#3a1a20" stroke-width="2.200" stroke-linecap="round"/><circle cx="37" cy="37" r="28" fill="#b5293c"/><circle cx="37" cy="34" r="28" fill="#f0514f"/><circle cx="37" cy="34" r="18" fill="none" stroke="#b5293c" stroke-width="3"/><g fill="#5a1230"><circle cx="31" cy="28" r="3.400"/><circle cx="43" cy="28" r="3.400"/><circle cx="31" cy="40" r="3.400"/><circle cx="43" cy="40" r="3.400"/></g>');
// A winding trail past `n` clearings, from the bottom up: the drawing, and each clearing's place on it in the
// drawing's units. `steps[i]` is the path from clearing i to the next.
const trail=n=>{
  const gap=128,H=n*gap+210,at=all(n,i=>[200+Math.sin(i*1.25+.4)*104,H-120-i*gap]);
  const curve=(a,b)=>`M${a}C${a[0]} ${a[1]-gap/2} ${b[0]} ${b[1]+gap/2} ${b}`, steps=at.slice(1).map((b,i)=>curve(at[i],b));
  const all_=[curve([200,H+30],at[0]),...steps].join(''), side=y=>{const i=Math.min(n-1,Math.max(0,(H-120-y)/gap)),a=at[Math.floor(i)],b=at[Math.ceil(i)];return a[0]+(b[0]-a[0])*(1-Math.cos((i%1)*Math.PI))/2};
  const trees=all(Math.ceil((H-110)/46),r=>all(20,k=>{const c=k-7,y=245+r*46,x=c*72-16+(r*k*31+r*17)%38;return Math.abs(x-side(y-20))>78&&Math.abs(x-side(y-70))>58?tree(x,y,64,84+(r*53+k*29)%34,['#1f5a4b','#266257','#1b4f46'][(r+k)%3]):''}).join('')).join('');
  const tufts=all(n*9,i=>{const x=(i*97)%400,y=150+(i*211)%(H-160);return Math.abs(x-side(y))>34?`<path d="M${x} ${y}q-2-9-7-11M${x} ${y}v-13M${x} ${y}q2-9 7-11"/>`:''}).join('');
  return {at,steps,H,art:svg(400,H,`<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#1b5a63"/><stop offset=".16" stop-color="#2f6f52"/><stop offset="1" stop-color="#4b8f4a"/></linearGradient></defs><path fill="url(#dusk)" d="M-900 0h2200v${H}H-900z"/><circle cx="318" cy="104" r="20" fill="#fff3cf"/><g fill="none" stroke="#6db05a" stroke-width="3" stroke-linecap="round">${tufts}</g><g fill="none" stroke-linecap="round"><path stroke="#5b3d2b" stroke-width="36" d="${all_}" transform="translate(0 4)"/><path stroke="#b98a5a" stroke-width="32" d="${all_}"/><path stroke="#d9b07c" stroke-width="5" stroke-dasharray="1 19" d="${all_}"/></g>${trees}${at.map(([x,y])=>`<ellipse cx="${x}" cy="${y+12}" rx="50" ry="40" fill="#5b3d2b"/><ellipse cx="${x}" cy="${y+8}" rx="50" ry="40" fill="#6db05a"/>`).join('')}`)};
};
return {FOREST,SNAIL,trail};
})();
