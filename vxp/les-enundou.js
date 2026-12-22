/* 等速円運動 C */
(function(){var A=VXP.add;
A('C3',{t:'向心加速度は、どうして中心向き？',sc:[
 '円の上を、一定の速さで回る物体です。|速度の矢印は、いつも円の接線の向きです。',
 '速さは同じでも、|速度の向きは、どんどん変わります。|向きが変わるのも、加速度があるということです。',
 '少しあとの速度と比べてみましょう。|はじめの速度v₁と、|少しあとの速度v₂です。',
 '2つの矢印の根もとをそろえると、|先の差が、速度の変化Δvです。|円の中心の方を向いていますね。',
 ['時間を短くするほど、Δvは中心にぴったり向きます。|だから、加速度aは、いつも中心向きです。','$a=r\\omega^2=\\dfrac{v^2}{r}$'],
 ['加速度があるなら、力もあります。|中心向きのこの力を、向心力とよびます。','$m\\dfrac{v^2}{r}=F$'],
 'もし、ひもが切れて、向心力がなくなると、|物体は、接線の方向へ、まっすぐ飛んでいきます。外側へ飛ばされるのではありません。'],
draw:function(g){var C=g.C,s=g.s,cx=165,cy=150,r=100,w=1.5,th=w*g.T,P=g.PI;
 function pt(a,R){return [cx+(R||r)*Math.cos(a),cy-(R||r)*Math.sin(a)];}
 g.circ(cx,cy,r,{c:C.S,dash:1,w:1.6});g.circ(cx,cy,3.5,{f:C.K});
 function vel(a,k,lab,c,o){var p=pt(a);g.arr(p[0],p[1],-62*Math.sin(a),-62*Math.cos(a),c||C.B,k,lab,o);}
 if(s<2||s===4||s===5){var p=pt(th);if(s===5)g.line(cx,cy,p[0],p[1],{w:1.8});
  vel(th,s?1:g.k(0,1),'v');if(s===4){g.harr(p[0],p[1],-55*Math.cos(th),55*Math.sin(th),C.R,g.k(4,1),'a');g.pop(385,110,'加速度はいつも中心向き',g.k(4,1),{c:C.R});}
  if(s===5){g.arr(p[0],p[1],-60*Math.cos(th),60*Math.sin(th),C.P,g.k(5,1),'F');g.pop(385,110,'向心力（中心向き）',g.k(5,1));}
  g.ball(p[0],p[1],11);
  if(s===0)g.pop(380,80,'速度は接線の向き',g.k(0,1),{c:C.B});
  if(s===1){g.pop(380,90,'向きが変わる',g.k(1,1),{c:C.B});g.pop(380,150,'＝ 加速度がある',g.k(1,2),{c:C.R});}
 }else if(s===2||s===3){var a1=1.1,a2=1.75,p1=pt(a1),p2=pt(a2);g.line(cx,cy,p1[0],p1[1],{c:C.L});g.line(cx,cy,p2[0],p2[1],{c:C.L,k:g.k(2,2)});
  vel(a1,g.k(2,1),'v₁',C.B);vel(a2,g.k(2,2),'v₂',C.O,{a:'r'});g.ball(p1[0],p1[1],11);g.alpha(g.k(2,2),function(){g.ball(p2[0],p2[1],11,{f:'#ffd08a'});});
  if(s===3){var k=g.k(3,0,.9),L=105,ox=430,oy=150;function v(a){return [-L*Math.sin(a),-L*Math.cos(a)];}var va=v(a1),vb=v(a2);g.txt(385,40,'根もとをそろえると',{z:14,k:k});
   g.alpha(k,function(){g.arr(ox,oy,va[0],va[1],C.B,1,'v₁',{a:'m',ly:-8});g.arr(ox,oy,vb[0],vb[1],C.O,1,'v₂',{a:'m',ly:12});});
   g.arr(ox+va[0],oy+va[1],vb[0]-va[0],vb[1]-va[1],C.R,g.k(3,1),'');g.pop(385,245,'Δv（速度の変化）',g.k(3,1),{c:C.R,tx:ox+(va[0]+vb[0])/2,ty:oy+(va[1]+vb[1])/2});
   var am=(a1+a2)/2,pm=pt(am);g.arr(pm[0],pm[1],-60*Math.cos(am),60*Math.sin(am),C.R,g.k(3,2),'中心向き',{a:'l',lx:4});}
 }else{var t0=g.since(6,1),ac=2.6,a=ac-w*g.until(6,1);
  var q=pt(a);if(t0<=0){g.line(cx,cy,q[0],q[1],{w:1.8});vel(a,1,'v');g.ball(q[0],q[1],11);}
  else{var tt=t0%3.2;q=pt(ac);var d=tt*75;g.line(cx,cy,cx+(q[0]-cx)*.45,cy+(q[1]-cy)*.45,{w:1.8});var x=q[0]-Math.sin(ac)*d,y=q[1]-Math.cos(ac)*d;g.line(q[0],q[1],q[0]-Math.sin(ac)*150,q[1]-Math.cos(ac)*150,{dash:1,c:C.B,w:1.5});vel(ac,0);g.arr(x,y,-62*Math.sin(ac),-62*Math.cos(ac),C.B,1,'v');g.ball(x,y,11);g.pop(370,90,'接線の方向へ、まっすぐ！',1,{c:C.B});}}
}});
A('C7',{t:'円すい振り子　向心力はどこから？',sc:[
 '糸につるしたおもりを、水平な円をえがくように回します。|糸が円すいの形をえがくので、円すい振り子といいます。',
 '真横に来たところで、止めて見てみましょう。|おもりにはたらく力は、重力mgと、|糸の張力Sの、2つだけです。',
 '張力Sを、|鉛直方向と、|水平方向に分けます。',
 ['鉛直方向には動かないので、力はつりあっています。|[S cosθ=>エス コサインシータ]と、mgは同じ大きさです。','$S\\cos\\theta=mg$'],
 ['残るのは、水平方向の[S sinθ=>エス サインシータ]です。|これが、円の中心に向かう力、つまり向心力になります。','$m\\dfrac{v^2}{r}=S\\sin\\theta$'],
 ['また回してみましょう。|向心力は、おもりがどこにあっても、いつも円の中心を向いています。|円の半径rは、[l sinθ=>エル サインシータ]です。糸の長さではないので、注意しましょう。','$r=l\\sin\\theta$']],
draw:function(g){var C=g.C,s=g.s,x=240,y=22,l=205,th=.6,r=l*Math.sin(th),h=l*Math.cos(th),w=2.6,cy=y+h,fr=s>=1&&s<=4,ph;
 if(s===0)ph=w*g.T;else if(fr){var t1=g.since(1,0),p0=w*(g.T-t1),e=Math.ceil(p0/(2*g.PI)+.25)*2*g.PI,q=1-g.clamp(t1/1.7);ph=e-(e-p0)*q*q;}else ph=w*g.t;
 var bx=x+r*Math.cos(ph),by=cy+r*.24*Math.sin(ph);
 g.ceil(170,310,y);g.c.save();g.c.beginPath();g.c.ellipse(x,cy,r,r*.24,0,0,7);g.c.strokeStyle=C.S;g.c.setLineDash([5,4]);g.c.lineWidth=1.6;g.c.stroke();g.c.restore();
 g.line(x,y,x,cy,{dash:1,c:C.S,w:1.4});g.circ(x,cy,3,{f:C.K});g.line(x,y,bx,by,{w:1.9});
 if(s===0)g.poly([[x,y],[x-r,cy],[x+r,cy]],{f:'rgba(31,111,178,.07)',c:0});
 g.ball(bx,by,13);
 if(fr)g.ang(x,y,42,-90,-90+th*180/g.PI,'θ');
 if(s>=1&&s<=4){var mg=62,S=mg/Math.cos(th),sx=-S*Math.sin(th),sy=-S*Math.cos(th);
  g.arr(bx,by,0,mg,C.P,g.k(1,1),'mg');g.arr(bx,by,sx,sy,C.P,g.k(1,2),'S',{a:'l',lx:14});
  if(s>=2){g.arr(bx,by,0,sy,C.O,g.k(2,1),s>=2&&s<4?'S cosθ':'',{w:3,dash:1,a:'l'});g.arr(bx,by,sx,0,C.O,g.k(2,2),'',{w:s===4?5:3,dash:s!==4});g.txt(bx+sx-4,by+16,'S sinθ',{c:C.O,a:'r',k:g.k(2,2)});g.line(bx,by+sy,bx+sx,by+sy,{dash:1,c:C.S,w:1.2,k:g.k(2,1)});g.line(bx+sx,by,bx+sx,by+sy,{dash:1,c:C.S,w:1.2,k:g.k(2,2)});}
  if(s===3)g.pop(110,250,'上下はつりあい',g.k(3,1),{c:C.B});if(s===4)g.pop(110,245,'向心力＝S sinθ',g.k(4,1),{tx:bx+sx+10,ty:by+4,c:C.O});}
 if(s===5){g.arr(bx,by,(x-bx)*.55,(cy-by)*.55,C.O,g.k(5,0),'');g.pop(90,80,'いつも中心向き',g.k(5,1),{c:C.O});g.dim(x,cy+44,x+r,cy+44,'r',g.k(5,2),{ly:14});g.txt(x+72,100,'l',{k:g.k(5,2),z:17});g.pop(385,250,'r＝l sinθ',g.k(5,2),{c:C.B});}
}});
})();
(function(){var A=VXP.add,MEM={};
/* 鉛直面内の円運動：最下点から角 φ。d²φ/dt²＝−q sinφ を解いた表（1度だけ計算） */
function vert(q,p0,w0,t){var k=q+','+p0+','+w0,m=MEM[k];if(!m){m=[[p0,w0]];var p=p0,w=w0;for(var i=0;i<1600;i++){w-=q*Math.sin(p)*.005;p+=w*.005;m.push([p,w]);}MEM[k]=m;}return m[Math.min(m.length-1,Math.max(0,Math.round(t/.005)))];}
var KC='#9fd0f5',UC='#ffd08a';
function turn(g,cx,cy,r,o){g.circ(cx,cy,r,{c:g.C.S,dash:1,w:1.6,f:o&&o.f});g.circ(cx,cy,3.5,{f:g.C.K});}
A('C1',{t:'ラジアンと角速度　外側ほど速い',sc:[
 '円の半径と、同じ長さの糸を用意します。|それを、円の周りにはりつけると、|このときの角度が、1ラジアンです。',
 ['だから、弧の長さは、|半径かける角度。|かけ算だけで、出せるのです。','$\\ell=r\\theta$'],
 ['1秒あたりに回る角度を、|角速度ωといいます。','$\\omega=\\dfrac{\\theta}{t}$'],
 ['1秒間に、θはωだけふえるので、|進む弧の長さは、rω。|これが速さvです。','$v=r\\omega$'],
 '同じ円盤の上なら、|角速度は、みな同じ。|でも、外側にあるほど、速く動きます。'],
draw:function(g){var C=g.C,s=g.s,X=180,Y=155,r=105;if(s<=1){var k=s===0?g.k(0,1,1.6):1,th=s===0?1:1+1.2*g.k(1,1,2);turn(g,X,Y,r);g.line(X,Y,X+r,Y,{c:C.O,w:4});g.txt(X+r/2,Y+16,'r',{c:C.O});if(s===0&&k<.02)g.line(X+r+30,Y,X+r+30,Y-r,{c:C.O,w:4});if(k>.01){g.circ(X,Y,r,{a:0,b:-th*k,ccw:true,c:C.O,w:5});g.line(X,Y,X+r*Math.cos(th*k),Y-r*Math.sin(th*k));g.ang(X,Y,34,0,th*k*180/g.PI,s===0?'1 rad':'θ',{k:s===0?g.k(0,2):1});}if(s===1)g.txt(X+(r+22)*Math.cos(th/2),Y-(r+22)*Math.sin(th/2),'ℓ',{c:C.O,z:20});if(s===0)g.pop(380,80,'弧の長さ＝半径',g.k(0,2),{c:C.O});else g.pop(380,80,'ℓ ＝ r × θ',g.k(1,1),{c:C.O});return;}
 var w=1.1,a=w*g.t;turn(g,X,Y,r,{f:'#f5f8fc'});if(s===4){g.line(X,Y,X+r*Math.cos(a),Y-r*Math.sin(a),{c:C.L});[[45,'#ffd08a'],[105,0]].forEach(function(q){var x=X+q[0]*Math.cos(a),y=Y-q[0]*Math.sin(a);g.arr(x,y,-q[0]*.72*Math.sin(a),-q[0]*.72*Math.cos(a),C.B,1,'');if(q[1])g.ball(x,y,10,{f:q[1]});else g.ball(x,y,10);g.circ(X,Y,q[0],{c:C.L,w:1});});g.pop(380,80,'角速度は同じ',g.k(4,1),{});g.pop(380,130,'外側ほど速い',g.k(4,2),{c:C.B});return;}
 var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);g.line(X,Y,X+r,Y,{c:C.L});g.line(X,Y,x,y);g.poly([[X,Y]].concat(Array.apply(0,Array(20)).map(function(_,i){var b=(a%(2*g.PI))*i/19;return [X+38*Math.cos(b),Y-38*Math.sin(b)];})),{f:'#ffe9c4',c:0});if(s===3){g.circ(X,Y,r,{a:-Math.max(0,a-w),b:-a,ccw:true,c:C.O,w:6});g.arr(x,y,-70*Math.sin(a),-70*Math.cos(a),C.B,1,'v');g.pop(380,80,'1秒で進む弧＝rω',g.k(3,1),{c:C.O});}else{g.pop(380,80,'1秒に回る角＝ω',g.k(2,1),{});g.txt(380,130,g.t.toFixed(1)+' 秒',{z:18});}g.ball(x,y,11);}});
A('C2',{t:'周期と回転数　1周にかかる時間',sc:[
 ['1周するのにかかる時間を、|周期Tといいます。','$T\\;[\\mathrm{s}]$'],
 ['1周は、2πラジアン。|角速度ωで割れば、|周期がわかりますね。','$T=\\dfrac{2\\pi}{\\omega}$'],
 ['1秒間に回る回数を、|回転数fといいます。|周期とは、逆数の関係です。','$f=\\dfrac{1}{T}$'],
 ['速さは、|円周の長さを、周期で割っても、出せます。','$v=\\dfrac{2\\pi r}{T}=r\\omega$'],
 '「1分間に30回転」なら、|60秒を30で割って、|周期は2秒。まず、周期に直しましょう。'],
draw:function(g){var C=g.C,s=g.s,X=170,Y=155,r=100,T=s===2?.5:2.4,a=2*g.PI*g.t/T,f=(g.t/T)%1;turn(g,X,Y,r);g.line(X,Y,X+r,Y,{c:C.L});g.circ(X,Y,r,{a:0,b:-2*g.PI*f,ccw:true,c:C.O,w:5});var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);g.line(X,Y,x,y);g.ball(x,y,11);
 if(s===0||s===1||s===3){g.circ(385,110,46,{f:'#fff'});g.line(385,110,385+38*Math.sin(2*g.PI*f),110-38*Math.cos(2*g.PI*f),{c:C.R,w:3});g.txt(385,176,s===1?'1周＝2π rad':s===3?'円周 2πr ÷ T':'1周で T 秒',{k:s===1?g.k(1,0):s===3?g.k(3,1):1});if(s===3)g.arr(x,y,-60*Math.sin(a),-60*Math.cos(a),C.B,1,'v');}
 if(s===2){g.txt(385,90,'1秒に',{});g.txt(385,125,Math.floor(Math.min(1,g.t%1.6)/T+.001)+' 回転',{z:26,c:C.O});g.pop(385,185,'T＝0.5秒 → f＝2 Hz',g.k(2,2),{});}if(s===4)g.pop(380,120,'60秒 ÷ 30回\n＝ 周期 2秒',g.k(4,1),{c:C.O,z:18});}});
A('C4',{t:'糸につないで回す　張力が向心力',sc:[
 'なめらかな台の上で、おもりを糸につないで回します。上から見た図です。',
 ['おもりを、中心に引いているのは、|糸の張力。|これが、向心力です。','$m\\dfrac{v^2}{r}=S$'],
 '速く回すと、|必要な向心力が、|どんどん大きくなります。',
 'そして、糸が出せる限界をこえると、|切れてしまいます。',
 '切れたあとは、|そのときの速度の向き、|接線の方向に、まっすぐ進みます。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=155,r=95,w=s===2?1.4+1.6*g.k(2,0,4):s>=3?3:1.8,a=s===2?1.4*g.t+.8*Math.pow(Math.min(g.t,4),2)/4*1.0+(g.t>4?1.6*(g.t-4):0):w*g.t,F=s===2?26+62*Math.pow(g.k(2,0,4),2):s===3?88:40;turn(g,X,Y,r,{f:'#fbf7ee'});
 var cut=s===4?1e-9+Math.max(0,(g.t%3.2)-.9):s===3?Math.max(0,g.since(3,1)):0,ac=s===4?2.4:0;if(s===4)a=2.4-w*Math.max(0,.9-g.t%3.2);if(s===3&&cut>0)a=w*(g.t-cut);
 var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);if(cut>1e-6){var d=cut*(s===4?80:130);g.line(X,Y,X+.5*(x-X),Y+.5*(y-Y));g.line(x,y,x-200*Math.sin(a),y-200*Math.cos(a),{dash:1,c:C.B,w:1.4});x-=d*Math.sin(a);y-=d*Math.cos(a);g.arr(x,y,-54*Math.sin(a),-54*Math.cos(a),C.B,1,'v');}
 else{g.line(X,Y,x,y);g.arr(x,y,-54*Math.sin(a),-54*Math.cos(a),C.B,1,'v');if(s)g.arr(x,y,-F*Math.cos(a),F*Math.sin(a),C.P,s===1?g.k(1,1):1,'S');}g.ball(x,y,12);
 if(s===1)g.pop(385,80,'張力＝向心力',g.k(1,2),{});if(s===2)g.pop(385,80,'速いほど 強く引く',g.k(2,1),{});if(s===3)g.pop(385,80,'プツン！',g.k(3,1),{c:C.R});if(s===4)g.pop(385,80,'接線の方向へ まっすぐ',g.k(4,2),{c:C.B});}});
A('C5',{t:'ばねで回す　半径はどこからどこまで？',sc:[
 'ばねの先に、おもりをつけて、回します。|回すと、ばねがのびますね。',
 ['ばねが、もどろうとする力、kx。|これが、向心力です。','$mr\\omega^2=kx$'],
 ['気をつけたいのは、半径です。|半径rは、|自然の長さと、のびを、足したもの。のびだけでは、ありません。','$r=\\ell_0+x$'],
 '速く回すほど、|ばねは、大きくのびて、|円も、大きくなっていきます。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=152,l0=55,k=s===0?g.k(0,1,1.4):s===3?g.k(3,0,4):1,e=s===3?18+48*k:38*k,r=l0+e,a=s===3?1.5*g.t+k*g.t*.6:s===2?.35:(s===0?1.8*Math.max(0,g.since(0,1)-.2):1.8*g.t),x=X+r*Math.cos(a),y=Y-r*Math.sin(a);turn(g,X,Y,r);g.circ(X,Y,l0,{c:C.L,w:1.4});g.spring(X,Y,x,y,{n:7,a:7});if(s===1||s===3)g.arr(x,y,-(e+14)*Math.cos(a),(e+14)*Math.sin(a),C.P,s===1?g.k(1,0):1,s===1?'kx':'');g.ball(x,y,12);
 if(s===2){var nx=-Math.sin(a)*1,ny=-Math.cos(a),q=30;function p(R,o){return [X+R*Math.cos(a)+Math.sin(a)*o,Y-R*Math.sin(a)+Math.cos(a)*o];}var A1=p(0,24),B1=p(l0,24),C1=p(r,24),D1=p(0,58),E1=p(r,58);g.dim(A1[0],A1[1],B1[0],B1[1],'ℓ₀',g.k(2,2),{ly:14});g.dim(B1[0],B1[1],C1[0],C1[1],'x',g.k(2,2),{ly:14,c:C.O});g.dim(D1[0],D1[1],E1[0],E1[1],'r',g.k(2,1),{ly:16,c:C.R});g.pop(385,80,'r＝ℓ₀＋x',g.k(2,2),{c:C.R,z:18});}
 if(s===0){g.txt(385,60,'細い円：自然の長さ',{z:13,c:C.S});}if(s===1)g.pop(385,80,'弾性力＝向心力',g.k(1,1),{});if(s===3)g.pop(385,80,'速いほど よくのびる',g.k(3,1),{c:C.O});}});
A('C6',{t:'回転台の上の物体　いつすべりだす？',sc:[
 '回る円盤の上に、物体をのせます。|いっしょに回っていますね。',
 ['中心に引いているのは、何でしょう？|さわっているのは、円盤だけ。|そう、静止摩擦力です。','$mr\\omega^2=F$'],
 '回転を速くすると、|必要な向心力が、大きくなります。',
 ['それが、最大摩擦力をこえると、|支えきれずに、|すべりだします。','$mr\\omega^2=\\mu mg$'],
 ['質量mは消えて、|すべりだす角速度は、これだけ。|外側に置いた物のほうが、先にすべります。','$\\omega=\\sqrt{\\dfrac{\\mu g}{r}}$']],
draw:function(g){var C=g.C,s=g.s,X=190,Y=150,R=125,e=.62,w=s===2?1+1.5*g.k(2,0,3.5):s>=3?2.4:1.2,a=s===2?g.t+.75*Math.pow(Math.min(g.t,3.5),2)/3.5+(g.t>3.5?1.5*(g.t-3.5):0):w*g.t;function P(r,b){return [X+r*Math.cos(b),Y-r*e*Math.sin(b)];}
 g.c.save();g.c.beginPath();g.c.ellipse(X,Y+10,R,R*e,0,0,7);g.c.fillStyle='#b8c2d0';g.c.fill();g.c.beginPath();g.c.ellipse(X,Y,R,R*e,0,0,7);g.c.fillStyle='#eef2f8';g.c.fill();g.c.strokeStyle='#223';g.c.lineWidth=2;g.c.stroke();g.c.restore();for(var i=0;i<6;i++){var b=a+i*g.PI/3,p=P(R,b);g.line(X,Y,p[0],p[1],{c:'#d3dae5',w:1.4});}g.circ(X,Y,3.5,{f:C.K});
 function ob(r,b,f,sl){var p=P(r,b);g.box(p[0],p[1]+8,28,22,'',{f:f});return p;}
 if(s===4){[[45,0],[95,.9]].forEach(function(q,i){var t=g.t%4,r=q[0],b=a+q[1];if(i&&t>1.6){var u=t-1.6;var bb=w*(g.t-u)+q[1];r=95;var x0=P(r,bb),dx=-Math.sin(bb)*r*w*u*.6+Math.cos(bb)*20*u,dy=-Math.cos(bb)*r*e*w*u*.6-Math.sin(bb)*12*u;g.box(x0[0]+dx,x0[1]+dy+8,28,22,'');}else ob(r,b,i?C.BX:C.BX2);});g.pop(385,70,'外側が 先にすべる',g.k(4,2),{c:C.R});return;}
 var r=88,sl=s===3?g.since(3,2):0,b=sl>0?w*(g.t-sl):a,p;if(sl>0){var u=sl%3,x0=P(r,b);p=[x0[0]-Math.sin(b)*150*u,x0[1]-Math.cos(b)*150*e*u];g.box(p[0],p[1]+8,28,22,'');}else{p=ob(r,b);var F=(s===2?26+34*g.k(2,0,3.5):s===3?60:32),L=Math.hypot(p[0]-X,p[1]-Y);if(s)g.arr(p[0],p[1]+7,(X-p[0])/L*F,(Y-p[1])/L*F,C.P,s===1?g.k(1,2):1,'F');}
 if(s===1)g.pop(385,70,'静止摩擦力＝向心力',g.k(1,2),{});if(s===2)g.pop(385,70,'摩擦力も大きくなる',g.k(2,1),{});if(s===3)g.pop(385,70,sl>0?'限界をこえて すべった！':'限界は μmg',g.k(3,0),{c:C.R});}});
A('C8',{t:'円すい面の内側を回る球・カーブの傾き',sc:[
 'なめらかな、すりばちの内側を、小球が、同じ高さで回っています。',
 '球にはたらく力は、2つ。|重力mgと、|面からの垂直抗力Nです。',
 'Nは、ななめ上を向いていますね。|縦の成分が、mgとつりあい、|横の成分が、向心力になります。',
 ['縦と横、2つの式を立てて、|割り算すると、|速さは、高さhだけで決まります。','$v=\\sqrt{gh}$'],
 ['カーブの道路が、かたむいているのも、同じ理由です。|垂直抗力の横成分が、曲がるのを助けてくれるのです。','$\\tan\\theta=\\dfrac{v^2}{gr}$']],
draw:function(g){var C=g.C,s=g.s;if(s===4){var P=g.slope(110,235,250,22),c=P(130,0),n=P.n,u=P.u,q=P(130,22);g.at(q[0],q[1],-g.rad(22),function(){g.rect(-30,-16,60,26,{f:'#b9cbe0'});g.rect(-22,-34,44,20,{f:'#dfeaf6'});g.rect(-30,8,12,14,{f:'#445'});g.rect(18,8,12,14,{f:'#445'});});g.arr(q[0],q[1],n[0]*92,n[1]*92,C.G,1,'N',{a:'r'});g.arr(q[0],q[1],n[0]*92,0,C.O,g.k(4,1),'向心力',{w:5,a:'r',ly:14,lx:20});g.arr(q[0],q[1],0,85,C.P,1,'mg');g.txt(70,130,'← カーブの中心',{z:14,c:C.S});return;}
 var X=200,B=275,H=170,h=120,w=1.9,a=s===0||s===3?w*g.t:0;g.line(X,B,X-H,B-H,{w:2.6});g.line(X,B,X+H,B-H,{w:2.6});g.c.save();g.c.strokeStyle='#223';g.c.lineWidth=2;g.c.beginPath();g.c.ellipse(X,B-H,H,26,0,0,7);g.c.stroke();g.c.setLineDash([5,4]);g.c.strokeStyle='#8a94a6';g.c.beginPath();g.c.ellipse(X,B-h,h,18,0,0,7);g.c.stroke();g.c.restore();
 var x=X+(h-14)*Math.cos(a),y=B-h-0-18*Math.sin(a)*.9;g.dim(X,B,X,B-h,'h',s===3||s===0?1:.4,{lx:-14});if(s===1||s===2){var N=88;g.ball(x,y,12);g.arr(x,y,0,62,C.P,s===1?g.k(1,1):1,'mg');g.arr(x,y,-62,-62,C.G,s===1?g.k(1,2):1,'N',{a:'r'});if(s===2){g.arr(x,y,0,-62,C.O,g.k(2,1),'',{w:4,dash:1});g.arr(x,y,-62,0,C.R,g.k(2,2),'向心力',{w:5,a:'r',lx:-10});g.pop(410,60,'縦：つりあい',g.k(2,1),{c:C.O});g.pop(410,110,'横：向心力',g.k(2,2),{c:C.R});}}else{g.ball(x,y,12);}
 if(s===3)g.pop(400,70,'v は h だけで決まる',g.k(3,2),{c:C.B});}});
A('C9',{t:'床の上の円すい振り子　浮き上がるのはいつ？',sc:[
 '円すい振り子のおもりが、床の上を回っています。',
 'はたらく力は3つ。|重力mg、|張力S、|床からの垂直抗力Nです。',
 ['横は、張力の水平成分が、向心力。','$mr\\omega^2=S\\sin\\theta$'],
 ['縦は、つりあい。|上向きは、2つありますね。','$S\\cos\\theta+N=mg$'],
 '速く回すと、|張力Sが大きくなり、|そのぶん、Nは小さくなっていきます。',
 ['Nが0になった瞬間、|おもりは、床から浮き上がります。','$N=0\\;\\to\\;\\omega=\\sqrt{\\dfrac{g}{H}}$']],
draw:function(g){var C=g.C,s=g.s,X=190,Y=30,F=235,H=F-12-Y,r=120,up=s===5?g.k(5,1,2):0,th0=Math.atan(r/H),L=Math.hypot(r,H),th=th0+up*.17,R=L*Math.sin(th),y0=Y+L*Math.cos(th),st=s>=1&&s<=3,w=s===4?1.4+1.2*g.k(4,0,3.4):s===5?2.8:1.8,a=st?0:s===4?1.4*g.t+.6*Math.pow(Math.min(g.t,3.4),2)/3.4+(g.t>3.4?1.2*(g.t-3.4):0):w*g.t;g.ceil(130,250,Y-4);
 g.c.save();g.c.fillStyle='#eef2f7';g.c.beginPath();g.c.ellipse(X,F,175,36,0,0,7);g.c.fill();g.c.strokeStyle='#aab4c2';g.c.stroke();g.c.setLineDash([5,4]);g.c.beginPath();g.c.ellipse(X,y0+10*(1-up),R,24,0,0,7);g.c.stroke();g.c.restore();g.line(X,Y,X,F,{dash:1,c:C.S});var x=X+R*Math.cos(a),y=y0-24*Math.sin(a);g.line(X,Y,x,y);g.ball(x,y,12);g.ang(X,Y,44,-90,-90+th*180/g.PI*Math.cos(a),st?'θ':'',{k:st?1:0});
 var mg=70,Sv=s===4?g.lerp(24,66,g.k(4,0,3.4)):s===5?70:36,N=mg-Sv,Sh=Sv*Math.tan(th0);if(st||s===4){g.arr(x,y,0,mg,C.P,s===1?g.k(1,1):1,st?'mg':'');var ux=(X-x),uy=Y-y,q=Sv/Math.abs(uy);g.arr(x-0,y,ux*q,uy*q,C.O,s===1?g.k(1,2):1,st?'S':'',{a:'r',lx:-6});g.arr(x+7,y+12,0,-Math.max(N,1),C.G,s===1?g.k(1,3):1,st?'N':'');}
 if(s===2)g.arr(x,y,-Sh,0,C.R,g.k(2,0),'向心力',{w:5,a:'r',ly:14});if(s===3)g.pop(395,70,'上（S cosθ＋N）＝下（mg）',g.k(3,1),{c:C.G});if(s===4){g.bar(370,200,34,Sv*1.4,C.O,'S');g.bar(425,200,34,Math.max(1,N*1.4),C.G,'N');}if(s===5)g.pop(395,80,'N＝0 で 浮いた！',g.k(5,1),{c:C.G});}});
A('C10',{t:'縦の円運動　いちばん下の張力',sc:[
 'おもりを、横からはなして、ふらせます。|下に来るほど、速くなりますね。',
 ['まず、速さ。|落ちた高さhから、|力学的エネルギー保存で出します。','$mgh=\\frac12mv^2$'],
 ['次に、力。|いちばん下では、|上向きが、円の中心です。','$m\\dfrac{v^2}{l}=S-mg$'],
 ['だから、張力は、|重さmgと、向心力の、両方をひきうけます。|止まっているときより、大きいのです。','$S=mg+m\\dfrac{v^2}{l}$'],
 'ブランコの、いちばん下で、|体が重く感じるのも、このためです。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=30,l=190,p0=-g.rad(65),q=vert(5.2,p0,0,g.t%7.6),a=(s===2||s===3)?0:q[0],w=q[1];if(s===2||s===3)w=Math.sqrt(2*5.2*(1-Math.cos(p0)));var x=X+l*Math.sin(a),y=Y+l*Math.cos(a);g.ceil(130,250,Y);g.circ(X,Y,l,{a:g.PI/2+p0,b:g.PI/2-p0,c:C.S,dash:1,w:1.4});g.line(X,Y,x,y);if(s===1){var x0=X+l*Math.sin(p0),y0=Y+l*Math.cos(p0);g.circ(x0,y0,12,{dash:1,c:C.S});g.line(x0,y0,X+60,y0,{dash:1,c:C.S});g.dim(X+40,y0,X+40,Y+l,'h',g.k(1,1),{lx:14});}
 var v=w*26,S=60*(Math.cos(a)+w*w/5.2);if(s<=1||s===4)if(Math.abs(v)>6)g.arr(x,y,v*Math.cos(a),-v*Math.sin(a),C.B,1,'v');if(s>=2){g.arr(x,y,0,60,C.P,1,'mg');g.arr(x,y,-S*Math.sin(a),-S*Math.cos(a),C.O,1,s<4?'S':'',{});if(s===3){g.bar(350,235,36,60,'#f7b9d2','mg');g.bar(410,235,36,60,'#f7b9d2','S');g.rect(392,235-60-129*g.k(3,1),36,129*g.k(3,1),{f:KC});g.txt(410,110,'向心力',{z:12,k:g.k(3,1)});}}
 if(s===4){g.man(x,y+4,46,{});}else g.ball(x,y,13);if(s===2){g.harr(x-50,y,0,-46,C.R,g.k(2,2),'中心向き',{});g.pop(390,80,'S は mg より大きい！',g.k(2,2),{c:C.O});}if(s===4)g.pop(390,80,'下で いちばん強く引かれる',g.k(4,1),{c:C.O});if(s===1)g.pop(390,70,'① エネルギーで v',g.k(1,2),{c:C.B});}});
A('C11',{t:'1回転できる条件　頂上でぎりぎり',sc:[
 'いきおいよく回すと、|おもりは、1回転します。|でも、おそいと、途中で落ちてしまいます。',
 ['いちばん上では、|重力も張力も、|下向き。つまり、中心向きです。','$m\\dfrac{v^2}{r}=S+mg$'],
 ['ぎりぎりのときは、|張力Sが、ちょうど0。|重力だけで、円を回っています。','$m\\dfrac{v^2}{r}=mg\\;\\to\\;v=\\sqrt{gr}$'],
 ['エネルギー保存で、下までもどると、|いちばん下で必要な速さは、|こうなります。','$v_0=\\sqrt{5gr}$'],
 'バケツを、速く回すと、|さかさまになっても、|水がこぼれないのは、この条件をみたしているからです。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=150,r=100,q=6;turn(g,X,Y,r);if(s===1||s===2){var y=Y-r;g.line(X,Y,X,y,{c:s===2?C.S:C.K,dash:s===2?1:0});g.arr(X-26,y-4,-80,0,C.B,1,'v',{a:'r'});g.ball(X,y,12);g.arr(X+8,y,0,62,C.P,s===1?g.k(1,1):1,'mg');if(s===1)g.arr(X-8,y,0,40,C.O,g.k(1,1),'S',{a:'r',lx:-14});g.pop(385,80,s===1?'どちらも中心向き':'S＝0：重力だけで回る',s===1?g.k(1,2):g.k(2,1),{c:s===1?C.R:C.O});return;}
 if(s===0){var ok=g.k(0,2)<=0,t,z;if(ok){z=vert(q,0,6.2,g.t%7);}else{t=g.since(0,2)%3.4;/* 途中で落ちる：v0²=4gr相当 */var W0=Math.sqrt(4*q),n=0;while(n<700){var c=vert(q,0,W0,n*.005);if(c[1]*c[1]+q*Math.cos(c[0])<=0)break;n++;}var tc=n*.005;if(t<tc)z=vert(q,0,W0,t);else{c=vert(q,0,W0,tc);var u=t-tc,x0=X+r*Math.sin(c[0]),y0=Y+r*Math.cos(c[0]),vx=r*c[1]*Math.cos(c[0]),vy=-r*c[1]*Math.sin(c[0]);var x=x0+vx*u,yy=y0+vy*u+.5*q*r*u*u;if(yy<330){g.ball(x,yy,12);}g.pop(385,80,'たるんで 落ちた',1,{c:C.R});return;}}
  var x1=X+r*Math.sin(z[0]),y1=Y+r*Math.cos(z[0]);g.line(X,Y,x1,y1);g.arr(x1,y1,z[1]*11*Math.cos(z[0]),-z[1]*11*Math.sin(z[0]),C.B,1,'');g.ball(x1,y1,12);if(ok)g.pop(385,80,'1回転！',g.k(0,1),{c:C.B});return;}
 var W=s===3?Math.sqrt(5*q)+.012:6.6,z=vert(q,0,W,g.t%(s===3?5:7.5)),x=X+r*Math.sin(z[0]),y=Y+r*Math.cos(z[0]);g.line(X,Y,x,y);if(s===4){g.at(x,y,-z[0],function(){g.poly([[-15,-14],[15,-14],[11,16],[-11,16]],{f:'#dfe6ee',w:2});g.poly([[-13,-2],[13,-2],[11,15],[-11,15]],{f:'#6cb8ec',c:0});});g.pop(385,80,'水は こぼれない',g.k(4,2),{c:C.B});}else{g.arr(x,y,z[1]*11*Math.cos(z[0]),-z[1]*11*Math.sin(z[0]),C.B,1,'');g.ball(x,y,12);g.pop(385,70,'上：√(gr)',g.k(3,0),{c:C.O});g.pop(385,230,'下：√(5gr)',g.k(3,2),{c:C.B});}}});
A('C12',{t:'ジェットコースター　どこからスタートすれば回れる？',sc:[
 '坂の上から、すべらせて、ループを1周させます。',
 '低すぎると、|とちゅうで、はなれて、落ちてしまいます。',
 ['頂上の高さは、半径の2倍、2r。|頂上での速さは、エネルギー保存で出します。','$mgh=mg\\cdot2r+\\frac12mv^2$'],
 ['頂上を通れる条件は、|さっきと同じ。|vは、[√gr=>ルートジーアール]以上です。','$v\\ge\\sqrt{gr}$'],
 ['2つを合わせると、|スタートの高さは、|半径の2.5倍以上。ループと同じ高さでは、足りないのです。','$h\\ge\\frac52r$']],
draw:function(g){var C=g.C,s=g.s,F=265,r=62,X=300,Y=F-r,G=260,h=s===1?1.75*r:s===4?2.62*r:2.9*r,x0=40,x1=190;/* 坂 */function sl(u){return [x0+(x1-x0)*u,F-h*Math.pow(1-u,2)*(1)];}var p=[];for(var i=0;i<=24;i++)p.push(sl(i/24));g.poly(p.concat([[x0,F]]),{f:'#eef1f5',c:0});g.path(p,{w:3});g.line(x1,F,460,F,{w:3});g.circ(X,Y,r,{w:3});g.dim(x0-14,F,x0-14,F-h,s===4?'{5/2}r':'h',1,{lx:s===4?-12:-10});
 var key='c12'+h,m=MEM[key];if(!m){m=[];var st=0,u=.02,th=0,x=0,y=0,vx=0,vy=0,xx=x1,dt=.01;for(i=0;i<900;i++){if(st===0){var a=sl(u),v=Math.sqrt(2*G*Math.max(.4,a[1]-(F-h))),d=sl(u+.001),ds=Math.hypot(d[0]-a[0],d[1]-a[1])/.001;u+=v*dt/ds;x=a[0];y=a[1]-9;if(u>=1){st=1;xx=x1;}}else if(st===1){v=Math.sqrt(2*G*h);xx+=v*dt;x=xx;y=F-9;if(xx>=X){st=2;th=0;}}else if(st===2){v=Math.sqrt(Math.max(0,2*G*(h-r*(1-Math.cos(th)))));th+=v/r*dt;x=X+(r-9)*Math.sin(th);y=Y+(r-9)*Math.cos(th);if(v*v/r+G*Math.cos(th)<0){st=4;vx=v*Math.cos(th);vy=-v*Math.sin(th);}if(th>=2*Math.PI){st=3;xx=X;}}else if(st===3){xx+=v*dt;x=xx;y=F-9;}else{x+=vx*dt;y+=vy*dt;vy+=G*dt;if(y>F-9){y=F-9;vy=0;vx*=.9;}var dd=Math.hypot(x-X,y-Y);if(dd>r-9&&y<F-12){x=X+(x-X)*(r-9)/dd;y=Y+(y-Y)*(r-9)/dd;}}m.push([x,y,st,th]);}MEM[key]=m;}
 var z=m[Math.min(m.length-1,Math.round((g.t%5)*100))];if(s===2||s===3){for(i=0;i<m.length;i++)if(m[i][3]>=Math.PI){z=m[i];break;}}if(z[0]<470)g.ball(z[0],z[1],9);
 if(s===2){g.dim(400,F,400,F-2*r,'2r',g.k(2,0),{lx:16});g.line(X,F-2*r,410,F-2*r,{dash:1,c:C.S});g.arr(z[0],z[1],-60,0,C.B,g.k(2,1),'v',{a:'r'});}if(s===3){g.arr(z[0],z[1],-60,0,C.B,1,'v',{a:'r'});g.arr(z[0],z[1],0,46,C.P,1,'mg');g.pop(330,50,'v ≧ √(gr)',g.k(3,2),{c:C.R,z:18});}if(s===1)g.pop(320,50,'低いと 落ちる',g.k(1,1),{c:C.R});if(s===4){g.line(x0,F-2*r,430,F-2*r,{dash:1,c:C.S});g.pop(320,50,'2.5倍で ぎりぎり',g.k(4,1),{c:C.R});}}});
A('C13',{t:'面から、はなれる瞬間をさがす',sc:[
 'いきおいが足りないと、物体は、とちゅうで面から、はなれます。どこで、はなれるのでしょう？',
 'のぼるにつれて、|おそくなり、|面からの力Nも、小さくなっていきます。',
 ['中心より上では、重力の一部が、|中心向きに、はたらきます。|[mg sinα=>エムジーサインアルファ]です。','$m\\dfrac{v^2}{r}=N+mg\\sin\\alpha$'],
 ['はなれるのは、|Nが、ちょうど0になった所です。','$N=0$'],
 ['あとは、エネルギー保存の式と、|組み合わせて、|角度を求めます。','$v^2=v_0^2-2gr(1+\\sin\\alpha)$']],
draw:function(g){var C=g.C,s=g.s,X=200,Y=140,r=110,q=5,W0=Math.sqrt(3.55*q),n=0;while(n<900){var c=vert(q,0,W0,n*.005);if(c[1]*c[1]+q*Math.cos(c[0])<=0)break;n++;}var tc=n*.005,t=s===1?Math.min(g.t%4.4,tc):s===2?tc-.12:s>=3?tc:g.t%4;g.circ(X,Y,r+11,{a:-g.PI/2,b:g.PI/2,w:3});g.line(60,Y+r+11,X,Y+r+11,{w:3});g.line(X,Y,X+r+11,Y,{dash:1,c:C.S});g.circ(X,Y,3.5,{f:C.K});g.txt(X-14,Y,'O',{});
 var z=vert(q,0,W0,Math.min(t,tc)),x=X+r*Math.sin(z[0]),y=Y+r*Math.cos(z[0]),N=(z[1]*z[1]+q*Math.cos(z[0]))*9;if(t>tc){var u=t-tc,vx=r*z[1]*Math.cos(z[0]),vy=-r*z[1]*Math.sin(z[0]);x+=vx*u;y=Math.min(Y+r,y+vy*u+.5*q*r*u*u);}
 if(t<=tc&&s!==0){if(N>2)g.arr(x,y,-N*Math.sin(z[0]),-N*Math.cos(z[0]),C.G,1,'N',{a:'r'});}
 if(s>=2){g.line(X,Y,x,y,{dash:1,c:C.S});g.arr(x,y,0,60,C.P,1,'mg');var al=z[0]-g.PI/2;g.ang(X,Y,34,0,al*180/g.PI,'α');if(s===2)g.arr(x,y,-60*Math.sin(al)*Math.sin(z[0]),-60*Math.sin(al)*Math.cos(z[0]),C.O,g.k(2,1),'mg sinα',{w:5,a:'r',lx:-6,ly:14});}
 if(s===1)g.arr(x,y,z[1]*14*Math.cos(z[0]),-z[1]*14*Math.sin(z[0]),C.B,1,'v');g.ball(x,y,11);if(s===0&&t>tc)g.pop(400,60,'はなれた！',1,{c:C.R});if(s===1)g.pop(400,250,'N がだんだん小さく',g.k(1,2),{c:C.G});if(s===3)g.pop(400,60,'N＝0 の所',g.k(3,1),{c:C.R,tx:x+10,ty:y});if(s===4){g.dim(X+150,Y+r,X+150,y,'r＋r sinα',g.k(4,0),{lx:46});g.pop(380,50,'エネルギー保存と 連立',g.k(4,1),{c:C.B});}}});
A('C14',{t:'慣性力　電車の中で感じる力の正体',sc:[
 '電車が、急に発車すると、|つり革が、後ろにかたむきます。体も、後ろに引かれる感じがしますね。',
 ['加速する乗り物の中では、|加速度と逆向きに、|慣性力ma が、はたらくように見えます。','$F=ma\\;(\\text{加速度と逆向き})$'],
 ['慣性力を入れれば、|中の人は、|つりあいの式で考えられます。','$\\tan\\theta=\\dfrac{a}{g}$'],
 'エレベーターが、上に加速すると、|慣性力は下向き。|体が、重く感じます。',
 '下に加速すると、|慣性力は上向き。|ふわっと軽く感じるのは、このためです。',
 '同じ速さで動いているときは、|慣性力は、はたらきません。|加速しているときだけ、ですよ。'],
draw:function(g){var C=g.C,s=g.s;if(s===3||s===4){var up=s===3,t=Math.min(g.t%3.2,2.4),y=(up?200-20*t*t:85+20*t*t)*1;g.rect(100,10,150,280,{f:'#f3f5f8',c:C.L});g.line(175,10,175,y-65,{w:3});g.rect(112,y-65,126,135,{f:'#fff',w:2.6});g.man(175,y+68,84,{});g.arr(170,y+26,0,42,C.P,1,'mg',{a:'r',lx:-14});g.arr(188,y+26,0,up?34:-34,C.G,g.k(s,1),'ma');g.harr(280,150,0,up?-56:56,C.B,g.k(s,0),'a');g.pop(385,90,up?'重く感じる':'軽く感じる',g.k(s,2),{c:up?C.R:C.B});return;}
 var X=240,ac=s!==5,th=s===0?-.42*g.k(0,1,1):ac?-.42:0;for(var i=0;i<9;i++){var tx=((i*64-(ac?20*Math.pow(g.t%5+1.2,2):g.t*150))%576+576)%576-40;g.line(tx,205,tx,262,{c:'#cdb89a',w:4});g.circ(tx,200,14,{f:'#cfe6c4',c:0});}g.rect(80,38,320,200,{f:'#fffdf4',w:3});g.rect(100,60,80,60,{f:'#dcedf8',w:1.4});g.rect(300,60,80,60,{f:'#dcedf8',w:1.4});[130,190,290,350].forEach(function(x){g.circ(x,250,13,{f:'#667'});});g.line(0,264,480,264);if(ac)g.harr(408,120,50,0,C.B,s===0?g.k(0,0):1,'a');
 var L=105,x=X+L*Math.sin(th),y=40+L*Math.cos(th);g.line(X,40,X,150,{dash:1,c:C.S});g.line(X,40,x,y);g.ball(x,y,13);g.man(330,234,80,{});
 if(s===1||s===2){g.arr(x,y,-62*Math.tan(.42)*1.0-10*0,0,C.G,s===1?g.k(1,2):1,'ma',{a:'r'});if(s===2){g.arr(x,y,0,62,C.P,1,'mg');g.arr(x,y,68*Math.sin(.42),-68*Math.cos(.42),C.O,1,'S');g.ang(X,40,50,-90-24,-90,'θ');}g.pop(150,22,s===1?'慣性力：加速度と逆向き':'3つの力が つりあう',s===1?g.k(1,1):g.k(2,2),{c:C.G});}if(s===5)g.pop(150,22,'等速なら 慣性力なし',g.k(5,1),{c:C.B});}});
A('C15',{t:'動く斜面の上の物体　いっしょに加速して見る',sc:[
 '斜面のついた台を、横に加速させます。|うまい加速度だと、|物体は、すべり落ちません。',
 '台に乗って、見てみましょう。|物体には、|台の加速度と逆向きに、慣性力maがはたらきます。',
 ['重力の、すべり落ちる成分と、|慣性力の、のぼる成分が、|つりあえば、止まって見えます。','$mg\\sin\\theta=ma\\cos\\theta$'],
 ['cosθで割ると、|ちょうどよい加速度が、わかります。','$a=g\\tan\\theta$'],
 '加速度が、それより大きいと、|物体は、斜面をのぼっていきます。|小さいと、すべり落ちます。'],
draw:function(g){var C=g.C,s=g.s,deg=30,th=g.rad(deg),X0=s===0?20+acc0(g.t):90,big=s===4;function acc0(t){t=Math.min(t%3,2.4);return 26*t*t;}var S=130,m=0;if(s===4){m=(g.k(4,2)>0?-Math.min(80,18*Math.pow(g.since(4,2)%2.6,2)):Math.min(110,22*Math.pow(g.t%2.6,2)));}
 if(s>0)for(var i=0;i<10;i++){var u=((i*56-14*Math.pow(g.t%6+1,2))%560+560)%560-30;g.line(u,272,u+20,272,{c:C.L,w:3});}g.floor(0,480,255);var P=g.slope(X0,255,250,deg),c=P.box(S+m,42,32,''),b=P(S+m,0);g.harr(X0+225,205,s===4&&g.k(4,2)>0?30:s===4?84:54,0,C.B,1,'a');
 var mg=70,q=mg*Math.tan(th);if(s===1||s===2){g.arr(c[0],c[1],0,mg,C.P,1,'mg');g.arr(c[0],c[1],-q,0,C.G,s===1?g.k(1,2):1,'',{});g.txt(c[0]-q-20,c[1],'ma',{c:C.G,k:s===1?g.k(1,2):1});if(s===1)g.arr(b[0],b[1],P.n[0]*mg/Math.cos(th),P.n[1]*mg/Math.cos(th),C.O,1,'N',{a:'r'});}
 if(s===1)g.pop(360,60,'慣性力は 逆向き',g.k(1,2),{c:C.G});if(s===2){var k=mg*Math.sin(th);g.arr(b[0],b[1],-P.u[0]*k,-P.u[1]*k,C.P,g.k(2,0),'',{w:5});g.arr(b[0],b[1],P.u[0]*k,P.u[1]*k,C.G,g.k(2,1),'',{w:5});g.pop(360,60,'斜面にそって つりあい',g.k(2,2),{c:C.O});}if(s===0)g.pop(340,60,'落ちない！',g.k(0,2),{c:C.B});if(s===3)g.pop(340,60,'a＝g tanθ',g.k(3,1),{c:C.B,z:20});if(s===4)g.pop(340,50,g.k(4,2)>0?'加速が小さい → すべり落ちる':'加速が大きい → のぼる',g.k(4,1),{c:C.R});}});
A('C16',{t:'遠心力　回っている人だけが感じる力',sc:[
 'まず、地上から見てみましょう。|物体を引いているのは、|中心向きの張力だけ。これが向心力です。',
 '今度は、いっしょに回って見ます。|すると、物体は、止まって見えますね。',
 ['止まって見えるのに、張力だけでは、変です。|そこで、外向きに、|遠心力を考えます。','$F=mr\\omega^2=m\\dfrac{v^2}{r}$'],
 '遠心力は、回る人から見たときだけの、力です。|地上から見る式に、入れては、いけません。',
 ['遊園地の、回る円筒では、|壁に押しつけられて、|床がなくなっても、落ちません。摩擦力が、支えてくれるのです。','$\\mu N\\ge mg\\;(N=mr\\omega^2)$']],
draw:function(g){var C=g.C,s=g.s;if(s===4){var X=200,k=g.k(4,2,1.2);g.rect(80,60,16,180,{f:'#b8c2d0'});g.rect(304,60,16,180,{f:'#b8c2d0'});g.c.save();g.c.strokeStyle='#223';g.c.lineWidth=2;g.c.beginPath();g.c.ellipse(X,60,120,18,0,0,7);g.c.stroke();g.c.restore();g.rect(96,215+50*k,208,8,{f:'#d9c3a0'});for(var i=0;i<8;i++){var u=Math.sin(g.T*3+i*g.PI/4);if(Math.cos(g.T*3+i*g.PI/4)>0)g.line(X+104*u,72,X+104*u,205,{c:'#dde3ec',w:2});}g.man(284,212,84,{});g.arr(286,160,54,0,C.G,g.k(4,1),'遠心力',{});g.arr(304,176,-46,0,C.B,g.k(4,1),'N',{a:'r'});g.arr(284,168,0,58,C.P,1,'mg',{a:'r',lx:-12});g.arr(300,212,0,-58,C.O,g.k(4,2),'摩擦力',{a:'l',lx:14,ly:-6});g.harr(X-30,30,60,0,C.S,1,'');return;}
 var X=170,Y=155,r=95,rot=s===1||s===2,a=rot?.35:1.6*g.t,sw=s===3&&g.since(3,1)>0;turn(g,X,Y,r,{f:'#f5f8fc'});if(rot)for(var i=0;i<8;i++){var b=-1.6*g.t+i*g.PI/4;g.circ(X+130*Math.cos(b),Y-130*Math.sin(b),5,{f:'#b9d8ae',c:0});}else for(i=0;i<8;i++){b=i*g.PI/4;g.circ(X+130*Math.cos(b),Y-130*Math.sin(b),5,{f:'#b9d8ae',c:0});}
 var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);g.line(X,Y,x,y);g.arr(x,y,-54*Math.cos(a),54*Math.sin(a),C.P,s===0?g.k(0,1):1,'S');if(!rot)g.arr(x,y,-50*Math.sin(a),-50*Math.cos(a),C.B,1,'v');if(s===2)g.arr(x,y,54*Math.cos(a),-54*Math.sin(a),C.G,g.k(2,2),'遠心力');if(s===3){g.alpha(g.k(3,1)*.8,function(){g.arr(x,y,40*Math.cos(a),-40*Math.sin(a),C.G,1,'',{dash:1});var ex=x+30*Math.cos(a),ey=y-30*Math.sin(a);g.line(ex-9,ey-9,ex+9,ey+9,{c:C.R,w:4});g.line(ex+9,ey-9,ex-9,ey+9,{c:C.R,w:4});});}g.ball(x,y,12);
 g.pop(395,60,rot?'いっしょに回る人の目':'地上の人の目',1,{c:C.B});if(s===0)g.pop(395,120,'中心向きの力だけ',g.k(0,2),{});if(s===1)g.pop(395,120,'まわりの景色が 回る',g.k(1,1),{c:C.S});if(s===2)g.pop(395,120,'つりあって見える',g.k(2,2),{c:C.G});if(s===3)g.pop(395,120,'遠心力は 入れない！',g.k(3,1),{c:C.R});}});
})();
