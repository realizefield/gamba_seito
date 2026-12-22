/* 物理GAMBA：めたんの声に合わせて図が自動で動く「動くポップ解説」  VOICEVOX:四国めたん
   les-<単元>.js … 各パターンの字幕と図の動き（VXP.add）  /  <単元>/t.js … 音声の長さ・合図の時刻（tools/build.js が作る）
   図は「何番目の字幕の、何秒目か」だけで決まるので、前後に動かしてもずれない。くわしくは README.md。 */
(function(){
var W=480,H=300,GAP=.6,LIB=(typeof document!=='undefined'&&document.currentScript?document.currentScript.src:'').replace(/[^\/]*$/,'');
var L={},V=window.VXP={L:L,W:W,H:H,TM:{},add:function(code,d){(L[code]=L[code]||[]).push(d);}};
var C=V.C={P:'#D6006F',B:'#1F6FB2',O:'#E07B00',G:'#2A9D4B',K:'#223',R:'#E8505B',N:'#3A6EA5',S:'#8a94a3',Y:'#F2B705',V:'#7048C8',W:'#fff',L:'#dfe5ec',BX:'#FFE9C7',BX2:'#D8ECFF',WT:'#CFEBFA'};
var F="'BIZ UDPGothic','BIZ UDGothic','Hiragino Sans','Noto Sans JP',Meiryo,sans-serif",PI=Math.PI;
var clamp=function(x,a,b){return Math.max(a===undefined?0:a,Math.min(b===undefined?1:b,x));};
var ease=function(x){x=clamp(x);return x*x*(3-2*x);},back=function(x){x=clamp(x);var c=1.7;return x===0?0:1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};

/* ---------- 図をかく道具 g ---------- */
function mk(c,tm){
  var g={c:c,C:C,W:W,H:H,PI:PI,clamp:clamp,ease:ease,s:0,t:0,T:0,rad:function(d){return d*PI/180;},lerp:function(a,b,k){return a+(b-a)*k;}};
  // k(s,n)：s番目の字幕のn番目の合図（|）から d 秒で 0→1。 since：その合図からの秒数
  g.since=function(s,n){return Math.max(0,g.T-(tm.st[s]+(n?tm.q[s][n-1]||0:0)));};
  g.k=function(s,n,d){return ease(g.since(s,n)/(d||.55));};
  g.until=function(s,n){return Math.max(0,tm.st[s]+(n?tm.q[s][n-1]||0:0)-g.T);};   // その合図までの残り秒数
  g.on=function(a,b){return g.s>=a&&(b===undefined||g.s<=b);};
  g.fade=function(s,n,e,m){return g.k(s,n)*(1-g.k(e,m||0,.3));};   // 出て、e番目の字幕で消える
  g.loop=function(t,d,h){return Math.min(1,(t%(d+(h||0)))/d);};
  function A(a,fn){if(a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);fn();c.restore();}
  g.alpha=A;
  g.at=function(x,y,r,fn){c.save();c.translate(x,y);if(r)c.rotate(r);fn();c.restore();};
  g.line=function(x1,y1,x2,y2,o){o=o||{};var k=o.k===undefined?1:o.k;if(k<=0)return;c.save();c.strokeStyle=o.c||C.K;c.lineWidth=o.w||2;c.lineCap=o.dash?'butt':'round';if(o.dash)c.setLineDash(Array.isArray(o.dash)?o.dash:[5,4]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x1+(x2-x1)*k,y1+(y2-y1)*k);c.stroke();c.restore();};
  g.poly=function(p,o){o=o||{};c.save();c.beginPath();p.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);});if(o.close!==false)c.closePath();if(o.f){c.fillStyle=o.f;c.fill();}if(o.c!==0){c.strokeStyle=o.c||C.K;c.lineWidth=o.w||2;c.lineJoin='round';if(o.dash)c.setLineDash(Array.isArray(o.dash)?o.dash:[5,4]);c.stroke();}c.restore();};
  g.path=function(p,o){o=o||{};var k=o.k===undefined?1:o.k;if(k<=0||p.length<2)return;var n=(p.length-1)*k,m=Math.floor(n),q=p.slice(0,m+1);if(m<p.length-1){var a=p[m],b=p[m+1],f=n-m;q.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);}g.poly(q,{close:false,c:o.c,w:o.w,dash:o.dash});return q[q.length-1];};
  g.fn=function(f,a,b,o){var p=[],n=(o&&o.n)||90;for(var i=0;i<=n;i++){var x=a+(b-a)*i/n;p.push([x,f(x)]);}return g.path(p,o);};
  g.circ=function(x,y,r,o){o=o||{};if(r<=0)return;c.save();c.beginPath();c.arc(x,y,r,o.a||0,o.b===undefined?2*PI:o.b,!!o.ccw);if(o.f){c.fillStyle=o.f;c.fill();}if(o.c!==0){c.strokeStyle=o.c||C.K;c.lineWidth=o.w||2;if(o.dash)c.setLineDash(Array.isArray(o.dash)?o.dash:[5,4]);c.stroke();}c.restore();};
  /* 文字：{a/b}＝分数　_x _{xy}＝下付き　^x ^{xy}＝上付き　√(…)＝根号 */
  function parse(s){var out=[],i=0,b='';function fl(){if(b){out.push({t:b});b='';}}
    function grp(o,e){var d=0,j=i;for(;j<s.length;j++){if(s[j]===o)d++;if(s[j]===e&&--d===0)break;}var r=s.slice(i+1,j);i=j+1;return r;}
    while(i<s.length){var ch=s[i];
      if(ch==='{'){fl();var r=grp('{','}'),d=0,m=-1;for(var j=0;j<r.length;j++){if(r[j]==='{'||r[j]==='(')d++;if(r[j]==='}'||r[j]===')')d--;if(r[j]==='/'&&!d){m=j;break;}}if(m<0)out.push({g:parse(r)});else out.push({n:parse(r.slice(0,m)),d:parse(r.slice(m+1))});}
      else if((ch==='_'||ch==='^')&&i+1<s.length){fl();i++;var q=s[i]==='{'?grp('{','}'):s[i++];out.push({x:parse(q),up:ch==='^'});}
      else if(ch==='√'&&s[i+1]==='('){fl();i++;out.push({r:parse(grp('(',')'))});}
      else{b+=ch;i++;}}
    fl();return out;}
  function font(z){c.font='700 '+z+'px '+F;}
  function wd(a,z){var w=0;a.forEach(function(e){if(e.t){font(z);w+=c.measureText(e.t).width;}else if(e.n)w+=Math.max(wd(e.n,z*.86),wd(e.d,z*.86))+6;else if(e.x)w+=wd(e.x,z*.66)+1;else if(e.r)w+=wd(e.r,z)+z*.75;else w+=wd(e.g,z);});return w;}
  function hasF(a){return a.some(function(e){return e.n||(e.r&&hasF(e.r))||(e.g&&hasF(e.g));});}
  function dr(a,x,y,z,st){a.forEach(function(e){
    if(e.t){font(z);if(st){c.strokeText(e.t,x,y);}c.fillText(e.t,x,y);x+=c.measureText(e.t).width;}
    else if(e.n){var z2=z*.86,a1=wd(e.n,z2),b1=wd(e.d,z2),w=Math.max(a1,b1)+4;dr(e.n,x+1+(w-a1)/2,y-z*.62,z2,st);dr(e.d,x+1+(w-b1)/2,y+z*.62,z2,st);c.save();c.lineWidth=1.4;c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(x+1,y);c.lineTo(x+1+w,y);c.stroke();c.restore();x+=w+2;}
    else if(e.x){dr(e.x,x,y+(e.up?-z*.34:z*.28),z*.66,st);x+=wd(e.x,z*.66)+1;}
    else if(e.r){var w2=wd(e.r,z),h=hasF(e.r)?z*1.25:z*.62;c.save();c.lineWidth=1.5;c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(x+1,y+z*.1);c.lineTo(x+z*.2,y+h*.75);c.lineTo(x+z*.55,y-h);c.lineTo(x+z*.6+w2+2,y-h);c.stroke();c.restore();dr(e.r,x+z*.62,y,z,st);x+=w2+z*.75;}
    else{dr(e.g,x,y,z,st);x+=wd(e.g,z);}});}
  g.tw=function(s,z){return wd(parse(s),z||15);};
  g.txt=function(x,y,s,o){o=o||{};var k=o.k===undefined?1:o.k;if(k<=0)return;var p=parse(String(s)),z=o.z||15,w=wd(p,z);
    if(!o.free){var x0=o.a==='l'?x:o.a==='r'?x-w:x-w/2;x0=clamp(x0,3,Math.max(3,W-w-3));x=o.a==='l'?x0:o.a==='r'?x0+w:x0+w/2;}
    A(k,function(){c.textBaseline='middle';c.textAlign='left';c.fillStyle=o.c||C.K;c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=3.5;c.lineJoin='round';dr(p,o.a==='l'?x:o.a==='r'?x-w:x-w/2,y,z,o.st!==0);});return w;};
  /* 矢印：k で伸びる。lab は先の近く */
  g.arr=function(x,y,dx,dy,col,k,lab,o){o=o||{};if(k===undefined)k=1;if(k<=0)return;var D=Math.hypot(dx,dy);if(D<1)return;var l=D*k,ux=dx/D,uy=dy/D,w=o.w||3.6,h=Math.min(o.h||12,l*.7),q=h*.5,ex=x+ux*l,ey=y+uy*l;
    c.save();c.strokeStyle=c.fillStyle=col||C.P;c.lineWidth=w;if(o.dash)c.setLineDash([5,4]);c.beginPath();c.moveTo(x,y);c.lineTo(ex-ux*h*.8,ey-uy*h*.8);c.stroke();c.setLineDash([]);c.beginPath();c.moveTo(ex,ey);c.lineTo(ex-ux*h-uy*q,ey-uy*h+ux*q);c.lineTo(ex-ux*h+uy*q,ey-uy*h-ux*q);c.closePath();c.fill();c.restore();
    if(lab&&k>.55){var lx=ex+ux*11+(o.lx||0),ly=ey+uy*11+(o.ly||0),a=o.a||(Math.abs(ux)<.5?'l':ux>0?'l':'r');if(Math.abs(ux)<.5&&!o.a){lx=ex+8+(o.lx||0);ly=ey-uy*7+(o.ly||0);}g.txt(lx,ly,lab,{c:col||C.P,a:a,z:o.z||15,k:(k-.55)/.45});}};
  /* 白抜きの矢印（加速度・動く向き） */
  g.harr=function(x,y,dx,dy,col,k,lab,o){o=o||{};if(k===undefined)k=1;if(k<=0)return;var D=Math.hypot(dx,dy);if(D<1)return;var l=D*k,r=Math.atan2(dy,dx),b=o.b||5,hd=Math.min(14,l*.6);g.at(x,y,r,function(){g.poly([[0,-b],[l-hd,-b],[l-hd,-b*2],[l,0],[l-hd,b*2],[l-hd,b],[0,b]],{f:'#fff',c:col||C.B,w:2});});
    if(lab&&k>.55)g.txt(x+dx*k+(dx>=0?6:-6)*(Math.abs(dx)>1)+(o.lx||0),y+dy*k+(Math.abs(dx)<1?(dy>0?12:-12):0)+(o.ly||0),lab,{c:col||C.B,a:o.a||(Math.abs(dx)<1?'m':dx>0?'l':'r'),k:(k-.55)/.45,z:o.z});};
  /* 吹き出しポップ：ぽんと出る。tx,ty＝指す所 */
  g.pop=function(x,y,s,k,o){o=o||{};if(k<=0)return;var z=o.z||15,ls=String(s).split('\n').map(parse),w=0,hs=ls.map(function(p){w=Math.max(w,wd(p,z));return hasF(p)?z*2.5:z*1.45;}),h=hs.reduce(function(a,b){return a+b;},0)+10;w+=20;var sc=back(k),col=o.c||C.P;
    x=clamp(x,w/2+3,W-w/2-3);y=clamp(y,h/2+3,H-h/2-3);
    c.save();c.globalAlpha*=clamp(k*2);c.translate(x,y);c.scale(sc,sc);
    c.shadowColor='rgba(0,0,0,.18)';c.shadowBlur=6;c.shadowOffsetY=2;c.fillStyle=o.f||'#fffbe6';c.strokeStyle=col;c.lineWidth=2;c.beginPath();
    var X=w/2,Y=h/2,r=9;c.moveTo(-X+r,-Y);
    var tx=o.tx===undefined?null:o.tx-x,ty=o.ty===undefined?0:o.ty-y,sd=0;if(tx!==null){if(Math.abs(ty)*X>Math.abs(tx)*Y)sd=ty<0?1:3;else sd=tx>0?2:4;}
    function tip(ax,ay,bx,by){c.lineTo(ax,ay);c.lineTo(tx,ty);c.lineTo(bx,by);}
    var mx=clamp(tx||0,-X+r+7,X-r-7),my=clamp(ty,-Y+r+5,Y-r-5);
    if(sd===1)tip(mx-7,-Y,mx+7,-Y);c.lineTo(X-r,-Y);c.arcTo(X,-Y,X,-Y+r,r);if(sd===2)tip(X,my-5,X,my+5);c.lineTo(X,Y-r);c.arcTo(X,Y,X-r,Y,r);if(sd===3)tip(mx+7,Y,mx-7,Y);c.lineTo(-X+r,Y);c.arcTo(-X,Y,-X,Y-r,r);if(sd===4)tip(-X,my+5,-X,my-5);c.lineTo(-X,-Y+r);c.arcTo(-X,-Y,-X+r,-Y,r);c.closePath();c.fill();c.shadowColor='transparent';c.stroke();
    c.fillStyle=o.tc||(col===C.P?'#8a0048':col);c.textBaseline='middle';c.textAlign='left';var yy=-Y+5;ls.forEach(function(p,i){dr(p,-wd(p,z)/2,yy+hs[i]/2,z,0);yy+=hs[i];});c.restore();};
  /* 部品 */
  g.floor=function(x1,x2,y,o){o=o||{};g.line(x1,y,x2,y,{w:2.2,c:o.c});c.save();c.strokeStyle=o.c||C.K;c.lineWidth=1;c.beginPath();for(var x=x1+6;x<=x2;x+=11){c.moveTo(x,y);c.lineTo(x-7,y+(o.up?-7:7));}c.stroke();c.restore();if(o.rough){c.save();c.fillStyle='#a77';for(x=x1+3;x<x2;x+=6){c.beginPath();c.arc(x,y,1.5,0,7);c.fill();}c.restore();}};
  g.ceil=function(x1,x2,y){g.floor(x1,x2,y,{up:1});};
  g.wall=function(x,y1,y2,o){o=o||{};g.line(x,y1,x,y2,{w:2.2});c.save();c.lineWidth=1;c.strokeStyle=C.K;c.beginPath();for(var y=y1+4;y<=y2;y+=11){c.moveTo(x,y);c.lineTo(x+(o.r?7:-7),y+7);}c.stroke();c.restore();};
  // 箱：x＝中心、y＝底
  g.box=function(x,y,w,h,lab,o){o=o||{};c.save();c.fillStyle=o.f||C.BX;c.strokeStyle=o.c||C.K;c.lineWidth=2;c.beginPath();c.rect(x-w/2,y-h,w,h);c.fill();c.stroke();c.restore();if(lab)g.txt(x+(o.lx||0),y-h/2+(o.ly||0),lab,{z:o.z||14,st:0,free:1});};
  g.ball=function(x,y,r,o){o=o||{};var G=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);G.addColorStop(0,'#fff');G.addColorStop(.35,o.f||'#8ec5f0');G.addColorStop(1,o.f||'#8ec5f0');g.circ(x,y,r,{f:G,w:1.6});if(o.lab)g.txt(x,y,o.lab,{z:o.z||13,st:0,free:1});};
  g.chg=function(x,y,q,r){r=r||9;g.circ(x,y,r,{f:q>0?C.R:q<0?C.N:'#bbb',w:1.2});if(q){c.save();c.strokeStyle='#fff';c.lineWidth=Math.max(1.6,r*.22);c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);if(q>0){c.moveTo(x,y-r*.5);c.lineTo(x,y+r*.5);}c.stroke();c.restore();}};
  g.spring=function(x1,y1,x2,y2,o){o=o||{};var D=Math.hypot(x2-x1,y2-y1),n=o.n||9,a=o.a||8,p=[[0,0],[8,0]];for(var i=0;i<n*2;i++)p.push([8+(D-16)*(i+.5)/(n*2),i%2?a:-a]);p.push([D-8,0],[D,0]);g.at(x1,y1,Math.atan2(y2-y1,x2-x1),function(){g.poly(p,{close:false,w:1.8,c:o.c||'#566'});});};
  g.car=function(x,y,w,o){o=o||{};var h=o.h||16;g.box(x,y-9,w,h,o.lab,{f:o.f||C.BX2,z:o.z});[-1,1].forEach(function(i){g.circ(x+i*(w/2-12),y-6,6,{f:'#889',w:1.5});var a=x/6;g.line(x+i*(w/2-12)-4*Math.cos(a),y-6-4*Math.sin(a),x+i*(w/2-12)+4*Math.cos(a),y-6+4*Math.sin(a),{c:'#fff',w:1.4});});};
  g.man=function(x,y,h,o){o=o||{};h=h||46;var r=h*.15,cl=o.c||'#445';g.circ(x,y-h+r,r,{f:'#ffe0c2',c:cl,w:1.8});g.line(x,y-h+2*r,x,y-h*.38,{c:cl,w:2.6});g.line(x,y-h*.38,x-h*.14,y,{c:cl,w:2.6});g.line(x,y-h*.38,x+h*.14,y,{c:cl,w:2.6});var hx=o.hx===undefined?h*.2:o.hx,hy=o.hy===undefined?-h*.42:o.hy;g.line(x,y-h*.62,x+hx,y+hy,{c:cl,w:2.6});if(!o.one)g.line(x,y-h*.62,x-(o.both?-hx:h*.17),y+(o.both?hy+4:-h*.4),{c:cl,w:2.6});};
  // 角度の弧。角は数学の向き（反時計回りが＋）、度
  g.ang=function(x,y,r,a,b,lab,o){o=o||{};var k=o.k===undefined?1:o.k;if(k<=0)return;var e=a+(b-a)*k;c.save();c.strokeStyle=o.c||C.K;c.lineWidth=1.6;c.beginPath();c.arc(x,y,r,-a*PI/180,-e*PI/180,b>a);c.stroke();c.restore();if(lab){var m=(a+b)/2*PI/180,R=r+(o.d||12);g.txt(x+R*Math.cos(m),y-R*Math.sin(m),lab,{c:o.c,z:o.z||13,k:k});}};
  // 斜面：左下 (x,y) から右上がり（dir=-1 なら右下 (x,y) から左上がり）。返り値 P(s,h)＝斜面にそって s、垂直に h の点
  g.slope=function(x,y,len,deg,o){o=o||{};var d=o.dir||1,a=deg*PI/180,ux=Math.cos(a)*d,uy=-Math.sin(a),nx=-Math.sin(a)*d,ny=-Math.cos(a);if(!o.hide){g.poly([[x,y],[x+ux*len,y],[x+ux*len,y+uy*len]],{f:o.f||'#eef1f5'});if(o.ang!==0)g.ang(x,y,34,d>0?0:180,d>0?deg:180-deg,o.lab||'θ');}
    var P=function(s,h){return [x+ux*s+nx*(h||0),y+uy*s+ny*(h||0)];};P.u=[ux,uy];P.n=[nx,ny];P.r=-a*d;
    P.box=function(s,w,h,lab,q){var p=P(s,0);g.at(p[0],p[1],P.r,function(){g.box(0,0,w,h,lab,q);});return P(s,h/2);};return P;};
  g.axes=function(x,y,w,h,xl,yl,o){o=o||{};var k=o.k===undefined?1:o.k;A(k,function(){g.arr(x-(o.nx||0),y,w+(o.nx||0),0,C.K,1,'',{w:1.6,h:9});g.arr(x,y+(o.ny||0),0,-h-(o.ny||0),C.K,1,'',{w:1.6,h:9});g.txt(x+w,y+13,xl,{z:13});g.txt(x+6,y-h-2,yl,{z:13,a:'l'});if(o.O!==0)g.txt(x-8,y+10,'O',{z:12});});};
  g.wave=function(x1,x2,y,am,lam,ph,o){return g.fn(function(x){return y-am*Math.sin(2*PI*(x-x1)/lam-ph);},x1,x2,Object.assign({n:Math.max(40,Math.round((x2-x1)/3))},o||{c:C.B,w:2.6}));};
  // 折れ線の上を動く点（電流・水の流れなど）。u＝進んだ長さ
  function plen(p){var s=0,a=[0];for(var i=1;i<p.length;i++){s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);a.push(s);}return a;}
  g.on_path=function(p,u){var a=plen(p),T=a[a.length-1];u=clamp(u,0,T);for(var i=1;i<p.length;i++)if(u<=a[i]||i===p.length-1){var f=(u-a[i-1])/((a[i]-a[i-1])||1);return [p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f,Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]),T];}};
  g.flow=function(p,u,o){o=o||{};var a=plen(p),T=a[a.length-1],n=o.n||Math.max(3,Math.round(T/28)),k=o.k===undefined?1:o.k;A(k,function(){for(var i=0;i<n;i++){var v=((u+i*T/n)%T+T)%T,q=g.on_path(p,v);if(o.q)g.chg(q[0],q[1],o.q,o.r||5);else if(o.tri)g.at(q[0],q[1],q[2],function(){g.poly([[6,0],[-4,-5],[-4,5]],{f:o.c||C.O,c:0});});else g.circ(q[0],q[1],o.r||3.6,{f:o.c||C.O,c:0});}});};
  // 光線：k で進む。途中に矢じり
  g.ray=function(p,k,o){o=o||{};if(k<=0)return;var a=plen(p),T=a[a.length-1],u=T*k,q=[p[0]],i;for(i=1;i<p.length&&a[i]<=u;i++)q.push(p[i]);var e=g.on_path(p,u);if(i<p.length)q.push([e[0],e[1]]);g.poly(q,{close:false,c:o.c||C.O,w:o.w||3,dash:o.dash});for(i=1;i<p.length;i++){var m=(a[i-1]+a[i])/2+4;if(m<u&&a[i]-a[i-1]>26&&!o.na){var z=g.on_path(p,m);g.at(z[0],z[1],z[2],function(){g.poly([[7,0],[-5,-5.5],[-5,5.5]],{f:o.c||C.O,c:0});});}}if(k<1&&!o.dash)g.circ(e[0],e[1],4.5,{f:'#fff3a0',c:o.c||C.O,w:2});};
  // 磁場のしるし：out＝⊙ in＝⊗
  g.bf=function(x,y,w,h,out,o){o=o||{};var d=o.d||34,k=o.k===undefined?1:o.k;A(k*(o.al||.75),function(){if(o.f!==0){c.fillStyle='rgba(42,157,75,.08)';c.fillRect(x,y,w,h);}for(var i=x+d/2;i<x+w;i+=d)for(var j=y+d/2;j<y+h;j+=d)g.dotx(i,j,out,6);});};
  g.dotx=function(x,y,out,r,col){col=col||C.G;r=r||8;g.circ(x,y,r,{c:col,w:1.6,f:'#fff'});if(out)g.circ(x,y,r*.32,{f:col,c:0});else{var q=r*.62;g.line(x-q,y-q,x+q,y+q,{c:col,w:1.6});g.line(x-q,y+q,x+q,y-q,{c:col,w:1.6});}};
  // 回路の部品：R 抵抗 C コンデンサー E 電池（2点目の側が＋） L コイル S スイッチ（o.k 1＝閉） B 電球 A V G 計器 ~ 交流 W 導線
  g.el=function(ty,x1,y1,x2,y2,lab,o){o=o||{};var D=Math.hypot(x2-x1,y2-y1),r=Math.atan2(y2-y1,x2-x1),h={R:40,C:12,E:10,L:50,S:32}[ty]||28,m=D/2,cl=o.c||C.K;
    g.at(x1,y1,r,function(){if(ty==='W'){g.line(0,0,D,0,{c:cl});return;}g.line(0,0,m-h/2,0,{c:cl});g.line(m+h/2,0,D,0,{c:cl});
      if(ty==='R')g.poly([[m-20,-8],[m+20,-8],[m+20,8],[m-20,8]],{f:o.f||'#fff',c:cl});
      else if(ty==='C'){var a=o.a||17;g.line(m-6,-a,m-6,a,{w:3.6,c:cl});g.line(m+6,-a,m+6,a,{w:3.6,c:cl});}
      else if(ty==='E'){g.line(m-5,-8,m-5,8,{w:5,c:cl});g.line(m+5,-17,m+5,17,{c:cl});}
      else if(ty==='L'){for(var i=0;i<4;i++)g.circ(m-18.75+i*12.5,0,6.25,{a:PI,b:2*PI,c:cl});}
      else if(ty==='S'){var q=(1-(o.k===undefined?0:o.k))*.55;g.circ(m-16,0,3,{f:cl,c:0});g.circ(m+16,0,3,{f:cl,c:0});g.line(m-16,0,m-16+32*Math.cos(q),-32*Math.sin(q),{c:cl,w:2.6});}
      else g.circ(m,0,14,{f:o.f||'#fff',c:cl});});
    var mx=(x1+x2)/2,my=(y1+y2)/2;if(ty==='B'){g.line(mx-9,my-9,mx+9,my+9,{w:1.6});g.line(mx-9,my+9,mx+9,my-9,{w:1.6});}else if('AVG'.indexOf(ty)>=0)g.txt(mx,my,ty,{z:13,st:0});else if(ty==='~')g.fn(function(x){return my-5*Math.sin((x-mx)*.45);},mx-8,mx+8,{w:1.8,n:20});
    if(lab){var q=o.lo===undefined?26:o.lo,nx=Math.sin(r),ny=-Math.cos(r);g.txt(mx+nx*q,my+ny*q,lab,{c:o.lc,z:o.z||14,a:Math.abs(nx)>.7?(nx*q>0?'l':'r'):'m',k:o.lk});}};
  g.rect=function(x,y,w,h,o){o=o||{};c.save();if(o.al!==undefined)c.globalAlpha*=o.al;if(o.f){c.fillStyle=o.f;c.fillRect(x,y,w,h);}if(o.c!==0){c.strokeStyle=o.c||C.K;c.lineWidth=o.w||2;if(o.dash)c.setLineDash([5,4]);c.strokeRect(x,y,w,h);}c.restore();};
  // 長さを示す両矢印
  g.dim=function(x1,y1,x2,y2,lab,k,o){o=o||{};if(k===undefined)k=1;if(k<=0)return;A(k,function(){var mx=(x1+x2)/2,my=(y1+y2)/2;g.arr(mx,my,x2-mx,y2-my,o.c||C.S,1,'',{w:1.6,h:8});g.arr(mx,my,x1-mx,y1-my,o.c||C.S,1,'',{w:1.6,h:8});if(lab)g.txt(mx+(o.lx||0),my+(o.ly===undefined?0:o.ly),lab,{c:o.lc||C.K,z:o.z||14});});};
  // 滑車。u＝糸が動いた長さ（回る）
  g.pulley=function(x,y,r,u){g.circ(x,y,r,{f:'#e6e9ef',w:2});g.circ(x,y,2.6,{f:C.K});var a=(u||0)/r;for(var i=0;i<3;i++){var b=a+i*2*PI/3;g.line(x+r*.35*Math.cos(b),y+r*.35*Math.sin(b),x+r*.8*Math.cos(b),y+r*.8*Math.sin(b),{c:C.S,w:2});}};
  // 棒グラフ
  g.bar=function(x,y,w,h,col,lab,o){o=o||{};var y0=h>=0?y-h:y;g.rect(x-w/2,y0,w,Math.abs(h),{f:col,c:C.K,w:1.3});if(lab)g.txt(x,y+(h>=0?12:-12),lab,{z:o.z||13,c:o.c});};
  return g;}
V.mk=mk;

/* ---------- 時刻表 ---------- */
function times(d){var st=[0];for(var i=0;i<d.D.length;i++)st.push(st[i]+d.D[i]+GAP);return {st:st,q:d.Q};}
V.times=times;
V.frame=function(ctx,les,tm,s,t){var g=ctx._g&&ctx._gt===tm?ctx._g:(ctx._gt=tm,ctx._g=mk(ctx,tm));g.s=s;g.t=t;g.T=tm.st[s]+t;ctx.save();ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);les.draw(g);ctx.restore();};
if(typeof document==='undefined'||!document.head)return;

/* ---------- 見た目 ---------- */
var css='.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0;padding:9px 13px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}'+
'.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}'+
'.vxb .t{font-weight:700;color:#a61e4d}.vxb .cr,.vxp .cr{font-size:10.5px;color:#868e96;margin-left:auto}'+
'.vxb button,.vxp button{font-family:inherit;font-size:15px;font-weight:700;border:none;border-radius:999px;padding:8px 15px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d;margin:0;width:auto}'+
'.vxb button:active,.vxp button:active{transform:translateY(2px);box-shadow:none}'+
'.vxo,.vxo *,.vxb,.vxb *{box-sizing:border-box}.vxp .frh{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 2px;font-size:.85em;line-height:1.25}.vxp .frh>span:first-child{border-bottom:1.5px solid currentColor;padding:0 3px}.vxp .bd .katex-html{white-space:nowrap}'+
'.vxo{position:fixed;inset:0;background:rgba(30,41,59,.6);z-index:9998;display:flex;align-items:center;justify-content:center;padding:6px;animation:vxfade .2s}@keyframes vxfade{from{opacity:0}}'+
'.vxp{background:#fff;border-radius:18px;width:min(860px,100%);max-height:98vh;max-height:98dvh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);color:#1e293b;line-height:1.7}@keyframes vxin{from{transform:scale(.8);opacity:0}}'+
'.vxp .hd{display:flex;align-items:center;gap:10px;padding:7px 12px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}'+
'.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:5px 11px;white-space:nowrap}'+
'.vxp.play .ava{animation:vxbob .5s ease-in-out infinite alternate}@keyframes vxbob{to{transform:translateY(-4px)}}'+
'.vxp canvas{display:block;margin:6px auto 0;width:100%;max-width:calc((100vh - 305px)*1.6);aspect-ratio:480/300;touch-action:manipulation}'+
'.vxp .bd{margin:2px 12px 0;padding:4px 12px;border-radius:12px;background:#fffdf6;border:2px solid #e9d8a6;height:58px;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:700;overflow-x:auto;overflow-y:hidden;text-align:center;white-space:nowrap}.vxp .bd>span{margin:0 auto;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}.vxp .bd .katex{font-size:1.12em}@keyframes vxpop{0%{transform:scale(.8);opacity:0}}'+
'.vxp .bub{margin:7px 12px 0;border:1.5px solid #fcc2d7;border-radius:14px;padding:6px 13px;font-size:17px;line-height:1.7;min-height:4.4em}.vxp .bub .rest{color:#c3c9d2}'+
'.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:6px 14px 0;overflow:hidden}.vxp .bar b{display:block;height:100%;width:0;background:#e64980}'+
'.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:8px 12px 10px}.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}'+
'.vxp .dots{display:flex;gap:6px;flex-wrap:wrap}.vxp .dots i{width:12px;height:12px;border-radius:50%;background:#fcc2d7;cursor:pointer}.vxp .dots i.on{background:#e64980;transform:scale(1.3)}'+
'@media(max-width:560px){.vxp .bub{font-size:15.5px;min-height:5.2em}.vxp .bd{font-size:15.5px;height:52px}.vxb button,.vxp button{font-size:14px;padding:7px 12px}.vxp .hd .tt{font-size:15px}}';
var se=document.createElement('style');se.textContent=css;document.head.appendChild(se);

/* ---------- 字幕：{分子/分母} は縦の分数に ---------- */
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function CH(t){return (t.match(/\{[^{}]*\}|_\{[^}]*\}|_.|[\s\S]/g)||[]).map(function(c){var m=/^\{(.*)\/(.*)\}$/.exec(c);if(m)return '<span class="frh"><span>'+esc(m[1])+'</span><span>'+esc(m[2])+'</span></span>';if(c[0]==='_'&&c.length>1)return '<sub>'+esc(c.slice(1).replace(/[{}]/g,''))+'</sub>';return esc(c);});}

function open(code,i,U){
  var les=L[code][i],d=V.TM[U][code+(i?'_'+i:'')],n=d.D.length,tm=times(d),key=code+(i?'_'+i:'');
  var ov=document.createElement('div');ov.className='vxo';
  ov.innerHTML='<div class="vxp" role="dialog" aria-label="動くポップ解説"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 '+esc(les.t)+'</div><button class="x" data-x>✕ とじる</button></div><canvas></canvas><div class="bd"></div><div class="bub"></div><div class="bar"><b></b></div>'+
  '<div class="ctl"><button data-p>⏸ 一時停止</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button><span class="dots">'+d.C.map(function(_,j){return '<i data-i="'+j+'"></i>';}).join('')+'</span><span class="cr">VOICEVOX:四国めたん</span></div></div>';
  document.body.appendChild(ov);var of=document.body.style.overflow;document.body.style.overflow='hidden';
  var $=function(s){return ov.querySelector(s);},P=$('.vxp'),cv=$('canvas'),ctx=cv.getContext('2d'),bd=$('.bd'),bub=$('.bub'),bar=$('.bar b'),pb=$('[data-p]'),dots=[].slice.call(ov.querySelectorAll('.dots i'));
  var hasB=d.B.some(function(b){return b;});if(!hasB)bd.style.display='none';
  function size(){var r=Math.min(2.5,window.devicePixelRatio||1),w=Math.max(200,cv.clientWidth||W);cv.width=Math.round(w*r);cv.height=Math.round(w*r*H/W);ctx.setTransform(cv.width/W,0,0,cv.width/W,0,0);}
  size();window.addEventListener('resize',size);
  var au=new Audio(),s=0,t=0,play=true,silent=false,last=0,raf=0,chars=[],shown=-1,done=false,tok=0;
  function board(){var b='';for(var j=0;j<=s;j++)if(d.B[j])b=d.B[j];if(bd._b!==b){bd._b=b;bd.innerHTML=b?'<span>'+b+'</span>':'';}}
  function sub(r){var m=Math.round(chars.length*clamp(r*1.05));if(m===shown)return;shown=m;bub.innerHTML=chars.slice(0,m).join('')+'<span class="rest">'+chars.slice(m).join('')+'</span>';}
  function lab(){P.classList.toggle('play',play&&!done);pb.textContent=done?'↻ もう一度':play?'⏸ 一時停止':'▶ つづき';}
  function sound(){var k=++tok;silent=false;au.play().catch(function(e){if(k===tok&&e.name!=='AbortError')silent=true;});}
  function go(j){s=j;t=0;done=false;chars=CH(d.C[j]);shown=-1;sub(0);board();dots.forEach(function(e,q){e.classList.toggle('on',q===j);});au.pause();au.src=LIB+U+'/'+key+'-'+j+'.mp3?'+d.H[j];if(play)sound();if(j+1<n){var p=new Audio();p.preload='auto';p.src=LIB+U+'/'+key+'-'+(j+1)+'.mp3?'+d.H[j+1];}lab();}
  function tick(now){raf=requestAnimationFrame(tick);var dt=Math.min(.1,(now-last)/1000||0);last=now;
    if(play){var D=d.D[s];
      if(silent||t>=D-.03||au.ended)t+=dt;            // 音が出せないとき・読み終わったあとは時計で進める
      else if(au.readyState>=2&&!au.paused){var a=au.currentTime;t=Math.abs(a-t)>.12?a:Math.max(t,Math.min(t+dt,a+.05));}
      if(t>=D+GAP&&s<n-1){go(s+1);}
      else if(s===n-1&&t>=D+GAP&&!done){done=true;lab();}}
    if(done)sub(1);else sub(t/d.D[s]);bar.style.width=(clamp((tm.st[s]+Math.min(t,d.D[s]))/tm.st[n])*100)+'%';
    try{V.frame(ctx,les,tm,s,t);}catch(e){if(!V.err){V.err=e;console.error(code,e);}}}
  pb.onclick=function(){if(done){play=true;go(0);return;}play=!play;if(play){if(t<d.D[s]-.03)sound();}else au.pause();lab();};
  $('[data-b]').onclick=function(){go(Math.max(0,s-1));};$('[data-n]').onclick=function(){if(s<n-1)go(s+1);};
  dots.forEach(function(e){e.onclick=function(){go(+e.dataset.i);};});cv.onclick=function(){pb.click();};
  function close(){cancelAnimationFrame(raf);tok++;au.pause();au.removeAttribute('src');ov.remove();document.body.style.overflow=of;document.removeEventListener('keydown',kd);window.removeEventListener('resize',size);}
  function kd(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')$('[data-n]').click();else if(e.key==='ArrowLeft')$('[data-b]').click();}
  document.addEventListener('keydown',kd);$('[data-x]').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close();});
  go(0);last=performance.now();raf=requestAnimationFrame(tick);
}
V.open=open;
V.mount=function(U){Object.keys(L).forEach(function(code){var sec=document.getElementById(code);if(!sec||!V.TM[U])return;var at=sec.querySelector('.method')||sec.querySelector('.key');
  L[code].slice().reverse().forEach(function(les,r,a){var i=a.length-1-r;if(!V.TM[U][code+(i?'_'+i:'')])return;var b=document.createElement('div');b.className='vxb';b.innerHTML='<div class="ava">めたん</div><span class="t">'+esc(les.t)+'</span><button type="button">▶ 動くポップ解説</button><span class="cr">VOICEVOX:四国めたん</span>';b.querySelector('button').onclick=function(){open(code,i,U);};if(at)at.after(b);else sec.appendChild(b);});});};
})();
