// The themes the settings offer, and the art CSS can't draw. Their looks are in themes.css.
const THEMES=[
  {"id": "candy", "name": "Candy buttons", "over": "All gone!", "ground": "#b9ecd9"},
  {"id": "knit", "name": "Cardigan", "over": "All buttoned up", "ground": "#2a4270"},
  {"id": "push", "name": "Push buttons", "over": "Out of buttons", "ground": "#ff8a35"},
  {"id": "wood", "name": "Button mushrooms", "over": "The forest is full", "ground": "#16443f"},
  {"id": "pins", "name": "Pin badges", "over": "Jacket's full!", "ground": "#ffd21f"},
];
const ART=(()=>{
const all=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const url=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
// Knit stitches: the wool texture, the patterned band and the knitted title.
const V=(x,y,c)=>`<path fill="${c}" d="M${x+.3} ${y-.25}l4.5 3.4v5.6l-4.5-3.4zM${x+9.7} ${y-.25}l-4.5 3.4v5.6l4.5-3.4z"/>`;
const svg=(w,h,s,more='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${more}>${s}</svg>`;
const chart=(rows,ink)=>rows.map((r,y)=>[...r].map((k,x)=>ink[k]?V(x*10,y*7,ink[k]):'').join('')).join('');
const root=document.documentElement.style;
root.setProperty('--v',url(svg(10,7,`<path fill="#fff" fill-opacity=".1" d="M.3-.2l4.5 3.4v4.4L.3 4.2zM9.7-.2L5.2 3.2v4.4l4.5-3.4z"/><path stroke="#000" stroke-opacity=".13" stroke-width=".9" fill="none" d="M0-.6L5 3.1 10-.6M0 6.4l5 3.7 5-3.7"/>`)));
root.setProperty('--isle',url(svg(120,56,'<path fill="#a81e3d" d="M0 0h120v56H0z"/>'+chart(['oooooooooooo','............','.o...o.o...o','o.o.o.o.o.o.','.o.o...o.o..','..o.....o...','............','oooooooooooo'],{o:'#fbeed3'}))));
const FONT={B:['#####.','##..##','##..##','#####.','##..##','##..##','#####.'],U:['##..##','##..##','##..##','##..##','##..##','##..##','.####.'],T:['######','######','..##..','..##..','..##..','..##..','..##..'],O:['.####.','##..##','##..##','##..##','##..##','##..##','.####.'],N:['##...##','###..##','####.##','##.####','##..###','##...##','##...##'],P:['#####.','##..##','##..##','#####.','##....','##....','##....'],' ':all(7,()=>'.')};
const knitTitle=()=>{const rows=all(7,y=>[...'BUTTON UP'].map(c=>FONT[c][y]).join('.'));return svg(rows[0].length*10,52,chart(rows,{'#':'#fbeed3'}),'role="img" aria-label="Button Up"')};
const FOREST=(()=>{
  const tree=(x,b,w,h,c)=>`<path fill="${c}" d="M${x} ${b-h}`+[[.3,.36,.14],[.42,.66,.2],[.52,1,.52]].map(([o,y,n])=>`Q${x+w*o*.45} ${b-h*(1-y)-h*.08} ${x+w*o} ${b-h*(1-y)}L${x+w*n} ${b-h*(1-y)}`).join('')+`H${x-w*.52}`+[[.52,1,.2],[.42,.66,.14],[.3,.36,0]].map(([o,y,n],i)=>`L${x-w*o} ${b-h*(1-y)}Q${x-w*o*.45} ${b-h*(1-y)-h*.08} ${x-w*n} ${b-h*[.34,.64,1][i]}`).join('')+'z"/>';
  const row=(n,b,w,h,c,o)=>all(n,i=>tree(o+i*1600/n,b+(i*37%23),w,h*(.8+(i*53%40)/100),c)).join('');
  return svg(1600,900,`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#1b5a63"/><stop offset="1" stop-color="#5fa58a"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h1600v420H0z"/><circle cx="765" cy="42" r="27" fill="#fff3cf"/>${row(19,250,110,210,'#3f8577',20)}${row(13,330,170,270,'#266257',70)}${row(8,450,270,330,'#16443f',-10)}<path fill="#16443f" d="M0 322h1600v578H0z"/>`);
})();
return {wood:{decor:FOREST},knit:{title:knitTitle()}};
})();
