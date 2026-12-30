/* 模式図（動く図）の部品と、単元1の図。地図と同じように、印・赤シート・クイズがつけられる。x.a（steps の a）で動きを切りかえる */
const FIGM=new Set(["drift","india"]);
const ZU=(k,h,s)=>{BASES[k]=s;VBT[k]=[900,h];FIGM.add(k)};
/* プレート：線にそって、岩の板がコンベヤーのように動く（w＝厚さ、c＝色、rev＝線と反対向き） */
const SLAB=(d,w=62,c="#8b86a0",t=3)=>`<path d="${d}" fill="none" stroke="#4b4660" stroke-width="${w+5}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/><path class="cv" style="animation-duration:${t}s" d="${d}" fill="none" stroke="#4b4660" stroke-opacity=".5" stroke-width="${w}" stroke-dasharray="5 85"/><path class="cv" style="animation-duration:${t}s" d="${d}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="${w}" stroke-dasharray="30 60"/>`;
const GRAD=`<defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6b27a"/><stop offset="1" stop-color="#e2683c"/></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fd3f2"/><stop offset="1" stop-color="#3f93cc"/></linearGradient><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e2f4fd"/><stop offset="1" stop-color="#fbfdff"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9bd8c"/><stop offset="1" stop-color="#b78f5f"/></linearGradient><radialGradient id="gh"><stop stop-color="#ffe27a"/><stop offset="1" stop-color="#ef5a24"/></radialGradient></defs>`;
/* マグマのつぶが、道にそって上がる（SMIL） */
const RISE=(d,n=5,t=4,r=9)=>Array.from({length:n},(_,i)=>`<circle r="${r+i%3*2}" fill="url(#gh)" stroke="#c43a12" stroke-width="1.5"><animateMotion dur="${t}s" begin="-${(i*t/n).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join("");
const STAR=(x,y,d=0)=>`<g class="qk" style="animation-delay:${d}s"><path transform="translate(${x} ${y})" d="M0 -20L5 -7L19 -9L9 2L16 15L2 10L-8 19L-8 6L-20 0L-8 -5Z" fill="#ffe04a" stroke="#c4202f" stroke-width="3"/></g>`;
const TREE=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-3 0V-7H3V0ZM-11 -6L0 -28L11 -6Z" fill="#4f9a4a" stroke="#2f6a35" stroke-width="1.5"/>`;

/* ---- 地球の中 ---- */
{const cx=450,cy=300,P=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(" "),
 arc=(a,b,r,c,w)=>`<path d="M${P(a,r)}A${r} ${r} 0 0 0 ${P(b,r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 let g=GRAD+`<rect width="900" height="600" fill="#1d2440"/>`+Array.from({length:60},(_,i)=>`<circle cx="${i*197%900}" cy="${i*131%600}" r="${1+i%3*.7}" fill="#fff" opacity="${.3+i%4*.15}"/>`).join("");
 g+=`<circle cx="450" cy="300" r="268" fill="#e9804f"/><circle cx="450" cy="300" r="210" fill="#ec9159"/><circle cx="450" cy="300" r="146" fill="#ffc24d" stroke="#e58a1f" stroke-width="3"/><circle cx="450" cy="300" r="66" fill="#fff0a8"/>`;
 [[10,58,0],[62,118,1],[122,168,0],[172,238,1],[242,300,0],[304,366,1]].forEach(([a,b,l])=>{g+=arc(a+1.5,b-1.5,268,"#4b4660",28)+arc(a+2.2,b-2.2,268,l?"#8cbf63":"#4aa0d8",20)});
 /* 対流 */
 for(let i=0;i<8;i++){const a=i*45+4,b=a+37,[p,q]=i%2?[a,b]:[b,a],o=P((a+b)/2,300),n=P((a+b)/2,132);g+=`<path class="fl" d="M${P(p,172)}Q${P(p,205)} ${P(p,228)}Q${P((p*3+q)/4,252)} ${P((p+q)/2,244)}Q${P((p+q*3)/4,252)} ${P(q,228)}Q${P(q,205)} ${P(q,172)}Q${P((p+q*3)/4,156)} ${P((p+q)/2,164)}Q${P((p*3+q)/4,156)} ${P(p,172)}" fill="none" stroke="#fff3d6" stroke-width="6" stroke-linecap="round" opacity=".9"/>`}
 ZU("earth",600,g)}
/* ---- 広がる境界 ---- */
ZU("open",560,GRAD+`<rect width="900" height="560" fill="url(#gm)"/><rect width="900" height="90" fill="url(#gk)"/><rect y="88" width="900" height="210" fill="url(#gs)"/><path d="M340 560Q425 420 438 250H462Q475 420 560 560Z" fill="url(#gh)" opacity=".9"/>${RISE("M450 560Q452 400 450 230",6,4,10)}
 ${SLAB("M446 262Q400 268 330 298T160 312H-120")}${SLAB("M454 262Q500 268 570 298T740 312H1020")}
 <path d="M352 262Q420 226 436 176L443 190H457L464 176Q480 226 548 262Q500 258 462 244V270H438V244Q400 258 352 262Z" fill="#a49fb8" stroke="#4b4660" stroke-width="3" stroke-linejoin="round"/><path d="M443 190H457L462 270H438Z" fill="#ef5a24"/>
 ${[0,1,2].map(i=>`<circle class="steam" style="animation-delay:${i*.5}s" cx="${444+i*6}" cy="176" r="7" fill="#fff" opacity=".8"/>`).join("")}<path d="M0 88Q40 80 80 88T160 88T240 88T320 88T400 88T480 88T560 88T640 88T720 88T800 88T880 88T960 88" fill="none" stroke="#fff" stroke-width="5"/>`);
/* ---- 沈み込み帯（左＝大陸側、右＝太平洋側） ---- */
const SUBZ=(extra="",land="")=>GRAD+`<rect width="900" height="560" fill="url(#gm)"/><rect width="900" height="172" fill="url(#gk)"/><path d="M0 170H900V300H0Z" fill="url(#gs)"/>
 <path d="M322 450Q300 300 300 90" fill="none" stroke="#ef5a24" stroke-width="16" opacity=".55"/>${SLAB("M1040 292H650Q560 294 500 330L200 606",64)}
 ${land||`<path class="ld" d="M-5 232Q90 236 130 204Q160 172 196 162L222 126L250 158L264 148L292 74H308L342 146Q400 142 470 164Q540 206 596 262Q530 272 479 307L410 370H-5Z" fill="url(#gl)" stroke="#6b4a2a" stroke-width="3" stroke-linejoin="round"/><path class="ld" d="M170 174L196 162L222 126L250 158L264 148L292 74H308L342 146Q400 142 470 164L480 172Q400 160 340 168Q250 176 170 174Z" fill="#8cc06a" stroke="#4d7a3a" stroke-width="2"/>`}
 <path d="M286 92L292 74H308L315 92L306 86L300 98L294 86Z" fill="#ef5a24" stroke="#8a2c10" stroke-width="2"/>${RISE("M326 446Q302 300 300 80",6,4.5,8)}
 ${[0,1,2,3].map(i=>`<g transform="translate(${298+i%2*6} 66)"><circle class="ash" style="--x:${-20-i*16}px;--y:${-40-i*9}px;animation-delay:${i*.45}s" r="${10+i*2}" fill="#8f8f99"/></g>`).join("")}${TREE(400,152)}${TREE(424,154,.8)}${TREE(372,152,.8)}
 <path d="M478 172Q520 164 560 172T640 172T720 172T800 172T880 172T960 172" fill="none" stroke="#fff" stroke-width="5"/>${extra}`;
ZU("sub",560,SUBZ(`<g class="qs">${STAR(545,300,0)}${STAR(478,352,.25)}${STAR(412,410,.5)}${STAR(345,472,.75)}${STAR(285,528,1)}</g>`));
/* 陸のプレートの先が引きずりこまれ、はね返る（海溝型地震） */
ZU("bane",560,SUBZ(`<g class="bn-w"><path d="M490 172Q530 96 580 104Q604 110 596 126Q570 122 572 146Q590 172 640 172Z" fill="#5fb4e4" stroke="#fff" stroke-width="5"/></g>${`<g class="bn-q">${STAR(520,296,0)}</g>`}`,
 `<g class="bn"><path d="M-5 232Q90 236 130 204Q160 172 196 162L222 126L250 158L264 148L292 74H308L342 146Q400 142 470 164Q540 206 596 262Q530 272 479 307L410 370H-5Z" fill="url(#gl)" stroke="#6b4a2a" stroke-width="3" stroke-linejoin="round"><animate attributeName="d" dur="6s" repeatCount="indefinite" keyTimes="0;.66;.7;.76;1" values="${[[164,206,262],[176,236,292],[150,176,232],[164,206,262],[164,206,262]].map(([a,b,c])=>`M-5 232Q90 236 130 204Q160 172 196 162L222 126L250 158L264 148L292 74H308L342 146Q400 142 470 ${a}Q540 ${b} 596 ${c}Q530 ${c+8} 479 307L410 370H-5Z`).join(";")}"/></path></g>`));
/* ---- 衝突帯 ---- */
ZU("hit",560,GRAD+`<rect width="900" height="560" fill="url(#gm)"/><rect width="900" height="300" fill="url(#gk)"/>
 <path d="M200 418Q300 500 450 506T700 418Z" fill="#b89068" stroke="#5d4025" stroke-width="3"/>${SLAB("M-120 344H450",150,"#d2b07c",5)}${SLAB("M1020 344H450",150,"#c39a72",5)}
 <path d="M0 268H300L900 268V286H0Z" fill="#8cc06a" stroke="#4d7a3a" stroke-width="2"/>
 <g class="mtn"><path d="M210 420L250 268Q290 250 312 214L330 226L372 130L392 152L440 44L470 92L486 78L540 176L556 160L600 240Q640 262 690 268L660 420Z" fill="#b89068" stroke="#5d4025" stroke-width="3" stroke-linejoin="round"/>
 ${[0,34,68,102].map((d,i)=>`<path d="M232 ${352+d*.55}Q290 ${330+d*.6} 330 ${276+d*.8}T410 ${240+d}T470 ${190+d*1.2}T540 ${266+d*.9}T610 ${300+d*.75}T672 ${348+d*.5}" fill="none" stroke="${i%2?"#8d6540":"#ecd9ae"}" stroke-width="${i%2?6:10}"/>`).join("")}
 <path d="M440 44L470 92L486 78L512 126L494 116L482 134L464 110L446 132L430 112L412 118Z M372 130L392 152L402 164L388 160L374 172L360 160Z" fill="#fff" stroke="#9db4c6" stroke-width="2" stroke-linejoin="round"/></g>
 <g class="kaseki" transform="translate(432 182)"><circle r="26" fill="#f7ecd2" stroke="#5d4025" stroke-width="3"/><path d="M2 2a5 5 0 1 1 5 -5a11 11 0 1 1 -11 -9a16 16 0 1 1 -12 14" fill="none" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/></g>`);
/* ---- ずれる境界（上から見た図。左＝太平洋側が北へ） ---- */
{const half=(l,cls,c1)=>`<g class="${cls}"><path d="${l?"M-20 -120H452L444 40L456 150L446 280L455 420L448 700H-20Z":"M920 -120H452L444 40L456 150L446 280L455 420L448 700H920Z"}" fill="${c1}" stroke="#4d7a3a" stroke-width="2"/>`+(l?`<path d="M-20 -120H150Q190 60 130 200T170 460T140 700H-20Z" fill="#7cc4ea" stroke="#4a93bf" stroke-width="3"/>`:"")
  +`<path d="M${l?150:450} 350H${l?450:920}" stroke="#6b6b78" stroke-width="34"/><path d="M${l?150:450} 350H${l?450:920}" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>`
  +`<path d="${l?"M452 170Q360 190 300 160T140 190":"M452 170Q560 150 640 180T920 140"}" fill="none" stroke="#3f93cc" stroke-width="22"/>`
  +(l?[[250,60],[310,250],[240,300],[360,470],[270,520],[390,90]]:[[540,60],[620,260],[760,300],[560,480],[700,500],[820,60],[840,430]]).map(([x,y])=>TREE(x,y,1.5)).join("")+(l?"":`<g transform="translate(560 334)">${[0,60,130].map(x=>`<path d="M${x} -20h36v-24l-18 -16l-18 16Z" fill="#fff4dc" stroke="#6b4a2a" stroke-width="2.5"/>`).join("")}</g>`)+`</g>`;
 ZU("slide",560,half(1,"slL","#b9dc93")+half(0,"slR","#d5dfa0")+`<path d="M452 -20L444 40L456 150L446 280L455 420L448 580" fill="none" stroke="#c4202f" stroke-width="8" stroke-linejoin="round"/>`)}
/* ---- ホットスポット（左＝北西） ---- */
{const I=(i)=>`<g class="isl" style="animation-delay:-${(1.5+i*4)}s"><path class="islb" d="M-92 0Q-46 -70 -22 -196L-8 -212H8L22 -196Q46 -70 92 0Z" fill="#a98a6a" stroke="#5d4025" stroke-width="3" stroke-linejoin="round" style="animation-delay:-${(1.5+i*4)}s"/></g>`;
 ZU("hot",560,GRAD+`<rect width="900" height="560" fill="url(#gm)"/><rect width="900" height="172" fill="url(#gk)"/><path d="M590 560Q628 470 630 318H658Q660 470 698 560Z" fill="url(#gh)"/>${RISE("M644 560Q646 440 644 310",6,3.4,11)}
 <g transform="translate(644 316)">${[0,1,2,3].map(I).join("")}</g><path d="M0 170H900V312H0Z" fill="#4aa3d8" fill-opacity=".62"/>${SLAB("M1020 340H-120",58,"#8b86a0",3)}<path d="M634 372H654V310H634Z" fill="#ef5a24"/>
 <path d="M0 171Q40 163 80 171T160 171T240 171T320 171T400 171T480 171T560 171T640 171T720 171T800 171T880 171T960 171" fill="none" stroke="#fff" stroke-width="5"/>`)}
