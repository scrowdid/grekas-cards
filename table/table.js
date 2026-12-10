/* Greka's card table engine: the deck, the art, card placement, felt gestures and small UI helpers
   shared by every game in the lounge. Each game supplies only its rules and its layout. */
(function(){
const BASE=document.currentScript.src.replace(/[^/]*$/,'');
const SU=['♠︎','♥︎','♣︎','♦︎'];
const SN=['spades','hearts','clubs','diamonds'];
const RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const RW=['','ace','2','3','4','5','6','7','8','9','10','jack','queen','king'];
const red=k=>k.s%2===1;
const tilt=k=>k.t??((k.id*37)%9-4)/2;
const $=id=>document.getElementById(id);
const SL=['S','H','C','D'];
const PIP=['M0.271,0.998L-0.253,1.000L-0.271,0.999L-0.284,0.991L-0.286,0.973L-0.252,0.920L-0.226,0.866L-0.158,0.693L-0.111,0.550L-0.087,0.455L-0.079,0.402L-0.086,0.385L-0.104,0.390L-0.205,0.511L-0.247,0.553L-0.318,0.610L-0.360,0.638L-0.408,0.661L-0.509,0.678L-0.598,0.661L-0.658,0.640L-0.700,0.616L-0.744,0.580L-0.777,0.541L-0.810,0.491L-0.834,0.419L-0.844,0.360L-0.845,0.300L-0.838,0.217L-0.813,0.140L-0.741,-0.003L-0.688,-0.093L-0.479,-0.385L-0.084,-0.873L-0.018,-0.986L-0.003,-1.000L0.009,-0.999L0.015,-0.993L0.092,-0.867L0.468,-0.396L0.659,-0.134L0.705,-0.063L0.795,0.105L0.821,0.169L0.844,0.271L0.845,0.378L0.825,0.455L0.795,0.515L0.754,0.569L0.712,0.606L0.658,0.638L0.599,0.662L0.515,0.677L0.462,0.671L0.403,0.658L0.325,0.623L0.275,0.586L0.224,0.535L0.168,0.473L0.104,0.389L0.093,0.383L0.082,0.390L0.081,0.408L0.098,0.497L0.167,0.723L0.238,0.896L0.284,0.973L0.283,0.989L0.271,0.998Z','M-0.016,1.000L-0.029,0.998L-0.041,0.982L-0.086,0.869L-0.163,0.723L-0.297,0.524L-0.376,0.435L-0.425,0.362L-0.556,0.230L-0.611,0.157L-0.649,0.121L-0.715,0.044L-0.744,-0.000L-0.804,-0.071L-0.920,-0.244L-0.950,-0.317L-0.971,-0.397L-0.979,-0.512L-0.972,-0.602L-0.948,-0.672L-0.906,-0.756L-0.867,-0.809L-0.797,-0.880L-0.701,-0.942L-0.630,-0.968L-0.579,-0.980L-0.534,-0.999L-0.381,-1.000L-0.336,-0.980L-0.289,-0.973L-0.221,-0.945L-0.157,-0.895L-0.110,-0.852L-0.054,-0.781L-0.023,-0.711L-0.009,-0.701L0.003,-0.705L0.016,-0.719L0.054,-0.788L0.105,-0.864L0.215,-0.943L0.279,-0.973L0.343,-0.985L0.381,-1.000L0.535,-0.998L0.688,-0.944L0.746,-0.910L0.803,-0.864L0.878,-0.788L0.909,-0.736L0.929,-0.692L0.964,-0.589L0.979,-0.506L0.979,-0.448L0.971,-0.404L0.922,-0.263L0.842,-0.134L0.807,-0.090L0.778,-0.064L0.757,-0.026L0.714,0.028L0.677,0.064L0.618,0.144L0.509,0.253L0.302,0.499L0.174,0.678L0.122,0.768L0.085,0.857L0.065,0.889L0.048,0.940L0.003,0.988L-0.016,1.000Z','M0.247,0.996L0.228,1.000L-0.217,0.999L-0.236,0.997L-0.249,0.989L-0.250,0.977L-0.244,0.965L-0.205,0.922L-0.176,0.878L-0.130,0.779L-0.101,0.692L-0.073,0.544L-0.067,0.432L-0.075,0.410L-0.087,0.411L-0.094,0.417L-0.124,0.476L-0.190,0.556L-0.230,0.595L-0.329,0.669L-0.391,0.699L-0.477,0.724L-0.595,0.725L-0.700,0.698L-0.756,0.673L-0.793,0.650L-0.856,0.599L-0.911,0.538L-0.958,0.457L-0.981,0.401L-0.998,0.321L-0.999,0.210L-0.983,0.129L-0.960,0.073L-0.904,-0.022L-0.851,-0.075L-0.800,-0.112L-0.762,-0.135L-0.688,-0.166L-0.613,-0.187L-0.552,-0.195L-0.453,-0.188L-0.366,-0.168L-0.323,-0.151L-0.305,-0.156L-0.308,-0.174L-0.377,-0.261L-0.415,-0.327L-0.437,-0.372L-0.461,-0.440L-0.473,-0.508L-0.480,-0.589L-0.466,-0.675L-0.437,-0.743L-0.391,-0.818L-0.335,-0.878L-0.285,-0.919L-0.242,-0.947L-0.174,-0.977L-0.118,-0.992L-0.050,-1.000L0.067,-1.000L0.123,-0.992L0.185,-0.975L0.278,-0.926L0.348,-0.867L0.402,-0.800L0.434,-0.743L0.468,-0.651L0.477,-0.595L0.479,-0.539L0.471,-0.477L0.445,-0.397L0.421,-0.341L0.371,-0.255L0.304,-0.168L0.302,-0.152L0.321,-0.150L0.371,-0.168L0.457,-0.188L0.556,-0.195L0.618,-0.186L0.692,-0.165L0.754,-0.138L0.790,-0.118L0.848,-0.075L0.905,-0.019L0.944,0.042L0.965,0.087L0.991,0.172L0.999,0.278L0.991,0.358L0.965,0.439L0.922,0.519L0.858,0.593L0.779,0.658L0.705,0.695L0.624,0.719L0.581,0.726L0.482,0.726L0.439,0.717L0.371,0.693L0.302,0.652L0.228,0.596L0.184,0.550L0.129,0.476L0.098,0.426L0.086,0.417L0.074,0.422L0.069,0.445L0.077,0.593L0.106,0.717L0.135,0.797L0.187,0.896L0.208,0.927L0.252,0.977L0.252,0.989L0.247,0.996Z','M0.008,1.000L-0.013,0.995L-0.033,0.974L-0.083,0.854L-0.164,0.677L-0.197,0.625L-0.231,0.557L-0.305,0.443L-0.338,0.401L-0.372,0.349L-0.426,0.292L-0.451,0.253L-0.503,0.195L-0.679,0.021L-0.687,-0.000L-0.681,-0.016L-0.651,-0.052L-0.549,-0.151L-0.428,-0.276L-0.404,-0.318L-0.306,-0.443L-0.285,-0.479L-0.260,-0.510L-0.172,-0.661L-0.163,-0.693L-0.099,-0.818L-0.073,-0.880L-0.049,-0.922L-0.027,-0.979L-0.013,-0.995L0.002,-1.000L0.023,-0.991L0.047,-0.964L0.077,-0.885L0.186,-0.646L0.294,-0.474L0.350,-0.396L0.379,-0.365L0.398,-0.333L0.466,-0.255L0.482,-0.229L0.601,-0.105L0.630,-0.083L0.674,-0.037L0.685,-0.021L0.687,-0.005L0.685,0.016L0.674,0.036L0.529,0.170L0.462,0.255L0.397,0.328L0.379,0.359L0.335,0.411L0.261,0.526L0.235,0.573L0.225,0.599L0.199,0.630L0.178,0.682L0.155,0.713L0.135,0.760L0.107,0.807L0.081,0.875L0.059,0.917L0.048,0.953L0.024,0.989L0.008,1.000Z'];
// Pip field: the outer box stays fixed (X0..X1, Y0..Y1); pips grow inward from it.
// K evens out visual weight between suits; CY is each shape's centre of mass (upright, in pip half-heights),
// and each pip sits on that centre, so upright and flipped rows look evenly gapped.
const X0=79.6,X1=280.4,Y0=69,Y1=454,PR=31.3,K=[1.1,1,1,1.2],CY=[.094,-.246,.043,0],HW=[.845,.979,.999,.687],OPT=1;
const LAYOUT={2:[[1,0],[1,1]],3:[[1,0],[1,.5],[1,1]],4:[[0,0],[2,0],[0,1],[2,1]],5:[[0,0],[2,0],[1,.5],[0,1],[2,1]],
 6:[[0,0],[2,0],[0,.5],[2,.5],[0,1],[2,1]],7:[[0,0],[2,0],[1,.25],[0,.5],[2,.5],[0,1],[2,1]],
 8:[[0,0],[2,0],[1,.25],[0,.5],[2,.5],[1,.75],[0,1],[2,1]],
 9:[[0,0],[2,0],[0,1/3],[2,1/3],[1,.5],[0,2/3],[2,2/3],[0,1],[2,1]],
 10:[[0,0],[2,0],[1,1/6],[0,1/3],[2,1/3],[0,2/3],[2,2/3],[1,5/6],[0,1],[2,1]]};
const pip=(s,x,y,r,flip)=>`<path d="${PIP[s]}" transform="translate(${x} ${y})${flip?' rotate(180)':''} scale(${r})"/>`;
const GL={A:'M1.5,50L15,0M28.5,50L15,0M6.9,30H23.1',
 2:'M3.8,12.5C3.8,7,8.5,3.8,15,3.8S26.2,7,26.2,13C26.2,21,17,27,3.8,42.2H29.9',
 3:'M4.5,10C6,6,9.5,3.8,15,3.8C21,3.8,25.5,7,25.5,12.5S21,22,13.5,22C21.5,22,26.2,26,26.2,32S21,42.2,15,42.2C9,42.2,5,40,3.8,35.5',
 4:'M20.5,45.9V3.8L3.8,31H28',
 5:'M28.6,3.8H7.2L5.8,21.5C8,19.6,11,18.6,14.8,18.6C21.5,18.6,26.2,23.2,26.2,30.4S21.5,42.2,14.8,42.2C9.2,42.2,5.4,40,3.8,36',
 6:'M23.8,7.5C22,5,19,3.8,15.8,3.8C8.4,3.8,3.8,10,3.8,22V31M15,19.8A11.2,11.2,0,1,1,14.99,19.8Z',
 7:'M3.8,3.8H29.9C21,15,13.6,28,12,42.2L11.3,50',
 8:'M15,22.4A9.6,9.3,0,1,1,15.01,22.4ZM15,21.8A11.2,10.2,0,1,1,14.99,21.8Z',
 9:'M6.2,38.5C8,41,11,42.2,14.2,42.2C21.6,42.2,26.2,36,26.2,24V15M15,26.2A11.2,11.2,0,1,1,15.01,26.2Z',
 10:'M0.5,10.5L6.2,3.8V45.9M24.7,3.8C19.5,3.8,16.4,10.5,16.4,23S19.5,42.2,24.7,42.2S33,35.5,33,23S29.9,3.8,24.7,3.8Z',
 J:'M22,3.8V31.5C22,38.4,18.6,42.2,12.8,42.2C7.4,42.2,3.8,39,3.8,33',
 Q:'M15,3.8C8.2,3.8,3.8,11.5,3.8,23S8.2,42.2,15,42.2S26.2,34.5,26.2,23S21.8,3.8,15,3.8ZM16,33L28.5,45.5',
 K:'M4.6,0V46M33.6,-4L4.6,28M11.8,20.3L29.4,50'};
const GW={10:34};
const idx=k=>`<path class="gl" clip-path="url(#gclip)" d="${GL[RN[k.r]]}" transform="translate(${31-(GW[RN[k.r]]||30)/2*.95} 22) scale(.95 1.04)"/>${pip(k.s,31,95,15*K[k.s],0)}`;
const ARTB=BASE+'cards/';
// Card art: fetch each court/ace image once, hold it in memory as a blob, decode it, and paint it
// once off-screen, so a card never flips face-up before its picture is ready.
const ART={},KEEP=[];
const ARTN=[];for(let s=0;s<4;s++)for(let r=11;r<=13;r++)ARTN.push(RN[r]+SL[s]);ARTN.push('AS');
const art=n=>ART[n]||(ARTB+n+'.webp');
const artReady=Promise.all(ARTN.map(n=>fetch(ARTB+n+'.webp').then(r=>{if(!r.ok)throw 0;return r.blob()})
  .then(b=>{const u=URL.createObjectURL(b),im=new Image();im.src=u;KEEP.push(im);return im.decode().then(()=>{ART[n]=u})}).catch(()=>{})))
  .then(()=>{const w=document.createElement('div');w.setAttribute('aria-hidden','true');w.style.cssText='position:fixed;left:-9999px;top:0;width:40px;height:58px;opacity:.01;pointer-events:none';
    w.innerHTML=ARTN.map(n=>`<svg viewBox="0 0 360 523" width="40" height="58"><image href="${art(n)}" width="360" height="523"/></svg>`).join('');document.body.append(w);
    return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
const artGate=Promise.race([artReady,new Promise(r=>setTimeout(r,3000))]);
// A card that is travelling rides above everything it passes over, then settles into its stack order.
function stackZ(e,z,x,y){
  const moved=Math.abs((parseFloat(e.style.left)||0)-x)>1||Math.abs((parseFloat(e.style.top)||0)-y)>1;
  e._z=z;
  if(moved){e.style.zIndex=300+z;clearTimeout(e._zt);e._zt=setTimeout(()=>{e._zt=null;e.style.zIndex=e._z},480)}
  else if(!e._zt)e.style.zIndex=z;
}
const FACES={};
function face(k){
  const key=k.r+'-'+k.s;if(FACES[key])return FACES[key];
  let body='';
  if(k.r>10)body=`<image href="${art(RN[k.r]+SL[k.s])}" width="360" height="523"/><rect width="53.5" height="122" fill="#ebe4cb"/><rect x="306.5" y="401" width="53.5" height="122" fill="#ebe4cb"/>`;
  else if(k.r===1)body=k.s===0?`<image href="${art('AS')}" width="360" height="523"/>`:pip(k.s,180,261.5,48*K[k.s],0);
  else{const h=PR*K[k.s],w=h*HW[k.s],d=h*CY[k.s]*OPT,gT=Y0+h+d,gB=Y1-h-d,cx=[X0+w,180,X1-w];
    body=LAYOUT[k.r].map(([c,f])=>{const g=gT+f*(gB-gT),fl=f>.5;return pip(k.s,cx[c],fl?g+d:g-d,h,fl)}).join('')}
  const ix=idx(k);
  return FACES[key]=`<svg viewBox="0 0 360 523" role="img" aria-label="${RW[k.r]} of ${SN[k.s]}"><rect width="360" height="523" fill="#ebe4cb"/>${body}<g class="ix">${ix}</g><g class="ix" transform="rotate(180 180 261.5)">${ix}</g></svg>`;
}

// ---------- Card elements: one div per card, created on demand, moved by CSS transitions ----------
function Deck(LAY,spawn){
  const els=new Map();
  const d={
    get:id=>els.get(id),
    all:()=>els,
    el(k){
      let e=els.get(k.id);
      if(!e){const s=spawn();e=document.createElement('div');e.dataset.id=k.id;
        e.style.cssText=`left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px`;LAY.append(e);els.set(k.id,e);void e.offsetWidth}
      return e;
    },
    place(k,x,y,z,w,h,rot=0){
      const e=d.el(k);
      if(e._up!==k.up){e._up=k.up;e.className='card '+(k.up?(red(k)?'red':'blk'):'down');e.innerHTML=k.up?face(k):''}
      e.classList.remove('drag','fly');
      stackZ(e,z,x,y);
      Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',transform:`rotate(${rot}deg)`,transitionDelay:''});
      return e;
    },
    prune(keep){for(const [id,e] of els)if(!keep.has(id)){e.remove();els.delete(id)}},
    clear(){for(const e of els.values())e.remove();els.clear()}
  };
  return d;
}

// ---------- Felt gestures, shared by every table ----------
// double-tap / double-click the felt = hint; swipe across or down the felt, or scroll-wheel down = "hit me";
// two-finger tap (iPad) or right-click (mouse) = undo; tap a card = smart move; drag a card = place it.
function input(o){
  const {B,LAY,FIX,deck}=o;
  const TOUCH=new Map();let multi=null,felt=null,lastTap=null,lastPT='mouse',drag=null;
  const busy=()=>o.busy?o.busy():false;
  B.addEventListener('pointerdown',e=>{
    lastPT=e.pointerType;if(e.pointerType!=='touch')return;
    TOUCH.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(TOUCH.size===2){multi={t:performance.now(),moved:false};felt=null;if(drag){drag=null;o.render()}}
    else if(TOUCH.size>2&&multi)multi.moved=true;
  },true);
  LAY.addEventListener('pointerdown',e=>{
    if(e.button!==0||TOUCH.size>1||busy())return;
    const t=e.target.closest('.card');if(!t)return;
    const p=o.pick(+t.dataset.id);if(!p)return;
    drag={...p,x:e.clientX,y:e.clientY,on:false};
    try{B.setPointerCapture(e.pointerId)}catch(_){}
  });
  B.addEventListener('pointerdown',e=>{
    if(e.button!==0||TOUCH.size>1||e.target.closest('.card,.stock,#win'))return;
    felt={x:e.clientX,y:e.clientY,t:performance.now()};
  });
  B.addEventListener('pointermove',e=>{
    const p=TOUCH.get(e.pointerId);if(p&&multi&&Math.hypot(e.clientX-p.x,e.clientY-p.y)>14)multi.moved=true;
    if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.on){if(Math.hypot(dx,dy)<8)return;drag.on=true;
      drag.base=drag.ids.map((id,k)=>{const q=deck.get(id);clearTimeout(q._zt);q._zt=null;q.classList.add('drag');q.style.zIndex=400+k;return [parseFloat(q.style.left),parseFloat(q.style.top)]})}
    drag.dx=dx;drag.dy=dy;
    drag.ids.forEach((id,k)=>{const q=deck.get(id);q.style.left=drag.base[k][0]+dx+'px';q.style.top=drag.base[k][1]+dy+'px'});
  });
  B.addEventListener('pointerup',e=>{
    if(TOUCH.has(e.pointerId)){TOUCH.delete(e.pointerId);
      if(multi){if(!TOUCH.size){if(!multi.moved&&performance.now()-multi.t<450)o.undo();multi=null}return}}
    if(drag){const d=drag;drag=null;
      if(!d.on){o.tap(d.data);return}
      const lead=deck.get(d.ids[0]);
      const cx=d.base[0][0]+d.dx+lead.offsetWidth/2,cy=d.base[0][1]+d.dy+lead.offsetHeight/2;
      if(!o.drop(d.data,cx,cy))o.render();
      return;
    }
    if(!felt)return;const f=felt;felt=null;
    const dx=e.clientX-f.x,dy=e.clientY-f.y,dt=performance.now()-f.t;
    if(dt<1000&&((Math.abs(dx)>=90&&Math.abs(dy)<Math.abs(dx)*.7)||(dy>=90&&Math.abs(dx)<dy*.7))){lastTap=null;if(!busy())o.deal();return}
    if(Math.hypot(dx,dy)>12)return;
    const now=performance.now();
    if(lastTap&&now-lastTap.t<400&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<40){lastTap=null;o.hint()}
    else lastTap={t:now,x:e.clientX,y:e.clientY};
  });
  B.addEventListener('pointercancel',e=>{TOUCH.delete(e.pointerId);if(!TOUCH.size)multi=null;felt=null;if(drag){drag=null;o.render()}});
  // One wheel notch = one "hit me"; the cooldown keeps a long spin or trackpad momentum from firing twice.
  let wheelAcc=0,wheelIdle=0,wheelLock=0;
  addEventListener('wheel',e=>{
    e.preventDefault();const now=performance.now();
    if(now<wheelLock){wheelAcc=0;return}
    if(now-wheelIdle>250)wheelAcc=0;wheelIdle=now;
    if(e.deltaY<=0){wheelAcc=0;return}
    wheelAcc+=e.deltaMode===1?e.deltaY*40:e.deltaY;
    if(wheelAcc>=40&&!$('win').classList.contains('on')&&!busy()){wheelAcc=0;wheelLock=now+(o.wheelCooldown||900);o.deal()}
  },{passive:false});
  B.addEventListener('contextmenu',e=>{e.preventDefault();if(lastPT==='mouse')o.undo()});
  FIX.addEventListener('click',e=>{if(e.target.closest('.stock')&&!busy())o.deal()});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){o.escape&&o.escape();return}
    if(e.target.closest&&e.target.closest('input'))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();o.undo()}
    else if(e.key==='h'||e.key==='H')o.hint();
    else if(e.key==='d'||e.key==='D'||e.key===' '){e.preventDefault();if(!busy())o.deal()}
  });
}

// ---------- Small UI helpers ----------
let msgT;
function say(t){$('msg').textContent=t;clearTimeout(msgT);msgT=setTimeout(()=>{$('msg').textContent=''},4000)}
function flash(list){list.forEach(e=>{if(e){e.classList.remove('hint');void e.offsetWidth;e.classList.add('hint');setTimeout(()=>e.classList.remove('hint'),2300)}})}
function stamp(ver,dealWord){
  $('ver').textContent=ver+'  ·  '+(matchMedia('(pointer:coarse)').matches
    ?`Double-tap the felt for a hint · swipe across or down to ${dealWord} · two-finger tap to undo`
    :`Double-click the felt for a hint · scroll down or drag across it to ${dealWord} · right-click to undo`);
}
// "New" asks once mid-game: a second click within 3 seconds starts over.
function newButton(btn,midGame,go){
  let sure=0;
  btn.onclick=()=>{
    if(midGame()&&Date.now()-sure>3000){sure=Date.now();btn.textContent='Sure?';say('Click New again to start over.');setTimeout(()=>{btn.textContent='New'},3000);return}
    sure=0;btn.textContent='New';go();
  };
}
// A footer pop-up menu of radio choices (suits, draw count...).
function picker(btn,menuEl,label,onPick){
  const open=v=>{menuEl.hidden=!v;btn.setAttribute('aria-expanded',String(v));if(v)menuEl.querySelector('[aria-checked=true]')?.focus()};
  const set=n=>{btn.innerHTML=`${label(n)} &#9662;`;menuEl.querySelectorAll('button[data-n]').forEach(b=>b.setAttribute('aria-checked',String(+b.dataset.n===n)))};
  btn.onclick=e=>{e.stopPropagation();open(menuEl.hidden)};
  menuEl.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(!b)return;const n=+b.dataset.n;set(n);open(false);onPick(n)});
  document.addEventListener('click',e=>{if(!e.target.closest('.pop'))open(false)});
  return {set,close:()=>open(false)};
}
function save(key,S){try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}}
function load(key,ok){try{const d=JSON.parse(localStorage.getItem(key));if(d&&ok(d))return d}catch(e){}return null}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const jitter=()=>+(Math.random()*4-2).toFixed(2);

window.Table={SU,SN,RN,RW,SL,red,tilt,face,art,artGate,stackZ,Deck,input,say,flash,stamp,newButton,picker,save,load,shuffle,jitter,$};
})();
