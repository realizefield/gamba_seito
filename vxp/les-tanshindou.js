/* 単振動 S */
(function(){var A=VXP.add;
A('S11',{t:'単振り子　おもりを戻す力はどれ？',sc:[
 '糸におもりをつけて、小さく振らせます。|行ったり来たり、同じリズムをくり返しますね。|どんな力が、おもりを戻しているのでしょう？',
 'おもりにはたらく力は、2つだけです。|下向きの重力mgと、|糸の方向の張力Sです。',
 '重力を、|糸の方向と、|おもりが動く方向の、2つに分けます。',
 ['糸の方向の力は、おもりを動かしません。|おもりを動かすのは、[mg sinθ=>エムジー サインシータ]です。|いつも、真ん中へ戻す向きにはたらきます。','$F=-mg\\sin\\theta$'],
 ['ふれが小さいときは、|sinθは、ほぼ{x/l}になります。|つまり、戻す力は、ずれ[x=>エックス]に比例します。これは、単振動の条件です。','$F\\fallingdotseq-\\dfrac{mg}{l}x\\quad\\Rightarrow\\quad K=\\dfrac{mg}{l}$'],
 ['周期の式に入れると、|質量mが消えます。|だから、重いおもりでも、軽いおもりでも、周期は同じです。','$T=2\\pi\\sqrt{\\dfrac{m}{K}}=2\\pi\\sqrt{\\dfrac{l}{g}}$'],
 ['周期を変えるのは、糸の長さです。|長さを4倍にすると、|周期は2倍になって、ゆっくり振れます。','$T=2\\pi\\sqrt{\\dfrac{l}{g}}$']],
draw:function(g){var C=g.C,s=g.s,w=2.4,T=g.T;
 function pen(x,y,l,th,r,f,o){var bx=x+l*Math.sin(th),by=y+l*Math.cos(th);g.line(x,y,bx,by,{w:1.8});g.circ(x,y,3,{f:C.K});g.ball(bx,by,r,{f:f});return [bx,by];}
 if(s<5){g.ceil(150,330,24);var th;
  if(s<1||g.since(1,0)<.01)th=.42*Math.cos(w*T);
  else{var fz=g.k(1,0,.8),a0=.42*Math.cos(w*Math.min(T,1e9));th=s>=4?.42*Math.cos(w*g.since(4,2)):g.lerp(a0,.42,fz);if(s===1||s===2||s===3)th=g.lerp(a0,.42,fz);if(s===4&&g.since(4,2)<=0)th=.42;}
  if(s===3)th=.42*Math.cos(w*Math.max(0,g.since(3,2)));
  var l=185,b=pen(240,24,l,th,14,'#8ec5f0');
  g.line(240,24,240,250,{dash:1,c:C.S,w:1.4});g.circ(240,24,l,{a:g.PI/2-.55,b:g.PI/2+.55,c:C.L,w:1.6});
  if(s===0)g.pop(380,120,'戻す力の正体は？',g.k(0,2),{c:C.B,tx:b[0]+12,ty:b[1]});
  var mg=70,ux=Math.sin(th),uy=Math.cos(th);
  if(s>=1&&s<4){g.arr(b[0],b[1],0,mg,C.P,g.k(1,1),'mg');if(s<3||s===3)g.arr(b[0],b[1],-ux*62,-uy*62,C.P,g.k(1,2),'S',{a:'r',lx:-6});}
  if(s>=2&&s<4){var k1=g.k(2,1),k2=g.k(2,2),n=mg*Math.cos(th),q=mg*Math.sin(th);
   g.arr(b[0],b[1],ux*n,uy*n,'#c78',s>2?1:k1,s===2?'mg cosθ':'',{w:2.4,dash:1,a:'l'});
   g.arr(b[0],b[1],-Math.cos(th)*q,Math.sin(th)*q,C.O,s>2?1:k2,s===2?'mg sinθ':'',{w:4.5,a:'r'});
   g.line(b[0],b[1]+mg,b[0]-Math.cos(th)*q,b[1]+Math.sin(th)*q,{dash:1,c:C.S,w:1.3,k:k2});
   if(Math.abs(th)>.12)g.ang(240,24,46,-90,-90+th*180/g.PI,'θ',{k:1});}
  if(s===3)g.pop(105,190,'戻す力　mg sinθ',g.k(3,1),{c:C.O,tx:b[0]-Math.cos(th)*mg*Math.sin(th),ty:b[1]+Math.sin(th)*mg*Math.sin(th)});
  if(s===4){g.arr(b[0],b[1],-Math.cos(th)*mg*Math.sin(th),Math.sin(th)*mg*Math.sin(th),C.O,1,'',{w:4.5});g.arr(240,262,b[0]-240,0,C.B,g.k(4,1),'');g.txt((240+b[0])/2,276,'ずれ x',{c:C.B,k:g.k(4,1)});g.txt(262,110,'l',{z:16});g.pop(95,120,'sinθ ≒ {x/l}',g.k(4,1),{c:C.B});g.pop(385,90,'ずれに比例 → 単振動',g.k(4,2),{c:C.O});}
 }else if(s===5){g.ceil(60,420,24);var a=.34*Math.cos(w*g.t);var p=pen(150,24,170,a,10,'#ffd08a'),q2=pen(330,24,170,a,22,'#9fb4c8');g.txt(150,238,'軽い',{});g.txt(330,238,'重い',{});g.pop(240,265,'周期は同じ',g.k(5,2),{c:C.B});if(g.k(5,1))g.pop(240,60,'m は消える',g.k(5,1));}
 else{g.ceil(60,420,24);var k=g.k(6,1),L2=g.lerp(55,220,k),w1=3.6,ts=g.since(6,1);var x=pen(140,24,55,.34*Math.cos(w1*g.t),13,'#8ec5f0');pen(330,24,L2,k>0?.34*Math.cos(w1/2*ts):.34*Math.cos(w1*g.t),13,'#ffd08a');g.txt(140,110,'長さ l',{});g.txt(400,140,'長さ 4l',{k:k});
  g.pop(140,170,'T',1,{c:C.B});g.pop(225,130,'2T（ゆっくり）',g.k(6,2),{c:C.B});}
}});
})();
(function(){var A=VXP.add,KC='#9fd0f5',UC='#ffd08a';
/* 円運動とその影（右のついたて） */
function shadow(g,X,Y,r,a,o){o=o||{};var C=g.C,W=o.W||330,x=X+r*Math.cos(a),y=Y-r*Math.sin(a);g.circ(X,Y,r,{c:C.S,dash:1,w:1.6});g.circ(X,Y,3,{f:C.K});g.line(W,Y-r-18,W,Y+r+18,{w:2.4});g.line(W-6,Y,W+6,Y);g.line(X,Y,x,y,{c:C.S});g.line(x,y,W,y,{dash:1,c:'#e6b800',w:2});g.ball(x,y,11);g.circ(W,y,9,{f:'#55617a'});return [x,y,W];}
A('S1',{t:'単振動は、円運動の影だった！',sc:[
 '円の上を回るボールに、横から光を当ててみましょう。|ついたてに、影がうつりますね。',
 '影は、まっすぐな線の上を、|行ったり来たり。|この動きが、単振動です。',
 '円の半径が、|単振動の振幅A。|1周の時間が、|そのまま周期Tになります。',
 ['影の高さxは、|半径Aに、[sin ωt=>サインオメガティー]をかけたものです。','$x=A\\sin\\omega t$'],
 'これから先、単振動でまよったら、|円にもどって考えましょう。|むずかしい計算は、いりません。'],
draw:function(g){var C=g.C,s=g.s,X=140,Y=150,r=90,a=s===3?Math.min(1.0,g.t*1.6):1.5*g.T;var p=shadow(g,X,Y,r,a);if(s===0){for(var i=0;i<4;i++)g.arr(6,70+i*52,30,0,'#e6b800',1,'',{w:3});g.pop(410,60,'影',g.k(0,1),{c:C.N,tx:p[2]+8,ty:p[1]});}
 if(s===1)g.pop(410,60,'影の動き＝単振動',g.k(1,2),{c:C.N});if(s===2){g.dim(350,Y,350,Y-r,'A',g.k(2,1),{lx:14,c:C.O});g.dim(X,Y,X+r,Y,'A',g.k(2,0),{ly:14,c:C.O});g.pop(410,240,'周期は同じ T',g.k(2,3),{});}
 if(s===3){g.ang(X,Y,34,0,a*180/g.PI,'ωt');g.line(X,Y,X+r,Y,{c:C.S});g.line(p[0],p[1],p[0],Y,{c:C.R,w:4,k:g.k(3,2)});g.dim(352,Y,352,p[1],'x',g.k(3,0),{lx:14,c:C.R});g.txt(X+20,Y-r*Math.sin(a)/2-24,'A',{c:C.O});}if(s===4)g.pop(410,60,'まよったら 円！',g.k(4,1),{c:C.R});}});
A('S2',{t:'単振動の速さと加速度も、影で見る',sc:[
 '回るボールの、速度の矢印にも、|光を当てます。|影の矢印が、単振動の速度です。',
 ['真ん中では、|矢印が、まっすぐ上を向くので、|影の速さは最大。','$v=A\\omega\\cos\\omega t$'],
 'はしでは、|矢印が、光と同じ向きになって、|影の長さは0。止まって見えます。',
 '次は、加速度。|円運動の加速度は、いつも中心向き。|その影が、単振動の加速度です。',
 ['影の加速度は、|はしで最大、真ん中で0。|いつも、振動の中心を向きます。','$a=-\\omega^2x$']],
draw:function(g){var C=g.C,s=g.s,X=140,Y=150,r=90,a=s===1?.0001+Math.max(-1.0,-1.0+Math.min(1,g.t*.7)):s===2?Math.min(g.PI/2,g.t*1.1):1.3*g.T;var p=shadow(g,X,Y,r,a),ac=s>=3;if(!ac){var L=66,vy=L*Math.cos(a);g.arr(p[0],p[1],-L*Math.sin(a),-vy,C.B,s===0?g.k(0,0):1,'v');if(Math.abs(vy)>4)g.arr(p[2],p[1],0,-vy,C.B,s===0?g.k(0,2):1,'v',{w:5});}
 else{var L=62;g.arr(p[0],p[1],-L*Math.cos(a),L*Math.sin(a),C.R,s===3?g.k(3,1):1,'a');if(Math.abs(Math.sin(a))>.08)g.arr(p[2],p[1],0,L*Math.sin(a),C.R,s===3?g.k(3,3):1,'a',{w:5});}
 var w={0:['影の矢印＝速度',g.k(0,2),C.B],1:['真ん中：速さ最大',g.k(1,2),C.B],2:['はし：速さ 0',g.k(2,2),C.B],3:['影の加速度',g.k(3,3),C.R],4:['いつも中心向き',g.k(4,2),C.R]}[s];g.pop(410,40,w[0],w[1],{c:w[2]});}});
A('S3',{t:'グラフのかき方　影を横にずらしていく',sc:[
 '影の動きを、時間とともに、|右にずらしながら、かいていきます。|すると、波の形のグラフができます。',
 '山の高さが、振幅A。|山から、次の山までが、周期Tです。',
 ['周期がわかれば、|角速度が出せます。','$\\omega=\\dfrac{2\\pi}{T}$'],
 '山や谷では、|グラフが平ら。|だから、速さは0です。',
 'xが0のところでは、|グラフが、いちばん急。|速さが、最大になっています。'],
draw:function(g){var C=g.C,s=g.s,Y=140,A=70,X=80,G=170,W=280,Tp=150,w=1.5,t=s===0?g.t%6.2:7.8,a=w*t,L=t*w/(2*g.PI)*Tp;if(L>W){L=W;a=W/Tp*2*g.PI;}g.circ(X,Y,A,{c:C.S,dash:1});if(s===0){g.line(X,Y,X+A*Math.cos(a),Y-A*Math.sin(a),{c:C.S});g.ball(X+A*Math.cos(a),Y-A*Math.sin(a),9);g.line(X+A*Math.cos(a),Y-A*Math.sin(a),G+L,Y-A*Math.sin(a),{dash:1,c:'#e6b800'});}
 g.arr(G,Y,W+18,0,C.K,1,'t',{w:1.6});g.arr(G,Y+A+20,0,-2*A-40,C.K,1,'x',{w:1.6,ly:-4});function f(x){return Y-A*Math.sin((x-G)/Tp*2*g.PI);}g.fn(f,G,G+Math.max(1,L),{c:C.B,w:3.4});if(s===0)g.circ(G+L,f(G+L),7,{f:'#55617a'});
 if(s===1||s===2){g.dim(G+Tp/4,Y,G+Tp/4,Y-A,'A',s===1?g.k(1,0):1,{lx:14,c:C.O});g.dim(G+Tp/4,Y-A-14,G+Tp*1.25,Y-A-14,'T',s===1?g.k(1,1):1,{ly:-13,c:C.R});if(s===2)g.pop(240,260,'T → ω ＝ 2π／T',g.k(2,1),{});}
 if(s===3){[.25,.75,1.25,1.75].forEach(function(q,i){var x=G+q*Tp;g.line(x-26,f(x),x+26,f(x),{c:C.R,w:4,k:g.k(3,1)});});g.pop(300,265,'平ら → 速さ 0',g.k(3,1),{c:C.R});}if(s===4){[.5,1,1.5].forEach(function(q){var x=G+q*Tp,m=(q*2%2?1:-1)*A*2*g.PI/Tp;g.line(x-16,Y-16*m,x+16,Y+16*m,{c:C.R,w:4,k:g.k(4,1)});});g.pop(300,265,'急 → 速さ最大',g.k(4,2),{c:C.R});}}});
A('S4',{t:'真ん中と、はし　速さと加速度をくらべよう',sc:[
 '物体が、振動しています。|速い所と、おそい所を、見つけてください。',
 '真ん中では、|速さが最大。|でも、加速度は0です。',
 'はしでは、|一瞬止まって、速さは0。|加速度は、最大になります。',
 ['途中の速さは、|円の図の直角三角形から、|三平方の定理で出せます。','$v=\\omega\\sqrt{A^2-x^2}$'],
 ['加速度は、もっと簡単。|変位xに、比例するだけです。','$|a|=\\omega^2x$']],
draw:function(g){var C=g.C,s=g.s,X=240,Y=s===3?70:150,A=150,w=2,a=s===1?0:s===2?g.PI/2:s===3?.85:w*g.t,x=X+A*Math.sin(a),v=Math.cos(a),ac=-Math.sin(a);if(s===3){g.at(0,0,0,function(){var CX=150,CY=165,R=100,b=.75;g.circ(CX,CY,R,{c:C.S,dash:1});g.poly([[CX,CY],[CX+R*Math.cos(b),CY-R*Math.sin(b)],[CX+R*Math.cos(b),CY]],{f:'#fff4d8',c:C.K,w:2});g.txt(CX+R*Math.cos(b)/2-12,CY-R*Math.sin(b)/2-14,'A',{c:C.O});g.txt(CX+R*Math.cos(b)+14,CY-R*Math.sin(b)/2,'x',{c:C.R});g.txt(CX+R*Math.cos(b)/2,CY+16,'√(A²－x²)',{c:C.B,k:g.k(3,1)});g.ball(CX+R*Math.cos(b),CY-R*Math.sin(b),10);g.arr(CX+R*Math.cos(b),CY-R*Math.sin(b),-60*Math.sin(b),-60*Math.cos(b),C.B,1,'Aω',{a:'m',ly:-10});g.arr(CX+R*Math.cos(b),CY-R*Math.sin(b),0,-60*Math.cos(b),C.G,g.k(3,2),'v',{w:5});g.pop(370,100,'v：Aω＝√(A²－x²)：A',g.k(3,2),{c:C.B});});return;}
 g.line(X-A-20,Y+16,X+A+20,Y+16,{w:2});[-1,0,1].forEach(function(i){g.line(X+i*A,Y+10,X+i*A,Y+24);});g.txt(X,Y+38,'中心 O',{z:14});g.txt(X-A,Y+38,'はし',{z:14});g.txt(X+A,Y+38,'はし',{z:14});g.ball(x,Y,15);if(Math.abs(v)>.06)g.arr(x,Y-28,v*80,0,C.B,1,'v');if(Math.abs(ac)>.06)g.arr(x,Y+66,ac*80,0,C.R,s===0?0:1,'a',{a:ac<0?'r':'l'});if(s===1){g.pop(X,60,'速さ 最大・加速度 0',g.k(1,2),{c:C.B});}if(s===2)g.pop(X,60,'速さ 0・加速度 最大',g.k(2,2),{c:C.R});if(s===4){g.line(X,Y,x,Y,{c:C.O,w:4});g.txt(X,60,'x が2倍 → a も2倍',{c:C.R,k:g.k(4,1)});}}});
A('S5',{t:'復元力　もどそうとする力が単振動を作る',sc:[
 '真ん中から、ずらすと、|もどそうとする力が、はたらきます。|これが、復元力です。',
 ['大きくずらすほど、|もどす力も、|大きくなります。','$F=-Kx$'],
 ['運動方程式に、|単振動の加速度、[－ω²x=>マイナスオメガにじょうエックス]を入れると、|xが消えます。','$m(-\\omega^2x)=-Kx$'],
 ['こうして、周期が出ます。|力が、この形になっていたら、|いつでも、使える公式です。','$T=2\\pi\\sqrt{\\dfrac{m}{K}}$'],
 '重いほど、ゆっくり。|もどす力が強いほど、速く振動します。|振幅は、関係ありません。'],
draw:function(g){var C=g.C,s=g.s,X=240,Y=140;if(s===4){[[60,1,'軽い',2.6,11],[130,1,'重い',1.6,20],[200,2,'もどす力が強い',3.7,11],[262,.5,'振幅が小さい',2.6,11]].forEach(function(q,i){var A=i===3?55:110,x=280+A*Math.cos(q[3]*g.t);g.line(150,q[0],410,q[0],{c:C.L});g.line(280,q[0]-10,280,q[0]+10,{c:C.S});g.ball(x,q[0],q[4]);g.txt(70,q[0],q[2],{z:14});});return;}
 var A=s===1?150*(.15+.85*(.5-.5*Math.cos(g.t*1.4))):130,x=s===1?X+A:X+A*Math.cos(s===0?Math.max(0,g.t-1.4)*1.9:1.9*g.t),d=x-X;g.line(60,Y+17,420,Y+17,{w:2});g.line(X,Y+8,X,Y+26);g.txt(X,Y+40,'中心',{z:14});for(var i=-3;i<=3;i++)if(i)g.arr(X+i*46,Y+70,-i*13,0,C.L,1,'',{h:8});g.ball(x,Y,16);if(Math.abs(d)>6){g.arr(x,Y,-d*.62,0,C.P,s===0?g.k(0,1):1,'F',{w:5,ly:-18});g.dim(X,Y-52,x,Y-52,'x',1,{ly:-12});}
 if(s===0)g.pop(X,45,'復元力：いつも中心向き',g.k(0,2),{});if(s===1)g.pop(X,45,'2倍ずれると 力も2倍',g.k(1,2),{});if(s===2)g.pop(X,45,'mω² ＝ K',g.k(2,2),{z:18});if(s===3)g.pop(X,45,'F＝－Kx なら 単振動',g.k(3,1),{});}});
function spring(g,Y,X,x,m,w){g.wall(30,Y-50,Y);g.floor(30,440,Y);g.spring(30,Y-20,x-w/2,Y-20,{n:9});g.box(x,Y,w,38,m);}
A('S6',{t:'水平なばね振り子',sc:[
 'なめらかな床で、ばねを引いて、はなします。|物体が、振動をはじめました。',
 ['はたらく横向きの力は、|ばねの力だけ。|まさに、復元力です。','$F=-kx$'],
 '振動の中心は、|ばねの、自然の長さのところ。|振幅は、はじめに引いた長さです。',
 ['周期は、こうなります。|大文字のKに、ばね定数kを、入れただけですね。','$T=2\\pi\\sqrt{\\dfrac{m}{k}}$'],
 '重い物体は、ゆっくり。|かたいばねなら、すばやく振動します。'],
draw:function(g){var C=g.C,s=g.s,X=230;if(s===4){[[85,'m',2.6,34],[170,'4m',1.3,54],[255,'かたいばね',4.2,34]].forEach(function(q,i){var x=230+60*Math.cos(q[2]*g.t);g.wall(40,q[0]-40,q[0]);g.floor(40,340,q[0]);g.spring(40,q[0]-17,x-q[3]/2,q[0]-17,{n:i===2?6:9,c:i===2?'#b33':undefined});g.box(x,q[0],q[3],34,'');g.txt(410,q[0]-18,q[1],{});});return;}
 var Y=180,A=90,x=s===0?(g.t<1.4?X+A*g.ease(g.t/1.2):X+A*Math.cos(2.1*(g.t-1.4))):X+A*Math.cos(2.1*g.t);spring(g,Y,X,x,'m',44);g.line(X,Y-75,X,Y+10,{dash:1,c:C.S});g.txt(X,Y+26,'自然の長さ',{z:13});var d=x-X;if(s===1&&Math.abs(d)>8){g.arr(x-(d>0?22:-22),Y-20,-d*.8,0,C.P,g.k(1,1),'kx',{w:5,ly:-16});g.pop(X,50,'縮んでも のびても 中心へ',g.k(1,2),{});}
 if(s===2){g.line(X+A,Y-75,X+A,Y,{dash:1,c:C.S});g.line(X-A,Y-75,X-A,Y,{dash:1,c:C.S});g.dim(X,Y-68,X+A,Y-68,'A',g.k(2,2),{ly:-13,c:C.O});g.dim(X,Y-68,X-A,Y-68,'A',g.k(2,2),{ly:-13,c:C.O});g.circ(X,Y,6,{f:C.R});g.pop(X,240,'中心＝自然の長さ',g.k(2,1),{c:C.R});}if(s===3){g.pop(X,50,'K → k',g.k(3,1),{z:18});}}});
A('S7',{t:'つるしたばね　中心がずれるだけ',sc:[
 'ばねに、おもりをつるすと、|dだけのびて、つりあいます。',
 ['このとき、|ばねの力と、重さが等しいですね。','$kd=mg$'],
 'ここから、さらに引いて、はなすと、|つりあいの位置を中心に、振動します。|自然の長さが中心では、ありませんよ。',
 ['つりあいから、xずれると、|重力の分は、打ち消されて、|残る力は、kxだけです。','$mg-k(d+x)=-kx$'],
 ['だから、周期は、|水平のときと、まったく同じ。|中心が、ずれるだけなのです。','$T=2\\pi\\sqrt{\\dfrac{m}{k}}$']],
draw:function(g){var C=g.C,s=g.s,X=190,Y0=20,l=80,d=50,A=42,E=Y0+l+d,y=s===0?Y0+l+d*g.k(0,1,1.4):s===1?E:s===3?E+A:E+A*(s===2?(g.t<1?g.ease(g.t):Math.cos(2.6*(g.t-1))):Math.cos(2.6*g.t));g.ceil(60,430,Y0);g.spring(80,Y0,80,Y0+l,{});g.line(60,Y0+l,430,Y0+l,{dash:1,c:C.S});g.txt(395,Y0+l-12,'自然の長さ',{z:12});g.spring(X,Y0,X,y,{n:9});g.box(X,y+38,46,38,'m');g.line(110,E,430,E,{dash:1,c:C.R});g.txt(388,E+14,'つりあい（中心）',{z:12,c:C.R});g.dim(140,Y0+l,140,E,'d',s===0?g.k(0,1):1,{lx:-12});
 if(s===1){g.arr(X-6,y,0,-60,C.O,g.k(1,1),'kd',{a:'r',lx:-14});g.arr(X+6,y+19,0,60,C.P,g.k(1,1),'mg');}if(s===3){g.dim(140,E,140,y,'x',g.k(3,0),{lx:-12,c:C.B});g.arr(X-6,y,0,-60*(d+A)/d,C.O,1,'k(d＋x)',{a:'r',lx:-14,ly:16});g.arr(X+6,y+19,0,60,C.P,1,'mg');g.arr(X+60,y+10,0,-50,C.R,g.k(3,2),'残り kx',{w:6});}
 if(s===4){g.spring(290,Y0,290,Y0+l,{});g.pop(360,240,'周期は 水平と同じ',g.k(4,1),{c:C.B});}if(s===2)g.pop(330,245,'中心は つりあいの位置',g.k(2,1),{c:C.R});}});
A('S8',{t:'斜面の上のばね振り子',sc:[
 'なめらかな斜面に、ばねで、物体をつなぎました。',
 ['つりあうのは、|重力の、斜面にそった成分と、|ばねの力が、等しいところです。','$kd=mg\\sin\\theta$'],
 'ここを中心に、振動します。',
 ['ずれたときに残る力は、|やっぱり、kxだけ。|角度は、出てきません。','$F=-kx$'],
 ['だから、周期も同じ。|水平でも、つるしても、斜面でも、|変わるのは、振動の中心だけです。','$T=2\\pi\\sqrt{\\dfrac{m}{k}}$']],
draw:function(g){var C=g.C,s=g.s,osc=function(w){return Math.cos((w||2.6)*g.t);};if(s===4){[[0,-1],[1,-1],[2,-1]].forEach(function(q,i){var u=26*osc(3);if(i===0){g.wall(30,60,100);g.floor(30,170,100);g.spring(30,84,100+u,84,{n:6});g.box(116+u,100,32,30,'');}if(i===1){g.ceil(200,290,40);g.spring(245,40,245,110+u,{n:6});g.box(245,140+u,32,30,'');}if(i===2){var P=g.slope(310,170,150,35,{ang:0}),e=P(150,14),c=P.box(72-u,32,26,''),f=P(88-u,14);g.spring(f[0],f[1],e[0],e[1],{n:5});}});g.pop(240,230,'周期は みんな同じ！',g.k(4,1),{c:C.B,z:18});return;}
 var P=g.slope(60,262,350,30),l=100,d=45,A=36,top=350,E=top-l-d,x=s===0||s===1?0:s===3?A:A*osc(),S=E-x,c=P.box(S-22,44,34,'m'),a=P(S,17),b=P(top,17),t=P(top,0),t2=P(top,34);g.line(t[0],t[1],t2[0],t2[1],{w:5});g.spring(a[0],a[1],b[0],b[1],{n:9});var m1=P(E,44),m2=P(E,-4),n1=P(top-l,44),n2=P(top-l,-4);g.line(m1[0],m1[1],m2[0],m2[1],{dash:1,c:C.R});g.line(n1[0],n1[1],n2[0],n2[1],{dash:1,c:C.S});g.txt(m2[0]+14,m2[1]+14,'つりあい',{c:C.R,z:12,a:'l'});g.txt(n2[0]+10,n2[1]+12,'自然の長さ',{c:C.S,z:12,a:'l'});
 var q=56;if(s===1){g.arr(c[0],c[1],-P.u[0]*q,-P.u[1]*q,C.P,g.k(1,1),'mg sinθ',{a:'r',ly:-12});g.arr(a[0],a[1]-8,P.u[0]*q,P.u[1]*q,C.O,g.k(1,2),'kd',{a:'r',ly:-14});}if(s===2)g.pop(130,60,'ここが中心',g.k(2,0),{c:C.R,tx:m1[0],ty:m1[1]});if(s===3){g.dim(m1[0]-0,m1[1],P(S,44)[0],P(S,44)[1],'x',1,{ly:-14,c:C.B});g.harr(c[0]-P.n[0]*0-10,c[1]-44,P.u[0]*52,P.u[1]*52,C.R,g.k(3,1),'kx');g.pop(130,60,'角度は 出てこない',g.k(3,2),{});}}});
A('S9',{t:'ばねが2本のとき　合成したばね定数',sc:[
 '物体の両側に、ばねがついています。|右に、xだけ、ずらしてみましょう。',
 '左のばねは、のびて、左へ引き、|右のばねは、縮んで、左へ押します。|どちらも、左向きですね。',
 ['だから、力は足し算。|ばね定数も、足し算です。','$F=-(k_1+k_2)x$'],
 ['直列につなぐと、どうでしょう。|同じ力で、2本ともがのびるので、|やわらかいばねになります。','$\\dfrac1K=\\dfrac1{k_1}+\\dfrac1{k_2}$'],
 ['ばねが何本でも、|まず、合力を、[-Kx=>マイナスケーエックス]の形にする。|そうすれば、周期がわかります。','$T=2\\pi\\sqrt{\\dfrac{m}{K}}$']],
draw:function(g){var C=g.C,s=g.s,Y=190,X=240;if(s===3){var u=30+30*g.k(3,1,1.4);g.wall(30,60,100);g.floor(30,440,100);g.spring(30,80,130,80,{n:7});g.spring(130,80,230,80,{n:7});g.box(250,100,40,36,'');g.wall(30,190,230);g.floor(30,440,230);g.spring(30,210,100+u,210,{n:7});g.circ(100+u,210,4,{f:C.K});g.spring(100+u,210,200+2*u-30,210,{n:7});g.box(190+2*u,230,40,36,'');g.arr(212+2*u,212,60,0,C.P,1,'F');g.pop(240,150,'2本とも のびる → やわらかい',g.k(3,2),{c:C.O});return;}
 var A=60,x=s===0?A*g.k(0,1,1.2):s===1||s===2?A:A*Math.cos(2.8*g.t);g.wall(40,Y-60,Y);g.floor(40,440,Y);g.at(0,0,0,function(){g.line(440,Y-60,440,Y,{w:3});});g.spring(40,Y-20,X-22+x,Y-20,{n:9});g.spring(X+22+x,Y-20,440,Y-20,{n:9});g.box(X+x,Y,44,40,'m');g.line(X,Y-70,X,Y+10,{dash:1,c:C.S});g.txt(110,Y-44,'k₁',{});g.txt(400,Y-44,'k₂',{});if(s<=2&&x>10)g.dim(X,Y-62,X+x,Y-62,'x',1,{ly:-12});
 if(s===1||s===2){g.arr(X+x-22,Y-28,-62,0,C.P,s===1?g.k(1,0):1,'k₁x',{ly:-14});g.arr(X+x+22,Y-12,-62,0,C.O,s===1?g.k(1,1):1,'k₂x',{ly:44,lx:30});g.pop(240,60,s===1?'どちらも 左向き':'K＝k₁＋k₂',s===1?g.k(1,2):g.k(2,1),{c:C.R,z:s===2?18:15});}if(s===4)g.pop(240,60,'F＝－Kx の形にする',g.k(4,1),{c:C.R});}});
A('S10',{t:'単振動のエネルギー　シーソーのように',sc:[
 '振動する物体の、|運動エネルギーと、ばねのエネルギーを、|棒で見てみましょう。',
 'はしでは、|止まっているので、|ぜんぶ、ばねのエネルギーです。',
 '真ん中では、|ばねが、自然の長さ。|ぜんぶ、運動エネルギーになります。',
 ['途中でも、|2つの合計は、いつも同じ。|振幅Aで決まります。','$\\frac12mv^2+\\frac12kx^2=\\frac12kA^2$'],
 ['最大の速さは、|はしと、真ん中を、|イコールで結べば、すぐに出せます。','$\\frac12mv_{\\max}^2=\\frac12kA^2$']],
draw:function(g){var C=g.C,s=g.s,X=200,Y=170,A=80,a=s===1?0:s===2?g.PI/2:2*g.t,x=X+A*Math.cos(a),u=Math.pow(Math.cos(a),2);spring(g,Y,X,x,'m',42);g.line(X,Y-70,X,Y+8,{dash:1,c:C.S});if(Math.abs(Math.sin(a))>.12)g.harr(x,Y-56,-60*Math.sin(a),0,C.B,1,'v');
 var pts=[[70,'K',1-u,KC],[70,'ばね',u,UC]];g.rect(60,215,320*(1-u),30,{f:KC,w:1.4});g.rect(60+320*(1-u),215,320*u,30,{f:UC,w:1.4});g.rect(60,215,320,30,{});if(1-u>.15)g.txt(60+160*(1-u),230,'K',{});if(u>.2)g.txt(380-160*u,230,'ばね',{});g.txt(425,230,'＝½kA²',{z:15,k:s===3?g.k(3,1):s===4?1:0});
 if(s===1)g.pop(X,50,'はし：ぜんぶ ばね',g.k(1,2),{c:C.O});if(s===2)g.pop(X,50,'真ん中：ぜんぶ K',g.k(2,2),{c:C.B});if(s===3)g.pop(X,50,'合計は 一定',g.k(3,1),{c:C.R});if(s===4)g.pop(X,50,'はし ＝ 真ん中',g.k(4,1),{c:C.G});}});
function pend(g,X,Y,l,a,r,lab,c){var x=X+l*Math.sin(a),y=Y+l*Math.cos(a);g.line(X,Y,x,y);g.ball(x,y,r||12,{lab:lab,f:c,z:12});return [x,y];}
A('S12',{t:'振り子の周期　変わるもの、変わらないもの',sc:[
 '重いおもりと、軽いおもり。|どちらが、速くふれるでしょう？',
 'なんと、|まったく同じです。|周期は、重さに関係ありません。',
 'ふれはばを変えても、|小さいふれなら、|周期は同じ。これを、振り子の等時性といいます。',
 ['変わるのは、糸の長さです。|長さが4倍で、|周期は2倍になります。','$T=2\\pi\\sqrt{\\dfrac{l}{g}}$'],
 '月の上では、|重力が、地球の6分の1。|振り子は、ゆっくり、ゆっくり、ふれます。'],
draw:function(g){var C=g.C,s=g.s,w=2.8;g.ceil(60,420,24);if(s<=1){pend(g,150,24,170,.3*Math.cos(w*g.t),20,'重','#9fb4c8');pend(g,320,24,170,.3*Math.cos(w*g.t),11,'','#ffd08a');g.txt(150,250,'重い',{});g.txt(320,250,'軽い',{});if(s)g.pop(235,275,'周期は 同じ！',g.k(1,1),{c:C.R});}
 if(s===2){pend(g,150,24,170,.12*Math.cos(w*g.t),13);pend(g,320,24,170,.36*Math.cos(w*g.t),13);g.txt(150,250,'小さくふる',{z:14});g.txt(320,250,'少し大きく',{z:14});g.pop(235,278,'周期は 同じ',g.k(2,2),{c:C.R});}if(s===3){pend(g,140,24,50,.32*Math.cos(2*w*g.t),12);pend(g,310,24,200,.32*Math.cos(w*g.t),12);g.txt(140,120,'l',{});g.txt(350,60,'4l',{});g.txt(140,150,'周期 T',{z:14});g.txt(310,252,'周期 2T',{z:14,k:g.k(3,2)});g.pop(100,240,'長さ4倍 → 周期2倍',g.k(3,2),{c:C.O});}
 if(s===4){g.rect(250,24,230,276,{f:'#26304a',c:0});g.line(250,24,480,24,{c:'#aaa',w:3});pend(g,130,24,170,.3*Math.cos(w*g.t),13);var x=365+170*Math.sin(.3*Math.cos(w/2.45*g.t)),y=24+170*Math.cos(.3*Math.cos(w/2.45*g.t));g.line(365,24,x,y,{c:'#fff'});g.ball(x,y,13);g.txt(130,250,'地球',{});g.c.save();g.c.fillStyle='#fff';g.c.font='bold 16px sans-serif';g.c.textAlign='center';g.c.fillText('月（重力 1/6）',365,256);g.c.restore();}}});
A('S13',{t:'エレベーターや電車の中の振り子',sc:[
 '止まっているエレベーターの、振り子です。|ふつうの周期で、ふれています。',
 ['上に加速すると、|慣性力が、下向きに加わって、|見かけの重力が、大きくなります。','$g\'=g+a$'],
 '強く引かれるので、|速くふれる。|周期は、短くなるのです。',
 ['下に加速すると、逆に、|見かけの重力が小さくなって、|ゆっくりふれます。','$g\'=g-a$'],
 '自由落下なら、|見かけの重力は0。|振り子は、もう、ふれません。',
 ['電車の中では、|ななめ下が、見かけの「下」になります。|そこを中心に、ふれるのです。','$g\'=\\sqrt{g^2+a^2}$']],
draw:function(g){var C=g.C,s=g.s,X=180,Y=60,l=120;if(s===5){g.rect(60,40,300,190,{f:'#fffdf4',w:3});[120,300].forEach(function(x){g.circ(x,242,12,{f:'#667'});});g.line(0,255,480,255);for(var i=0;i<9;i++){var u=((i*62-18*Math.pow(g.t%6+1,2))%558+558)%558-30;g.line(u,266,u+22,266,{c:C.S,w:3});}var f=-.5,a=f+.24*Math.cos(3*g.t),X=230;g.line(X,40,X+150*Math.sin(f),40+150*Math.cos(f),{dash:1,c:C.R});pend(g,X,40,140,a,13);g.harr(375,120,56,0,C.B,1,'a');var e=[X+70,120];g.arr(e[0],e[1],0,60,C.P,1,'g');g.arr(e[0],e[1],-33,0,C.G,1,'a',{a:'r'});g.arr(e[0],e[1],-33,60,C.R,g.k(5,1),'g′',{w:5,a:'r'});return;}
 var w=[2.8,3.7,3.7,1.9,0][s],a=s===4?.35:.32*Math.cos(w*g.t),dy=s===0?0:(function(t){t=t%3;t=Math.min(t,2.2);return (s<=2?-1:1)*8*t*t+(s<=2?26:-14);})(g.t);if(s===4)dy=-20+30*Math.pow(g.t%2.4,2)*.6;g.rect(80,2,200,296,{f:'#f3f5f8',c:C.L});g.line(X,2,X,40+dy,{w:3});g.rect(100,40+dy,160,190,{f:'#fff',w:2.6});var p=pend(g,X,40+dy,l,a,13);if(s>=1&&s<=4){g.harr(300,140,0,s<=2?-56:56,C.B,1,s===4?'g':'a');g.arr(120,90+dy,0,50,C.P,1,'g');g.arr(120,(s<=2?142:140)+dy,0,s<=2?26:s===3?-24:-50,C.G,s===1?g.k(1,1):1,'',{});}
 if(s===1)g.pop(390,80,'見かけの重力：大',g.k(1,2),{c:C.G});if(s===2)g.pop(390,80,'周期は 短く',g.k(2,2),{c:C.R});if(s===3)g.pop(390,80,'周期は 長く',g.k(3,2),{c:C.B});if(s===4)g.pop(390,80,'ふれない！',g.k(4,2),{c:C.R});}});
A('S14',{t:'くぎにかかる振り子　半分ずつ考える',sc:[
 '振り子の、支点の真下に、くぎがあります。|左にふれると、糸が、くぎにかかりますね。',
 '右側では、長い振り子。|左側では、くぎを支点にした、|短い振り子に変わります。',
 'それぞれ、|周期の半分ずつの時間がかかります。',
 ['だから、1往復の時間は、|半分ずつを、足せばいいのです。','$T=\\dfrac{T_1}{2}+\\dfrac{T_2}{2}$'],
 'ちなみに、上がる高さは、左右で同じ。|エネルギーは、保存されていますね。'],
draw:function(g){var C=g.C,s=g.s,X=240,Y=24,L=210,l=70,w=2,A=.3,T1=g.PI/w,w2=w*Math.sqrt(L/l),T2=g.PI/w2,t=g.t%(T1+T2);g.ceil(150,330,Y);g.circ(X,Y+L-l,5,{f:C.R});g.txt(X-20,Y+L-l-4,'くぎ',{z:13,a:'r',c:C.R});g.line(X,Y,X,Y+L,{dash:1,c:C.L});var right=t<T1,x,y;if(right){var a=A*Math.sin(w*t);x=X+L*Math.sin(a);y=Y+L*Math.cos(a);g.line(X,Y,x,y);}else{var b=-A*Math.sqrt(L/l)*Math.sin(w2*(t-T1));x=X+l*Math.sin(b);y=Y+L-l+l*Math.cos(b);g.line(X,Y,X,Y+L-l);g.line(X,Y+L-l,x,y);}g.ball(x,y,13);
 if(s===1||s===2||s===3){g.pop(400,120,s===1?'長い振り子':'T₁／2',right||s===3?1:.25,{c:C.B});g.pop(80,s===1?230:120,s===1?'短い振り子':'T₂／2',!right||s===3?1:.25,{c:C.O});}if(s===3)g.pop(400,60,'足して 1往復',g.k(3,1),{c:C.R});if(s===4){var h=L*(1-Math.cos(A));g.line(120,Y+L-h,380,Y+L-h,{dash:1,c:C.R});g.pop(400,120,'同じ高さ',g.k(4,0),{c:C.R});}}});
A('S15',{t:'水に浮いた物体も、単振動する',sc:[
 '水に、円柱が浮いています。|少し押して、手をはなすと、|ぷかぷか、上下に振動します。',
 ['まず、つりあい。|浮力と、重さが等しいですね。','$\\rho Sh_0g=mg$'],
 'xだけ沈めると、|水中の部分が、ふえて、|浮力が、その分だけ大きくなります。',
 ['ふえた浮力が、|もどす力になります。|xに比例していますね。','$F=-\\rho Sg\\,x$'],
 ['つまり、[K=>ケー]は、[ρSg=>ローエスジー]。|あとは、いつもの公式に入れるだけです。','$T=2\\pi\\sqrt{\\dfrac{m}{\\rho Sg}}$']],
draw:function(g){var C=g.C,s=g.s,W=110,X=190,h0=80,x=s===0?26*(g.t<1.2?g.k(0,1,.6):Math.exp(-(g.t-1.2)*.05)*Math.cos(3*(g.t-1.2))):s===1?0:s===2?34*g.k(2,0,1.2):s===3?34:26*Math.cos(3*g.t);g.rect(60,W,260,175,{f:'#d6edfa',c:0});g.poly([[60,60],[60,285],[320,285],[320,60]],{close:false,w:2.6});g.fn(function(q){return W+1.6*Math.sin(q*.1+g.T*3);},60,320,{c:C.B,w:2});var t=W-46+x;g.rect(X-34,t,68,46+h0,{f:'#f0d3a0'});g.rect(X-34,W,68,h0+x,{f:'#a9cfe6',al:.6,c:0});
 g.dim(110,W,110,W+h0,'h₀',s===1?g.k(1,0):s>1?1:0,{lx:-14});if(s>=2&&x>4&&s<4){g.dim(110,W+h0,110,W+h0+x,'x',1,{lx:-14,c:C.R});g.rect(X-34,W+h0,68,x,{f:'#ffb3a7',al:.7,c:0});}if(s===1){g.arr(X-10,W+h0,0,-66,C.B,g.k(1,1),'浮力',{a:'r',lx:-30});g.arr(X+12,W+16,0,66,C.P,g.k(1,1),'mg',{lx:20});}if(s===3){g.arr(X,W+h0+x,0,-70,C.R,g.k(3,0),'ρSxg',{w:6,lx:44});}
 var w={0:['ぷかぷか＝単振動',g.k(0,2),C.B],1:['浮力＝重さ',g.k(1,1),C.B],2:['沈んだ分だけ 浮力がふえる',g.k(2,2),C.R],3:['x に比例 → 復元力',g.k(3,2),C.R],4:['K＝ρSg',g.k(4,0),C.R]}[s];g.pop(385,40,w[0],w[1],{c:w[2]});}});
A('S16',{t:'振動する台から、物体がはなれるとき',sc:[
 '台の上に、物体をのせて、上下に振動させます。',
 '台が、いちばん上に来たとき、|加速度は、|下向きに最大です。',
 '物体を下に引くのは、|重力だけ。|だから、重力加速度gより速く、台が下がると、|物体は、おいていかれます。',
 ['はなれない条件は、|台の加速度が、g以下であることです。','$A\\omega^2\\le g$'],
 ['横に振動する台なら、|物体を動かすのは、静止摩擦力。|限界をこえると、すべってしまいます。','$A\\omega^2\\le\\mu g$']],
draw:function(g){var C=g.C,s=g.s;if(s===4){var A=70,w=2,x=220+A*Math.cos(w*g.t),a=-Math.cos(w*g.t),sl=g.k(4,2)>0?Math.min(45,g.since(4,2)*14)*Math.sin(w*g.t):0;g.floor(30,440,230);g.rect(x-85,200,170,18,{f:C.BX2});g.circ(x-55,224,6,{f:'#667'});g.circ(x+55,224,6,{f:'#667'});g.box(x+sl,200,44,38,'');if(Math.abs(a)>.1){g.harr(x,130,a*60,0,C.B,1,'a');g.arr(x+sl,196,a*56,0,C.P,g.k(4,1),'f',{w:5,ly:-14});}g.pop(220,60,g.k(4,2)>0?'摩擦の限界 → すべる':'摩擦力が 動かしている',g.k(4,1),{});return;}
 var big=s===2&&g.k(2,3)>0||s===2&&g.k(2,2)>0,A=big?62:34,w=big?3.4:2.2,Y=190,X=200,c=s===1?1:Math.sin(w*g.t),y=Y-A*c;/* 物体：big のとき最高点で放物運動 */var G=A*w*w*.62,yb=y;if(big){var ph=(w*g.t)%(2*g.PI),p0=Math.asin(.62);if(ph>p0){var tt=(ph-p0)/w,y0=Y-A*Math.sin(p0),v0=A*w*Math.cos(p0),yy=y0-v0*tt+.5*G*tt*tt;yb=Math.min(y,yy);}}
 g.floor(100,300,285);g.spring(X,y+12,X,283,{n:7});g.rect(X-60,y,120,12,{f:C.BX2});g.box(X,yb,46,38,'m');g.line(110,Y,290,Y,{dash:1,c:C.S});if(s===1){g.harr(X+80,y-30,0,60,C.B,g.k(1,2),'a（最大）');g.pop(380,60,'いちばん上',g.k(1,0),{c:C.B});}if(s===2){g.arr(X,yb-19,0,46,C.P,g.k(2,0),'mg');g.pop(380,80,yb<y-3?'はなれた！':'下に引くのは mg だけ',g.k(2,1),{c:yb<y-3?C.R:C.P});}if(s===3)g.pop(380,80,'最大の加速度 Aω² ≦ g',g.k(3,1),{c:C.R});}});
})();
