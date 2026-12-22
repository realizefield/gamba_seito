/* 物体の運動 K */
(function(){var A=VXP.add;
A('K17',{t:'モンキーハンティング　落ちるサルに当たる？',sc:[
 '木の枝に、サルがぶら下がっています。|大砲を、サルにまっすぐ向けました。|ボールを撃つと同時に、サルが手をはなします。さて、当たるでしょうか？',
 'もし重力がなかったら、|ボールはまっすぐ進んで、サルのいた所に届きます。',
 ['でも、重力があると、|ボールは、この直線から、だんだん下へずれていきます。|ずれの長さは、{1/2}[gt²=>ジーティーの二乗]です。','$\\text{ボールのずれ}=\\frac{1}{2}gt^2$'],
 ['サルのほうは、自由落下です。|サルが落ちる長さも、同じ、{1/2}[gt²=>ジーティーの二乗]です。','$\\text{サルの落下}=\\frac{1}{2}gt^2$'],
 'では、同時にスタートします。|ボールも、サルも、同じ時間に、同じ長さだけ下にずれるので、|必ず当たります！',
 'ボールの速さを変えても、|当たる場所が変わるだけで、やっぱり当たります。|サルから見ると、ボールはまっすぐ、同じ速さで近づいてくるのです。'],
draw:function(g){var C=g.C,s=g.s,ox=50,oy=258,mx=390,my=62,G=52,gy=278;
 function run(v,t){var D=Math.hypot(mx-ox,my-oy),th=D/v,tt=Math.min(t,th),f=tt/th,d=.5*G*tt*tt;return {f:f,d:d,x:ox+(mx-ox)*f,y:oy+(my-oy)*f,hit:t>=th};}
 g.floor(0,480,gy,{c:'#7a8a5a'});g.rect(425,60,14,gy-60,{f:'#b98a5a',w:1.5});g.line(432,50,375,46,{c:'#8a6238',w:6});g.circ(440,40,30,{f:'#bfe3b0',c:'#7bb36a'});g.circ(462,62,24,{f:'#bfe3b0',c:'#7bb36a'});
 function monkey(x,y,hang){g.circ(x-9,y-7,4.5,{f:'#c98f5a',w:1.3});g.circ(x+9,y-7,4.5,{f:'#c98f5a',w:1.3});g.circ(x,y-5,9,{f:'#a8703c',w:1.4});g.circ(x,y-3,5.5,{f:'#ffe0c2',c:0});g.circ(x-2,y-5,1.1,{f:C.K,c:0});g.circ(x+2,y-5,1.1,{f:C.K,c:0});g.circ(x,y+11,8,{f:'#a8703c',w:1.4});g.line(x-6,y+6,x-(hang?5:14),y-(hang?18:4),{c:'#a8703c',w:3});g.line(x+6,y+6,x+(hang?5:14),y-(hang?18:4),{c:'#a8703c',w:3});g.line(x-4,y+18,x-6,y+26,{c:'#a8703c',w:3});g.line(x+4,y+18,x+6,y+26,{c:'#a8703c',w:3});}
 function cannon(){g.at(ox,oy,Math.atan2(my-oy,mx-ox),function(){g.rect(-14,-9,46,18,{f:'#667',w:1.6});});g.circ(ox-4,oy+8,12,{f:'#99a',w:2});}
 var D=Math.hypot(mx-ox,my-oy),aim=s===0?g.k(0,1,1):1;
 g.line(ox,oy,mx,my,{dash:1,c:C.O,w:1.8,k:aim});
 if(s===0){monkey(mx,my,1);g.pop(210,60,'同時に手をはなすと…？',g.k(0,2),{c:C.B,tx:mx-14,ty:my});}
 if(s===1){var t=g.since(1,1)%3.4,q=run(170,t);monkey(mx,my,1);g.ball(q.x,q.y,8,{f:'#ffb070'});g.pop(150,80,'重力がなければ直線',g.k(1,1),{c:C.O});}
 if(s===2||s===3){var v=170,th=D/v,t=(s===2?g.since(2,1):g.since(3,1)),tt=Math.min(t*.45,th*.86),q=run(v,tt);
  if(s===2)monkey(mx,my,1);else{monkey(mx,my+q.d,0);g.alpha(.35,function(){monkey(mx,my,1);});g.dim(mx-24,my,mx-24,my+q.d,'',q.d>12?1:0,{c:C.P});g.pop(270,40,'サルの落下 {1/2}gt²',g.k(3,1),{tx:mx-26,ty:my+q.d/2});}
  g.path(Array.from({length:40},function(_,i){var z=run(v,tt*i/39);return [z.x,z.y+z.d];}),{c:C.B,w:2.4});g.circ(q.x,q.y,4,{f:C.O});if(q.d>10)g.arr(q.x,q.y,0,q.d-8,C.P,1,'',{w:2.6});g.ball(q.x,q.y+q.d,8,{f:'#ffb070'});
  if(s===2)g.pop(190,60,'直線からのずれ {1/2}gt²',g.k(2,2),{tx:q.x-3,ty:q.y+q.d*.45});else g.pop(120,130,'同じ {1/2}gt²',g.k(3,1),{tx:q.x-3,ty:q.y+q.d*.5});}
 if(s===4||s===5){var sp=s===5?[230,150][Math.floor(g.since(5,0)/3.4)%2]:170,t=s===5?g.since(5,0)%3.4:Math.min(1.3,g.since(4,1)/(g.since(4,1)+g.until(4,2)||1)+g.since(4,2)/3)*D/170,q=run(sp,t);
  g.path(Array.from({length:40},function(_,i){var z=run(sp,t*i/39);return [z.x,z.y+z.d];}),{c:C.B,w:2.2});monkey(mx,my+q.d,t<=0);g.ball(q.x,q.y+q.d,8,{f:'#ffb070'});
  for(var i=1;i<5;i++){var z=run(sp,D/sp*i/5);if(D/sp*i/5<t){g.line(z.x,z.y,z.x,z.y+z.d,{c:C.P,w:1.6});}}
  if(q.hit)g.pop(mx-60,my+q.d-32,'命中！',g.ease((t-D/sp)*4),{tx:mx-8,ty:my+q.d});
  if(s===5)g.pop(130,60,sp>200?'速い球':'おそい球',1,{c:C.B});}
 cannon();
}});
})();
(function(){var A=VXP.add;
function boat(g,x,y,r,lab,f){g.at(x,y,r||0,function(){g.poly([[-24,-9],[10,-9],[26,0],[10,9],[-24,9]],{f:f||'#ffe0a8'});});if(lab)g.txt(x,y,lab,{z:12,st:0,free:1});}
function river(g,y1,y2,u,dir){g.rect(0,y1,480,y2-y1,{f:'#dcf0fa',c:0});g.line(0,y1,480,y1,{c:'#7a8a5a',w:3});g.line(0,y2,480,y2,{c:'#7a8a5a',w:3});g.c.save();g.c.strokeStyle='#a9d3ea';g.c.lineWidth=2;for(var j=y1+18,k=0;j<y2-6;j+=26,k++)for(var i=-1;i<8;i++){var x=((i*70+k*31+u*(dir||1))%560+560)%560-40;g.c.beginPath();g.c.moveTo(x,j);g.c.lineTo(x+22,j);g.c.stroke();}g.c.restore();}
function tower(g,x,y1,y2,w){g.rect(x-w,y1,w,y2-y1,{f:'#e3e6ea'});for(var j=y1+14;j<y2-10;j+=26)for(var i=x-w+9;i<x-10;i+=18)g.rect(i,j,8,11,{f:'#b9d7ea',w:1});}
A('K1',{t:'川を下る船・上る船　速度のたし算',sc:[
 '流れのない水の上を、船が速さv₁で進みます。|岸の人から見ても、速さはv₁です。',
 '川が流れると、|水ごと、船も流されます。流れの速さをv₂とします。',
 ['川を下るときは、|2つの矢印をつなぎます。同じ向きなので、足し算です。|岸から見ると、とても速くなりますね。','$v=v_1+v_2$'],
 ['川を上るときは、|流れが逆向きなので、引き算になります。|同じエンジンでも、岸から見ると、おそくなります。','$v=v_1-v_2$'],
 ['向きがちがうときは、|はじめに正の向きを決めて、逆向きはマイナスにして足せば、いつでも同じ式です。','$v=v_1+v_2\\ (\\text{逆向きは}-)$']],
draw:function(g){var C=g.C,s=g.s,u=s?g.T*22:0;river(g,70,230,u);g.man(440,68,44);
 var v1=70,v2=s?34:0,up=s===3,v=up?-(v1-v2):v1+v2;var t=g.t%4.6,x=up?400+v*t*.9:60+v*t*.52;
 if(s===4){[[0,1],[1,-1]].forEach(function(q){var y=q[0]?200:115,xx=q[1]>0?100:380;boat(g,xx,y,q[1]>0?0:g.PI);g.arr(xx,y-22,q[1]*v1,0,C.B,1,'v₁');g.arr(xx+q[1]*v1,y-(q[0]?34:22),34,0,C.G,g.k(4,1),'v₂',{ly:q[0]?-12:0});});g.pop(240,40,'右を正とすると、左向きの v₁ はマイナス',g.k(4,1),{c:C.B});return;}
 boat(g,x,150,up?g.PI:0);g.arr(x,120,(up?-1:1)*v1,0,C.B,1,'v₁');
 if(s===1)g.arr(300,205,60,0,C.G,g.k(1,1),'流れ v₂');
 if(s===2){g.arr(x+v1,120,34,0,C.G,g.k(2,1),'v₂');g.arr(x,186,104,0,C.O,g.k(2,2),'v₁＋v₂',{w:5});g.pop(120,40,'岸から見ると速い！',g.k(2,2),{c:C.O});}
 if(s===3){g.arr(x-v1,108,34,0,C.G,g.k(3,1),'',{});g.txt(x-v1+16,92,'v₂',{c:C.G,k:g.k(3,1)});g.arr(x,186,-36,0,C.O,g.k(3,2),'v₁－v₂',{w:5});g.pop(120,40,'岸から見るとおそい',g.k(3,2),{c:C.O});}
 if(s===0)g.pop(330,40,'岸から見て v₁',g.k(0,1),{c:C.B});}});
A('K2',{t:'川を渡る船　ななめに進むのはなぜ？',sc:[
 '船首を、向こう岸へまっすぐ向けて、速さv₁で進みます。',
 '進んでいる間にも、|川の流れv₂で、右へ流されます。',
 ['岸から見た速度は、|2つの矢印をつないだ、ななめの矢印になります。','$v=\\sqrt{v_1^2+v_2^2}$'],
 '船は、ななめに進みます。|でも、船首は、ずっと向こう岸を向いたままですね。',
 ['川を渡る時間は、|岸に垂直な速さv₁だけで決まります。|流れが速くても、渡る時間は変わりません。','$t=\\dfrac{\\text{川幅}}{v_1}$']],
draw:function(g){var C=g.C,s=g.s,y1=50,y2=250;river(g,y1,y2,s?g.T*26:0);
 var t=s===4?g.t%4:(s===0?g.t%3.6:g.T%3.6),v1=62,v2=s?46:0,X=130,y=y2-22-Math.min(v1*t,170),x=X+v2*Math.min(t,170/v1);
 if(s===2){x=150;y=215;}
 function b(x,y){boat(g,x,y,-g.PI/2);}
 if(s===4){[[90,20,'おそい流れ'],[290,60,'速い流れ']].forEach(function(q){var tt=Math.min(t,170/v1);b(q[0]+q[1]*tt,y);g.line(q[0],228,q[0]+q[1]*2.74,58,{dash:1,c:C.O});g.arr(q[0]+q[1]*tt,y,0,-50,C.B,1,'');g.txt(q[0]+30,274,q[2],{z:13});});g.dim(30,y1,30,y2,'川幅',g.k(4,1));g.pop(240,25,'同時に着く！',g.k(4,2),{c:C.P});return;}
 if(s>=1&&s!==2)g.line(X,228,X+46*2.74,58,{dash:1,c:C.O,k:s===3?1:g.k(1,1)});
 b(x,y);if(s!==2){g.arr(x,y,0,-62,C.B,1,'v₁');if(s>=1)g.arr(x,y,46,0,C.G,s===1?g.k(1,1):1,'v₂');if(s===3)g.arr(x,y,46,-62,C.O,1,'v');}
 else{g.arr(x,y,0,-124,C.B,1,'v₁',{a:'r',lx:-12});g.arr(x,y-124,92,0,C.G,g.k(2,0),'v₂');g.arr(x,y,92,-124,C.O,g.k(2,1),'v',{w:5,ly:-14});g.pop(370,170,'岸から見た速度',g.k(2,1),{c:C.O,tx:x+50,ty:y-66});}
 if(s===3)g.pop(380,110,'船首は まっすぐ前',g.k(3,1),{c:C.B,tx:x+12,ty:y-14});}});
A('K3',{t:'ななめの速度を、2つに分けよう',sc:[
 'ボールが、ななめに、速さvで進んでいます。',
 '横から光を当てて、|ボールの影を見てみましょう。下の影は横向きに、|左の影は縦向きに動きます。',
 '影の速さが、|横の成分v_xと、|縦の成分v_yです。',
 ['矢印の先から、軸に垂直な線をおろすと、|直角三角形ができます。|横はコサイン、|縦はサインです。','$v_x=v\\cos\\theta\\qquad v_y=v\\sin\\theta$'],
 '1つのななめの動きは、|横の動きと縦の動きが、同時に起きているのと同じです。だから、別々に考えていいのです。'],
draw:function(g){var C=g.C,s=g.s,O=[70,245],th=g.rad(35),v=62,t=g.t%2.7;if(s===2||s===3)t=1;var d=v*t*1.3,x=O[0]+30+d*Math.cos(th),y=O[1]-25-d*Math.sin(th);
 g.arr(O[0],O[1],370,0,C.K,1,'x',{w:1.6});g.arr(O[0],O[1],0,-215,C.K,1,'y',{w:1.6});
 if(s>=1){var k=s===1?g.k(1,1):1,k2=s===1?g.k(1,2):1;g.line(x,y,x,O[1],{dash:1,c:C.S,k:k});g.line(x,y,O[0],y,{dash:1,c:C.S,k:k2});g.alpha(k,function(){g.circ(x,O[1],8,{f:'#cdd',w:1.4});});g.alpha(k2,function(){g.circ(O[0],y,8,{f:'#cdd',w:1.4});});}
 var L=130,vx=L*Math.cos(th),vy=L*Math.sin(th);
 if(s>=2){g.arr(x,O[1],vx,0,C.O,s===2?g.k(2,1):1,'v_x',{ly:-14,a:'r'});g.arr(O[0],y,0,-vy,C.G,s===2?g.k(2,2):1,'v_y');}
 if(s===3){g.line(x+vx,y,x+vx,y-vy,{dash:1,c:C.S,k:g.k(3,0)});g.line(x,y,x+vx,y,{dash:1,c:C.S,k:g.k(3,0)});g.ang(x,y,36,0,35,'θ',{k:g.k(3,1)});g.pop(x+vx/2+10,y+26,'v cosθ',g.k(3,2),{c:C.O});g.pop(x+vx+62,y-vy/2,'v sinθ',g.k(3,3),{c:C.G});}
 g.arr(x,y,vx,-vy,C.B,1,'v');g.ball(x,y,10);
 if(s===4)g.pop(350,60,'横と縦は 別々に考えてよい',g.k(4,1),{c:C.B});}});
A('K4',{t:'相対速度　「見る人」を止めて考えよう',sc:[
 '自動車Aと、自動車Bが、同じ向きに走っています。|Bのほうが、少し速いですね。',
 'Aに乗っている人から見ると、|自分は止まっていて、まわりの景色が後ろへ流れます。',
 ['すると、Bは、|ゆっくり前へ進むように見えます。|これが、Aから見たBの相対速度です。','$v_{AB}=v_B-v_A$'],
 ['作図では、|矢印の根もとをそろえて、|Aの先からBの先へ、矢印を引きます。','$v_{AB}=v_B-v_A$'],
 ['Bが、向こうから走ってくるときは、|とても速くすれちがって見えます。|逆向きの速度は、マイナスで入れます。','$v_{AB}=(-v_B)-v_A$']],
draw:function(g){var C=g.C,s=g.s,y=170,va=46,vb=70,rel=s===1||s===2||s===4,bg=rel?-g.T*va*1.4:0;
 g.line(0,y,480,y,{w:3,c:C.S});for(var i=0;i<9;i++){var x=((i*70+bg)%630+630)%630-60;g.line(x,y-80,x,y,{c:'#c9b79a',w:4});g.circ(x,y-88,14,{f:'#cfe8c4',c:'#a8cf98',w:1.5});g.line(x+20,y+9,x+45,y+9,{c:C.L,w:4});}
 if(s===3){g.rect(0,40,480,250,{f:'#fff',c:0,al:.86});g.arr(100,130,110,0,C.N,1,'');g.txt(155,112,'v_A',{c:C.N});g.arr(100,170,200,0,C.O,g.k(3,1),'');g.txt(200,190,'v_B',{c:C.O,k:g.k(3,1)});g.line(100,110,100,190,{dash:1,c:C.S});g.arr(210,150,90,0,C.P,g.k(3,2),'',{w:5});g.line(210,130,210,152,{dash:1,c:C.S,k:g.k(3,2)});g.line(300,170,300,152,{dash:1,c:C.S,k:g.k(3,2)});g.pop(330,95,'v_{AB}（Aから見たB）',g.k(3,2),{tx:262,ty:146});return;}
 var t=g.t%4.4,ax=s===0?90+va*(t):s===4?120:150,bx=s===0?70+vb*1.2*t:s===1?230:s===2?200+(vb-va)*1.5*Math.max(0,t):500-g.since(4,1)%2.4*230;
 g.car(ax,y,66,{lab:'A',f:'#cfe3ff',h:22});g.man(ax-8,y-28,20,{one:1});g.car(bx,y+(s===0?46:46),66,{lab:'B',f:'#ffe0c0',h:22});g.line(0,y+48,480,y+48,{w:3,c:C.S});
 if(s===0){g.arr(ax+38,y-22,va,0,C.N,1,'v_A');g.arr(bx+38,y+24,vb,0,C.O,1,'v_B');}
 if(s===1){g.pop(ax,60,'自分は止まっている',g.k(1,1),{c:C.N,tx:ax,ty:y-52});g.harr(330,90,-70,0,C.S,g.k(1,1),'景色');}
 if(s===2){g.arr(bx+38,y+24,40,0,C.P,g.k(2,1),'v_{AB}');g.pop(200,60,'Aから見ると ゆっくり前へ',g.k(2,2),{tx:bx,ty:y+14});}
 if(s===4){g.arr(bx-38,y+24,-90,0,C.P,g.k(4,1),'');g.pop(250,60,'すごい速さで すれちがう',g.k(4,1),{});}}});
A('K5',{t:'電車から見る雨は、どうしてななめ？',sc:[
 '雨が、まっすぐ下に降っています。|電車は、右へ走っています。',
 '電車の中の人になってみましょう。|自分は止まって見えるので、外のものはみんな、電車と逆の左向きに動いて見えます。',
 '雨も、下へ落ちながら、|左へ流れるので、ななめに降って見えます。',
 ['矢印でかくと、|雨の速度v_Bに、|電車の速度を逆向きにした矢印を、つなぎます。|これが、電車から見た雨の速度です。','$\\vec v_{AB}=\\vec v_B-\\vec v_A$'],
 ['電車が速くなるほど、|かたむきは大きくなります。|雨が真横から来るように見えるのは、このためです。','$\\tan\\theta=\\dfrac{v_A}{v_B}$']],
draw:function(g){var C=g.C,s=g.s,in_=s===1||s===2||s===4,va=s===4?g.lerp(60,230,g.k(4,1,3)):110,vb=150,T=g.T;
 if(s===3){g.arr(210,60,0,120,C.B,g.k(3,1),'v_B（雨）');g.arr(210,180,-110,0,C.N,g.k(3,2),'',{});g.txt(150,200,'－v_A',{c:C.N,k:g.k(3,2)});g.arr(210,60,-110,120,C.P,g.k(3,3),'',{w:5});g.pop(75,95,'電車から見た雨',g.k(3,3),{tx:155,ty:118});g.ang(210,60,40,-90,-132,'θ',{k:g.k(3,3)});g.arr(330,150,90,0,C.O,1,'');g.txt(375,170,'電車 v_A',{c:C.O});return;}
 g.floor(0,480,270);var L=22,dx=in_?-va/vb:0;for(var i=0;i<26;i++)for(var j=0;j<6;j++){var y=((j*52+i*23+T*vb)%312)-20,x=(((i*24+(in_?-T*va:0)+j*7)%624)+624)%624-70;g.line(x,y,x+dx*L*-1*-1,y+L,{c:'#7fb6dc',w:1.8});}
 var tx=in_?240:((T*110)%700)-120;g.rect(tx-120,95,240,150,{f:in_?'rgba(255,255,255,.0)':'#ffe9b8',w:3});if(in_){g.rect(0,0,tx-120,300,{f:'#fff',c:0,al:.75});g.rect(tx+120,0,300,300,{f:'#fff',c:0,al:.75});g.rect(tx-120,0,240,95,{f:'#ffe9b8',c:0});g.rect(tx-120,205,240,45,{f:'#ffe9b8',c:0});g.rect(tx-120,95,240,110,{w:3});g.man(tx+70,244,86);}
 else{for(i=0;i<3;i++)g.rect(tx-104+i*74,115,58,60,{f:'#dff0fb',w:1.6});g.arr(tx+124,170,60,0,C.O,1,'v_A');}
 for(i=0;i<4;i++)g.circ(tx-84+i*56,255,13,{f:'#778'});
 if(s===0)g.pop(80,40,'雨は まっすぐ下',1,{c:C.B});if(s===1)g.pop(100,40,'電車の中から見ると…',g.k(1,0),{c:C.O});
 if(s===2)g.pop(100,50,'ななめに見える！',g.k(2,1),{c:C.P,tx:200,ty:140});if(s===4)g.pop(110,50,'速いほど かたむく',g.k(4,1),{c:C.P});}});
A('K6',{t:'川をまっすぐ渡るには？　いちばん早く渡るには？',sc:[
 'いちばん早く渡るには、|船首を、岸に垂直に向けます。流されますが、時間は最短です。',
 ['岸に垂直な速さが、いちばん大きくなるからです。','$t=\\dfrac{\\text{川幅}}{v}$'],
 'では、真向かいに着くには、どうすればいいでしょう？|船首を、少し上流に向けます。',
 ['船の速度vの、横の成分と、|流れの速さuが、ちょうど打ち消しあうようにします。|残った速さで、まっすぐ進みます。','$v\\sin\\theta=u$'],
 ['岸から見た速さは、|三平方の定理で、ルート[v²－u²=>ブイの二乗マイナスユーの二乗]です。|最短の時間より、少し長くかかります。','$\\sqrt{v^2-u^2}$']],
draw:function(g){var C=g.C,s=g.s,y1=45,y2=250;river(g,y1,y2,g.T*26);var v=80,u=44,th=Math.asin(u/v),w=Math.sqrt(v*v-u*u),st=s>=2,t=g.t%4,D=170,x0=170,V=st?w:v,tt=Math.min(t,D/V);
 if(s===3)tt=0;if(s===2)tt=g.since(2,1)>0?Math.min(g.since(2,1)%4,D/V):0;
 var x=x0+(st?0:u*tt),y=y2-22-V*tt,rot=-g.PI/2-(st?th*(s===2?g.k(2,1):1):0);g.line(x0,y2-22,st?x0:x0+u*D/V,y2-22-D,{dash:1,c:C.O});
 boat(g,x,y,rot);var k=1.35;
 if(!st){g.arr(x,y,0,-v*.9,C.B,1,'v');g.arr(x,y,u*.9,0,C.G,1,'u');if(s===0)g.pop(370,60,'最短時間',g.k(0,1),{c:C.B});else g.pop(370,60,'垂直な速さが最大',1,{c:C.B});}
 else{g.arr(x,y,-v*k*Math.sin(th),-v*k*Math.cos(th),C.B,s===2?g.k(2,1):1,'v',{a:'r'});if(s!==2||g.k(2,1)>0)g.arr(x,y,u*k,0,C.G,1,'u');
  if(s===2)g.pop(370,60,'船首を上流へ',g.k(2,1),{c:C.B});
  if(s===3){g.arr(x,y,-u*k,0,C.P,g.k(3,0),'v sinθ',{dash:1,a:'r'});g.line(x-v*k*Math.sin(th),y-v*k*Math.cos(th),x-u*k,y,{dash:1,c:C.S});g.pop(370,190,'横は打ち消しあう',g.k(3,1),{});g.arr(x,y,0,-w*k,C.O,g.k(3,2),'',{w:5});g.ang(x,y,40,90,90+th*180/g.PI,'θ',{});}
  if(s===4){g.arr(x,y,0,-w*k,C.O,1,'',{w:5});g.pop(370,100,'√(v²－u²) でまっすぐ',g.k(4,1),{c:C.O,tx:x+4,ty:y-50});g.pop(370,210,'最短より少し長い',g.k(4,2),{c:C.S});}}}});
A('K7',{t:'加速度って、なに？',sc:[
 '台車が、だんだん速くなっています。|1秒ごとの速さを、見てみましょう。',
 ['1秒ごとに、|速さが、2メートルまいびょうずつ、ふえていますね。|この「1秒あたりの変化」が、加速度です。','$a=\\dfrac{v-v_0}{t}$'],
 '速度の矢印は、|1秒ごとに、同じ長さずつ長くなります。|そのふえた分が、加速度です。',
 'こんどは、ブレーキをかけます。|速度の矢印が、だんだん短くなりますね。',
 ['このとき加速度は、|運動と逆向き。つまりマイナスです。|加速度のマイナスは、「おそくなる」ではなく、「逆の向き」という意味です。','$a<0$']],
draw:function(g){var C=g.C,s=g.s,y=190,br=s>=3,T=g.t%5.2,t=Math.min(T,4),v0=br?10:2,a=br?-2:2,v=v0+a*t,x=45+(v0*t+a*t*t/2)*14;
 g.line(0,y,480,y,{w:3,c:C.S});for(var i=0;i<=4;i++){var xi=45+(v0*i+a*i*i/2)*14;if(i<=t+.01||s>=1){g.line(xi,y,xi,y+8);g.txt(xi,y+18,i+'秒',{z:12,k:1});var vi=v0+a*i;if(i<=t+.01){g.alpha(.3,function(){g.car(xi,y,44,{});});g.txt(xi,y+38,vi+'m/s',{z:12,c:C.B});if((s===2||s===3||s===4)&&vi>0)g.arr(xi,y-50-i*22,vi*9,0,C.B,1,'');if(s===2&&i>0)g.arr(xi+(vi-2)*9,y-50-i*22,18,0,C.R,g.k(2,1),'');}}}
 g.car(x,y,44,{});if(v>.2)g.arr(x+24,y-24,v*9,0,C.B,1,'v');
 if(s===1)g.pop(150,60,'1秒ごとに ＋2m/s',g.k(1,1),{c:C.B});if(s===1)g.pop(340,60,'a＝2m/s²',g.k(1,2),{c:C.R});
 if(s===2)g.pop(360,50,'赤い分＝加速度',g.k(2,2),{c:C.R});
 if(s===4){g.harr(x+10,y-44,-60,0,C.R,g.k(4,1),'a');g.pop(350,40,'進む向きと逆 → マイナス',g.k(4,1),{c:C.R});}}});
A('K8',{t:'v－tグラフ　傾きと面積の意味',sc:[
 '台車が、だんだん速くなって、|そのあと、一定の速さで走ります。グラフも、同時にかいてみましょう。',
 ['グラフの傾きは、|1秒あたりの速度の変化。つまり、加速度です。','$\\text{傾き}=a$'],
 '水平なところは、|速さが変わらないので、加速度は0です。',
 ['次は、面積です。|うすい長方形は、「速さ×短い時間」なので、その間に進んだ距離です。','$\\text{面積}=v\\times\\Delta t$'],
 ['ぜんぶ足すと、|グラフの下の面積が、進んだ距離になります。','$\\text{面積}=\\text{移動距離}$']],
draw:function(g){var C=g.C,s=g.s,X=80,Y=200,w=330,h=120,T1=2.4,T2=5.2,V=90,sx=w/T2*.94;
 function vv(t){return t<T1?V*t/T1:V;}function xx(t){return t<T1?V*t*t/T1/2:V*T1/2+V*(t-T1);}
 var t=s===0?Math.min(g.t*.75%6.4,T2):T2;g.axes(X,Y,w+20,h+10,'t','v');
 if(s>=3){var n=s===3?13:26,k=s===3?g.k(3,1,2):1;for(var i=0;i<n;i++)if(i<n*k){var tt=(i+.5)*T2/n;g.rect(X+i*T2/n*sx,Y-vv(tt),T2/n*sx,vv(tt),{f:'#ffe2b0',c:s===3?C.O:'#f3cf8f',w:1});}if(s===4){g.alpha(g.k(4,1),function(){g.poly([[X,Y],[X+T1*sx,Y-V],[X+T2*sx,Y-V],[X+T2*sx,Y]],{f:'#ffd27a',c:0});});g.pop(X+200,Y-45,'面積＝進んだ距離',g.k(4,1),{c:C.O});}}
 g.path([[X,Y],[X+Math.min(t,T1)*sx,Y-vv(Math.min(t,T1))]].concat(t>T1?[[X+t*sx,Y-V]]:[]),{c:C.B,w:3.6});
 if(s===0)g.circ(X+t*sx,Y-vv(t),6,{f:C.B});
 if(s===1||s===2){g.line(X+.7*sx,Y-vv(.7),X+1.8*sx,Y-vv(.7),{dash:1,k:s===1?g.k(1,0):1});g.line(X+1.8*sx,Y-vv(.7),X+1.8*sx,Y-vv(1.8),{dash:1,k:s===1?g.k(1,0):1});if(s===1)g.pop(X+230,Y-40,'傾き＝加速度 a',g.k(1,1),{c:C.R,tx:X+1.8*sx,ty:Y-vv(1.2)});else g.pop(X+230,Y-40,'水平 → 加速度0',g.k(2,1),{c:C.R,tx:X+3.8*sx,ty:Y-V+4});}
 if(s===3)g.pop(X+80,40,'v×Δt＝この間に進んだ距離',g.k(3,1),{c:C.O,tx:X+3.8*sx,ty:Y-60});
 var tc=s===0?t:Math.min(g.t%6.4,T2);g.line(20,275,460,275,{w:2,c:C.S});g.car(50+xx(tc)*.98,275,40,{});}});
A('K9',{t:'等加速度運動の3つの公式は、グラフから出てくる',sc:[
 '初速度v₀、加速度aで、速くなっていく台車のグラフです。|たての切片がv₀、|傾きがaです。',
 ['t秒間に、速度は、|atだけふえます。|だから、はじめのv₀に足して、1つ目の公式です。','$v=v_0+at$'],
 ['進んだ距離は、面積です。|下の長方形が、v₀t。|上の三角形が、{1/2}[at²=>エーティーの二乗]です。','$x=v_0t+\\frac{1}{2}at^2$'],
 ['この2つの式から、tを消すと、|3つ目の公式になります。|時間がわからないときに便利です。','$v^2-v_0^2=2ax$'],
 'どれを使うか、まよったら、|問題に出てこない文字をさがします。|その文字が入っていない公式を選びましょう。'],
draw:function(g){var C=g.C,s=g.s,X=90,Y=205,w=230,v0=48,at=92;
 if(s===4){[['v＝v₀＋at','x がない'],['x＝v₀t＋{1/2}at²','v がない'],['v²－v₀²＝2ax','t がない']].forEach(function(q,i){g.rect(40,40+i*78,230,58,{f:'#eef6ff',c:C.B});g.txt(155,69+i*78,q[0],{z:20,st:0});g.pop(375,69+i*78,q[1]+' とき',g.k(4,i?2:1,.4+i*.5),{c:C.O,tx:272,ty:69+i*78});});return;}
 g.axes(X,Y,w+50,170,'t','v');
 if(s===2){g.rect(X,Y-v0,w*g.k(2,1,1),v0,{f:'#cfe6ff',c:C.B,w:1.4});g.alpha(g.k(2,2),function(){g.poly([[X,Y-v0],[X+w,Y-v0],[X+w,Y-v0-at]],{f:'#ffe0b0',c:C.O,w:1.4});});g.txt(X+w/2,Y-v0/2,'v₀t',{k:g.k(2,1),z:17});g.txt(X+w*.7,Y-v0-at*.24,'{1/2}at²',{k:g.k(2,2)});}
 var k=s===0?g.k(0,0,2.5):1;g.line(X,Y-v0,X+w,Y-v0-at,{c:C.B,w:3.6,k:k});g.txt(X-16,Y-v0,'v₀',{k:g.k(0,1),c:C.P});
 if(s===0)g.pop(X+110,60,'傾き＝a',g.k(0,2),{c:C.R,tx:X+130,ty:Y-v0-at*.55});
 if(s>=1){g.line(X,Y-v0,X+w,Y-v0,{dash:1,c:C.S});g.line(X+w,Y,X+w,Y-v0-at,{dash:1,c:C.S});g.txt(X+w,Y+13,'t',{});}
 if(s===1){g.arr(X+w+14,Y-v0,0,-at,C.O,g.k(1,1),'',{});g.txt(X+w+34,Y-v0-at/2,'at',{c:C.O,k:g.k(1,1),z:18});g.arr(X+w+14,Y,0,-v0,C.P,g.k(1,2),'');g.txt(X+w+34,Y-v0/2,'v₀',{c:C.P,k:g.k(1,2),z:18});g.txt(X+w-16,Y-v0-at-8,'v',{z:18});}
 if(s===3){g.pop(240,60,'t を消す',g.k(3,0),{c:C.O});g.pop(390,120,'時間が出ない問題に',g.k(3,2),{c:C.B});}
 var t=g.t%4,q=Math.min(t,3)/3;g.line(20,280,460,280,{c:C.S});g.car(50+(v0*q+at*q*q/2)*3.4,280,38,{h:12});}});
A('K10',{t:'行って戻る運動　折り返す点では何が起きる？',sc:[
 'なめらかな坂を、ボールがのぼって、また戻ってきます。',
 '右向きを正とします。|加速度は、行きも帰りも、ずっと左向きです。向きも大きさも変わりません。',
 ['だから、速度の矢印は、だんだん短くなって、|いちばん遠い点で、0になります。','$v=0\\ (\\text{折り返す点})$'],
 '折り返すと、速度は左向き。|つまりマイナスになります。',
 ['加速度がずっと同じなので、行きも帰りも、|同じ公式を、そのまま使えます。xは道のりではなく、出発点からの位置です。','$x=v_0t+\\frac{1}{2}at^2\\ (a<0)$']],
draw:function(g){var C=g.C,s=g.s,P=g.slope(30,250,430,14,{ang:0}),v0=170,a=-62,Te=-2*v0/a,t=g.t%(Te+.6);if(s===2)t=Math.min(g.t,Te/2);if(s===3)t=Te/2+Math.min(g.t*.7%3.4,Te/2);t=Math.min(t,Te);
 var x=v0*t+a*t*t/2,v=v0+a*t,p=P(40+x,13),q=P(40+x,44),r=P(40+x,74),m=P(40+x,26);g.ball(p[0],p[1],13);
 if(Math.abs(v)>8)g.arr(q[0],q[1],P.u[0]*v*.5,P.u[1]*v*.5,C.B,1,v>0?'v（＋）':'v（－）');else g.pop(q[0]-10,q[1]-52,'v＝0',1,{c:C.B,tx:p[0],ty:p[1]-13});
 if(s>=1)g.harr(r[0],r[1],-P.u[0]*58,-P.u[1]*58,C.R,s===1?g.k(1,1):1,'a');
 if(s===1)g.pop(130,60,'加速度は いつも左向き',g.k(1,1),{c:C.R});if(s===3)g.pop(130,60,'帰りの速度はマイナス',g.k(3,1),{c:C.B});
 if(s===4){var o=P(40,0),e=P(40+x,0);g.dim(o[0],o[1]+16,e[0],e[1]+16,'x',1,{ly:12,lc:C.O});g.pop(130,60,'x は出発点からの位置',g.k(4,1),{c:C.O});}}});
A('K11',{t:'折り返す運動のグラフ　上の面積と下の面積',sc:[
 '右へ進んで、折り返して、左へ戻る運動です。グラフは、|時間の軸を、上から下へつきぬけます。',
 ['軸と交わるところは、|v＝0。いちばん遠くに来た時刻です。','$v=0$'],
 '軸より上の面積は、|右へ進んだ距離です。',
 '軸より下の面積は、|左へ戻った距離です。',
 ['引き算すると、|出発点からの位置、つまり変位。|足し算すると、|実際に動いた長さ、道のりです。','$\\text{変位}=\\text{上}-\\text{下}\\qquad \\text{道のり}=\\text{上}+\\text{下}$']],
draw:function(g){var C=g.C,s=g.s,X=80,Y=125,w=300,h=78,Te=5,t=(s===0?Math.min(g.t%6.2,Te):s===1?Te/2:s===2?Math.min(g.since(2,0),2.5):s===3?2.5+Math.min(g.since(3,0),2.5):Math.min(g.t%6.2,Te)),sx=w/Te;
 function v(t){return h*(1-t/2.5);}function xx(t){return 1.35*(h*t-h*t*t/5);}
 g.axes(X,Y,w+50,100,'t','v',{ny:95});
 var up=function(q){var e=Math.min(q,2.5);g.poly([[X,Y],[X,Y-h],[X+e*sx,Y-v(e)],[X+e*sx,Y]],{f:'#ffe0b0',c:0});},dn=function(q){if(q>2.5)g.poly([[X+2.5*sx,Y],[X+q*sx,Y],[X+q*sx,Y-v(q)]],{f:'#cfe0ff',c:0});};
 if(s===2)up(t);if(s===3){up(2.5);dn(t);}if(s===4){up(5);dn(5);g.txt(X+40,Y-24,'上',{z:17,c:C.O});g.txt(X+w-36,Y+24,'下',{z:17,c:C.N});}
 g.line(X,Y-h,X+(s===0?t:Te)*sx,Y-v(s===0?t:Te),{c:C.B,w:3.6});g.circ(X+t*sx,Y-v(t),6,{f:C.B});
 if(s===0)g.pop(330,45,'v がマイナスになる',g.k(0,1)*(t>2.5?1:.6),{c:C.B,tx:X+3.6*sx,ty:Y+30});
 if(s===1)g.pop(320,50,'v＝0：いちばん遠い',g.k(1,1),{tx:X+2.5*sx,ty:Y});
 if(s===2)g.pop(290,45,'右へ進んだ距離',g.k(2,1),{c:C.O,tx:X+50,ty:Y-30});if(s===3)g.pop(300,45,'左へ戻った距離',g.k(3,1),{c:C.N,tx:X+w-30,ty:Y+22});
 if(s===4){g.pop(230,30,'変位＝上－下',g.k(4,1),{c:C.P});g.pop(390,50,'道のり＝上＋下',g.k(4,3),{c:C.G});}
 g.line(60,272,460,272,{c:C.S});g.line(90,266,90,278);g.txt(90,288,'出発点',{z:11});if(s===4){g.arr(90,248,xx(Math.min(t,2.5)),0,C.O,1,'',{w:2.4,h:8});if(t>2.5)g.arr(90+xx(2.5),256,xx(t)-xx(2.5),0,C.N,1,'',{w:2.4,h:8});}g.ball(90+xx(t)*2,264,8);}});
function fall(o){A(o.code,o);}
A('K12',{t:'自由落下　重い球と軽い球、どちらが先？',sc:[
 '重い球と軽い球を、同時に、静かに落とします。どちらが先に着くと思いますか？',
 '落としてみましょう。|なんと、同時に着きました。空気の抵抗がなければ、重さは関係ありません。',
 ['1秒ごとに写真をとると、|間かくが、どんどん広がります。だんだん速くなっている証拠です。','$y=\\frac{1}{2}gt^2$'],
 ['速さは、1秒ごとに、|9.8m/sずつふえます。|このふえ方が、重力加速度gです。','$v=gt$'],
 ['初速度0、加速度gの、等加速度運動。|だから、公式のaをgに、v₀を0にするだけです。','$v=gt\\quad y=\\frac{1}{2}gt^2\\quad v^2=2gy$']],
draw:function(g){var C=g.C,s=g.s,G=48,y0=36,gy=278,tm=Math.sqrt(2*(gy-14-y0)/G);
 g.floor(20,460,gy);
 if(s<=1){var t=s?Math.min(g.since(1,0)%4.4,tm):0,y=y0+G*t*t/2;g.line(100,20,260,20,{w:3});g.ball(140,y,17,{f:'#8a95a5',lab:'重'});g.ball(230,y,9,{f:'#ffd08a'});g.txt(255,y,'軽',{z:13});if(s===0)g.pop(370,90,'どっちが先？',1,{c:C.B});if(s===1)g.pop(370,190,'同時！',g.k(1,1),{});return;}
 var t=s===4?g.t%4:Math.min(g.t*.9%4.6,3.1);t=Math.min(t,tm);g.arr(330,y0,0,235,C.K,1,'y',{w:1.4});
 for(var i=0;i<=3;i++){if(i<=t||s!==2){var y=y0+G*i*i/2;g.alpha(i<=t?.9:.25,function(){g.ball(140,y,10);});g.txt(95,y,i+'秒',{z:13});if(s===2&&i>0)g.dim(175,y0+G*(i-1)*(i-1)/2,175,y,'',g.k(2,1),{c:C.O});if(s>=3&&i>0)g.arr(140,y,0,i*20,C.B,i<=t?1:.0001,(9.8*i).toFixed(1)+'m/s');}}
 g.ball(140,y0+G*t*t/2,10,{f:'#ffb070'});
 if(s===2)g.pop(280,150,'間かくが広がる\n＝速くなっている',g.k(2,1),{c:C.O});
 if(s===3)g.pop(400,110,'1秒ごとに ＋9.8m/s',g.k(3,1),{c:C.B});if(s===4)g.pop(400,120,'a → g、v₀ → 0',g.k(4,1),{});}});
A('K13',{t:'投げ下ろし　自由落下とどこがちがう？',sc:[
 '左は静かに落とす自由落下、|右は、下向きに勢いをつけた、投げ下ろしです。',
 '同時にスタートします。|投げ下ろしのほうが、先に行きますね。',
 ['でも、加速度は、|どちらも同じgです。手をはなれたあとは、重力しかはたらかないからです。','$a=g$'],
 ['ちがうのは、はじめの速さだけ。|自由落下のgtに、初速度v₀が足されます。','$v=v_0+gt$'],
 ['落ちる距離にも、|v₀tの分が足されます。|v₀を0にすると、自由落下の式に戻ります。','$y=v_0t+\\frac{1}{2}gt^2$']],
draw:function(g){var C=g.C,s=g.s,G=34,v0=44,y0=34,T=s===0?0:Math.min((g.t*.95)%3.6,2.55),y1=y0+G*T*T/2,y2=y1+v0*T;g.floor(20,460,284);g.line(100,18,290,18,{w:3});g.line(100,y0,300,y0,{dash:1,c:C.L});
 g.txt(60,34,'自由落下',{z:12});g.txt(325,34,'投げ下ろし',{z:12});
 if(s===0)g.arr(250,y0,0,v0+10,C.B,g.k(0,1),'v₀');
 if(s>=1){if(s<4){g.arr(130,y1,0,G*T*.8+.01,C.B,1,s===3?'gt':'');var k=s===3?1:1;g.arr(250,y2,0,(G*T)*.8+.01,C.B,1,s===3?'gt':'',{});if(s===3)g.arr(262,y2,0,v0*.8,C.O,g.k(3,1),'v₀');}
  if(s===2){g.harr(95,y1-6,0,42,C.R,g.k(2,1),'g');g.harr(290,y2-6,0,42,C.R,g.k(2,1),'g');g.pop(400,90,'加速度はどちらも g',g.k(2,1),{c:C.R});}
  if(s===3)g.pop(400,90,'v₀ が足される',g.k(3,1),{c:C.O});
  if(s===4){g.dim(160,y0,160,y1,'',1,{c:C.B});g.txt(195,(y0+y1)/2,'{1/2}gt²',{c:C.B,z:13});g.dim(285,y0,285,y1,'',1,{c:C.B});g.dim(285,y1,285,y2,'',1,{c:C.O});g.txt(306,(y1+y2)/2,'v₀t',{c:C.O});g.pop(410,90,'v₀t の分だけ先へ',g.k(4,1),{c:C.O});}
  if(s===1)g.pop(400,90,'投げ下ろしが先',g.k(1,1),{c:C.B});}
 g.ball(130,y1,11);g.ball(250,y2,11,{f:'#ffb070'});}});
A('K14',{t:'投げ上げ　最高点では何が起きている？',sc:[
 'ボールを、真上に投げ上げます。|上がって、止まって、落ちてきますね。',
 '上向きを正とします。|加速度は、のぼりも、最高点でも、くだりも、ずっと下向きにgです。',
 ['上向きの速さは、|1秒ごとに9.8m/sずつへって、|最高点で0になります。','$v=v_0-gt$'],
 ['最高点までの時間は、|v＝0とおけば、わかります。','$0=v_0-gt_1\\ \\Rightarrow\\ t_1=\\dfrac{v_0}{g}$'],
 'くだりは、のぼりの逆再生です。|同じ高さでは、速さが同じ。|だから、戻るまでの時間は2倍、戻ったときの速さはv₀です。',
 ['最高点で、止まっているのは一瞬だけ。|加速度は0ではありません。まちがえやすいので、気をつけましょう。','$v=0\\ \\text{でも}\\ a=-g$']],
draw:function(g){var C=g.C,s=g.s,v0=165,G=66,y0=262,tp=v0/G,t=Math.min(g.t%(2*tp+.5),2*tp);if(s===2||s===3)t=Math.min(g.t*.9,tp);if(s===5)t=tp;var y=y0-v0*t+G*t*t/2,v=v0-G*t,x=190+(t>tp?34:0)*Math.min(1,(t-tp)*4);
 g.floor(60,420,276);var yt=y0-v0*tp/2;g.line(110,yt,330,yt,{dash:1,c:C.L});
 if(s===4){for(var i=0;i<4;i++){var q=i*tp/4,yy=y0-v0*q+G*q*q/2,vv=(v0-G*q)*.32;g.alpha(.35,function(){g.ball(190,yy,9);g.ball(224,yy,9);});g.arr(178,yy,0,-vv,C.B,1,'',{w:2.4,h:8});if(t>tp)g.arr(238,yy,0,vv,C.O,1,'',{w:2.4,h:8});}g.pop(390,120,'同じ高さなら\n同じ速さ',g.k(4,1),{c:C.B});g.pop(90,110,'往復は 2t₁',g.k(4,2),{c:C.O});}
 g.ball(x,y,12);if(s!==4&&Math.abs(v)>6)g.arr(x+20,y,0,-v*.42,C.B,1,'v');
 if(s>=1&&s!==4)g.harr(x-26,y-10,0,44,C.R,s===1?g.k(1,1):1,'');if(s>=1&&s!==4)g.txt(x-46,y+12,'g',{c:C.R,k:s===1?g.k(1,1):1});
 if(s===1)g.pop(380,90,'いつも下向きに g',g.k(1,1),{c:C.R});if(s===2)g.pop(380,70,'最高点で v＝0',g.k(2,2),{c:C.B,tx:200,ty:yt});
 if(s===3){g.pop(380,70,'v＝0 とおく',g.k(3,1),{c:C.B,tx:206,ty:yt});g.dim(120,y0,120,yt,'t₁',g.k(3,1),{lx:-18});}
 if(s===5)g.pop(370,110,'v＝0 でも\n重力ははたらく',g.k(5,1),{c:C.R,tx:174,ty:y+20});}});
A('K15',{t:'水平投射　横と縦を別々に見よう',sc:[
 'がけの上から、ボールを水平に投げます。|曲線をえがいて落ちていきますね。',
 '真上から見た影は、|同じ間かくで進みます。横は、等速運動です。',
 '横から見た影は、|どんどん速くなります。縦は、自由落下です。',
 'その証拠に、|となりで静かに落とした球と、いつも同じ高さです。|だから、同時に地面に着きます。',
 ['横は、v₀t。|縦は、{1/2}[gt²=>ジーティーの二乗]。別々に計算します。','$x=v_0t\\qquad y=\\frac{1}{2}gt^2$'],
 ['速さは、横のv₀と、|縦のgtを、合成して求めます。|速く投げても、落ちる時間は変わりません。高さだけで決まります。','$v=\\sqrt{v_0^2+(gt)^2}$']],
draw:function(g){var C=g.C,s=g.s,x0=90,y0=50,G=50,v0=105,gy=262,tm=Math.sqrt(2*(gy-10-y0)/G),t=Math.min(g.t%(tm+.8),tm);if(s===5)t=Math.min(g.t*.7,2);var x=x0+v0*t,y=y0+G*t*t/2;
 g.rect(0,y0+11,x0-14,gy-y0-11,{f:'#d9cdb8'});g.floor(x0-14,480,gy);
 g.fn(function(X){var q=(X-x0)/v0;return y0+G*q*q/2;},x0,x,{c:C.S,w:1.6,dash:1});
 for(var i=0;i<=5;i++){var q=i*.5;if(q>t)break;var X=x0+v0*q,Y=y0+G*q*q/2;g.alpha(.4,function(){g.ball(X,Y,9);});if(s===1||s===4){g.line(X,Y,X,20,{dash:1,c:C.L,k:s===1?g.k(1,0):1});g.circ(X,20,6,{f:C.O,w:1});}if(s===2||s===4){g.line(X,Y,455,Y,{dash:1,c:C.L,k:s===2?g.k(2,0):1});g.circ(455,Y,6,{f:C.G,w:1});}if(s===3){g.alpha(.4,function(){g.ball(x0,Y,9,{f:'#ffb070'});});g.line(x0,Y,X,Y,{c:C.L});}}
 if(s===1)g.pop(320,60,'横は 同じ間かく＝等速',g.k(1,1),{c:C.O});if(s===2)g.pop(330,60,'縦は 自由落下',g.k(2,1),{c:C.G});
 if(s===3){g.ball(x0,y,10,{f:'#ffb070'});g.line(x0,y,x,y,{c:C.P,w:1.4,dash:1});g.pop(350,60,'いつも同じ高さ → 同時に着く',g.k(3,1),{});}
 if(s===4){g.pop(200,50,'x＝v₀t',g.k(4,0),{c:C.O});g.pop(390,140,'y＝{1/2}gt²',g.k(4,1),{c:C.G});}
 if(s===5){g.arr(x,y,70,0,C.O,g.k(5,0),'v₀');g.arr(x,y,0,G*t*.75,C.G,g.k(5,1),'gt',{a:'r',lx:-14});g.arr(x,y,70,G*t*.75,C.B,g.k(5,1,1),'v');g.pop(370,60,'落ちる時間は高さで決まる',g.k(5,2),{});}
 g.ball(x,y,10);}});
A('K16',{t:'斜方投射　ななめに投げた球の進み方',sc:[
 '地面から、ななめ上に、ボールを投げます。',
 ['まず、初速度を、|横のv₀ [cosθ=>コサインシータ]と、|縦のv₀ [sinθ=>サインシータ]に分けます。','$v_x=v_0\\cos\\theta\\qquad v_y=v_0\\sin\\theta$'],
 '飛んでいる間、|横の矢印は、ずっと同じ長さです。|縦の矢印だけが、短くなって、下向きに変わります。',
 ['最高点では、縦の速さが0。|横の速さは残っています。最高点までの時間は、投げ上げと同じ計算です。','$v_0\\sin\\theta-gt_1=0$'],
 ['落ちるまでの時間は、|その2倍です。|横の速さをかけると、飛んだ距離が出ます。','$x=v_0\\cos\\theta\\times2t_1$'],
 '角度を変えてみましょう。|30度、|60度、|そして45度のとき、いちばん遠くまで飛びます。'],
draw:function(g){var C=g.C,s=g.s,x0=50,y0=258,G=52,v0=140,th=g.rad(50);g.floor(20,470,268);
 function P(th,t,v){v=v||v0;return [x0+v*Math.cos(th)*t,y0-v*Math.sin(th)*t+G*t*t/2];}
 function tr(th,te,c,w,v){g.path(Array.from({length:50},function(_,i){return P(th,te*i/49,v);}),{c:c||C.S,w:w||1.8,dash:w?0:1});}
 if(s===5){[[30,1],[60,2],[45,3]].forEach(function(q,i){var a=g.rad(q[0]),T=2*145*Math.sin(a)/G,t=Math.min(g.since(5,q[1])*1.5,T);if(t<=0)return;var c=[C.G,C.B,C.P][i];tr(a,t,c,i===2?3.6:2.4,145);var p=P(a,t,145);g.ball(p[0],p[1],8,{f:c});if(t>=T)g.txt(p[0]+(i===0?-10:i===1?6:0),284,q[0]+'°',{c:c,z:14,a:i===0?'r':i===1?'l':'m'});});g.pop(390,60,'45°が最大！',g.k(5,3),{});return;}
 var Te=2*v0*Math.sin(th)/G,t=s===1?0:s===3?Math.min(g.t,Te/2):Math.min(g.t%(Te+.7),Te),p=P(th,t),vx=v0*Math.cos(th)*.62,vy=(v0*Math.sin(th)-G*t)*.62;
 if(s>1)tr(th,Te);else if(s===0)tr(th,t);
 if(s===1){var L=v0*.95;g.arr(x0,y0,L*Math.cos(th),-L*Math.sin(th),C.B,1,'v₀');g.line(x0+L*Math.cos(th),y0,x0+L*Math.cos(th),y0-L*Math.sin(th),{dash:1,c:C.S});g.arr(x0,y0,L*Math.cos(th),0,C.O,g.k(1,1),'v₀ cosθ',{w:4});g.arr(x0,y0,0,-L*Math.sin(th),C.G,g.k(1,2),'v₀ sinθ',{w:4});g.ang(x0,y0,30,0,50,'θ');}
 if(s>=2){g.arr(p[0],p[1],vx,0,C.O,1,'');if(Math.abs(vy)>5)g.arr(p[0],p[1],0,-vy,C.G,1,'');}
 if(s===2){g.pop(200,40,'横はずっと同じ',g.k(2,1),{c:C.O});g.pop(380,40,'縦だけ変わる',g.k(2,2),{c:C.G});}
 if(s===3)g.pop(250,40,'最高点：縦の速さ 0',g.k(3,0,1),{c:C.G,tx:P(th,Te/2)[0],ty:P(th,Te/2)[1]-10});
 if(s===4){var xe=P(th,Te)[0];g.dim(x0,284,xe,284,'v₀ cosθ × 2t₁',g.k(4,2),{ly:0,lc:C.O});g.pop(220,50,'時間は 2t₁',g.k(4,1),{c:C.G});}
 g.ball(p[0],p[1],10);}});
A('K17',{t:'気球から落とした球は、すぐには落ちない？',sc:[
 '上昇している気球から、小球を静かにはなします。|小球は、すぐ下に落ちるでしょうか？',
 'よく見てください。|はなした直後、小球は、まだ少し上がっています。',
 ['はなす前まで、気球といっしょに、上へ動いていたからです。|その速さが、小球の初速度になります。','$\\text{初速度}=+V\\ (\\text{上向き})$'],
 ['だから、これは、高い所からの「投げ上げ」と同じです。|地面に着く位置は、マイナスhと書きます。','$-h=Vt-\\frac{1}{2}gt^2$'],
 '気球に乗っている人から見ると、|小球は、はじめから、まっすぐ下に落ちていきます。見る人によって、ちがって見えるのですね。'],
draw:function(g){var C=g.C,s=g.s,gy=278,V=26,G=34,y0=165,rel=s===4;
 var t=s===0?0:s===1?Math.min(g.t*.6%3.6,2.4):s===2?0:Math.min(g.t%4.4,3.5),yb=y0-V*t,y=Math.min(gy-8,y0-V*t+G*t*t/2);
 function bal(x,y){g.circ(x,y-62,32,{f:'#ffc9d6'});g.line(x-20,y-38,x-9,y-14,{w:1.4});g.line(x+20,y-38,x+9,y-14,{w:1.4});g.rect(x-11,y-14,22,14,{f:'#d9b27c'});}
 if(rel){bal(150,110);var d=Math.min(g.t%3.2,2.6);g.ball(150,118+G*d*d/2*1.3,8,{f:'#ffb070'});g.man(150,100,24,{one:1});g.pop(330,100,'気球の人からは\nまっすぐ落ちて見える',g.k(4,1),{c:C.B});return;}
 if(s===0)yb=y0-((g.T*12)%1)*0;g.floor(20,460,gy);bal(180,yb);g.arr(225,yb-40,0,-46,C.O,1,'V');
 g.ball(180,y+8,8,{f:'#ffb070'});if(s===0)g.pop(340,130,'すぐ落ちる？',g.k(0,1),{c:C.B,tx:190,ty:y+8});
 if(s===1){g.line(150,y0+8,320,y0+8,{dash:1,c:C.S});g.txt(350,y0+8,'はなした高さ',{z:12});if(t<V/G*2)g.pop(330,110,'まだ上がっている！',g.k(1,1),{});}
 if(s===2){g.arr(180,y+8,0,-46,C.B,g.k(2,1),'V');g.pop(340,130,'初速度は上向きに V',g.k(2,1),{c:C.B});}
 if(s===3){g.line(120,y0+8,300,y0+8,{dash:1,c:C.S});g.txt(100,y0+8,'0',{});g.dim(130,y0+8,130,gy,'h',1,{lx:-14});g.txt(100,gy-10,'－h',{k:g.k(3,1),c:C.P,z:17});var v=V-G*t;if(y<gy-9&&Math.abs(v)>4)g.arr(196,y+8,0,-v*1.1,C.B,1,'v');g.pop(350,60,'投げ上げと同じ',g.k(3,0),{c:C.B});}}});
A('K18',{t:'斜面に落ちる水平投射',sc:[
 '45度の斜面の上から、ボールを水平に投げます。|どこに落ちるでしょうか？',
 ['動き方は、いつもの水平投射です。|横はv₀t、|縦は{1/2}[gt²=>ジーティーの二乗]です。','$x=v_0t\\qquad y=\\frac{1}{2}gt^2$'],
 ['ここで、斜面の条件を加えます。|45度の斜面の上では、横に進んだ長さと、|縦に落ちた長さが、等しくなります。','$x=y$'],
 ['この式を解くと、時間tがわかります。|斜面がシータなら、|タンジェントは、yわるxです。','$v_0t=\\frac{1}{2}gt^2\\ \\Rightarrow\\ t=\\dfrac{2v_0}{g}$'],
 ['速さを2倍にして投げると、|時間も2倍。|横も縦も、4倍も遠くに落ちます。','$t\\propto v_0,\\quad x\\propto v_0^2$']],
draw:function(g){var C=g.C,s=g.s,x0=50,y0=45,G=60,v0=78,th=g.rad(45);g.poly([[x0,y0+9],[x0,292],[x0+247,292]],{f:'#eef1f5'});
 function P(v,t){return [x0+v*t,y0+G*t*t/2];}var te=2*v0/G,v=v0,t;
 if(s===4){v=[42,84][0];var a=42,b=84,ta=2*a/G,tb=2*b/G,t1=Math.min(g.t%4,ta),t2=Math.min(Math.max(0,g.since(4,1))%4,tb);g.path(Array.from({length:30},function(_,i){return P(a,t1*i/29);}),{c:C.B});g.path(Array.from({length:30},function(_,i){return P(b,t2*i/29);}),{c:C.P});var p=P(a,t1),q=P(b,t2);g.ball(p[0],p[1],8);if(g.k(4,1))g.ball(q[0],q[1],8,{f:'#ffb0c8'});g.pop(380,150,'速さ2倍 → 距離4倍',g.k(4,2),{tx:P(b,tb)[0],ty:P(b,tb)[1]});return;}
 t=s===2||s===3?te:Math.min(g.t%(te+.9),te);var p=P(v0,t);g.path(Array.from({length:40},function(_,i){return P(v0,t*i/39);}),{c:C.B,w:2.4});if(s===0){g.arr(x0,y0,60,0,C.B,1,'v₀');}
 g.ang(x0+247,292,30,180,135,'45°',{d:16});
 if(s>=1){var k1=s===1?g.k(1,1):1,k2=s===1?g.k(1,2):1;g.line(x0,y0,p[0],y0,{c:C.O,w:s===2&&g.k(2,1)?5:3,k:k1});g.line(p[0],y0,p[0],p[1],{c:C.G,w:s===2&&g.k(2,2)?5:3,k:k2});g.txt((x0+p[0])/2,y0-15,'x＝v₀t',{c:C.O,k:k1});g.txt(p[0]+10,(y0+p[1])/2,'y＝{1/2}gt²',{c:C.G,a:'l',k:k2});}
 g.ball(p[0],p[1],9);if(s===2)g.pop(370,230,'45°だから x＝y',g.k(2,2),{tx:p[0]+4,ty:p[1]});if(s===3)g.pop(370,230,'tanθ＝{y/x}',g.k(3,1),{tx:p[0]+4,ty:p[1]});if(s===0)g.pop(370,120,'落ちる点は？',g.k(0,1),{c:C.B});}});
A('K19',{t:'走る台車から真上に投げると、どこに落ちる？',sc:[
 '一定の速さで走る台車の上で、真上にボールを打ち上げます。|ボールは、おいていかれるでしょうか？',
 '見てみましょう。|ボールは、ちゃんと台車に戻ってきました。',
 'ボールは、打ち上げる前から、|台車と同じ横の速さVを持っています。|空中でも、その速さのまま、横に進み続けるのです。',
 '台車の上の人から見ると、|ただ真上に上がって、落ちてくるだけです。',
 ['床の人から見ると、|ななめに投げた、放物線になります。|縦の動きは、どちらから見ても同じです。','$\\text{縦：投げ上げ}\\qquad\\text{横：}x=Vt$']],
draw:function(g){var C=g.C,s=g.s,gy=262,V=85,v0=140,G=100,Te=2*v0/G,cam=s===3,t=s===0?0:s===2?Math.min(g.t*.8%4,Te):g.t%(Te+.9),tb=Math.min(t,Te),X=s===0?70+g.t*8:cam?240:70+V*t,bx=s===0?X:cam?240:70+V*tb+(t>Te?V*(t-Te):0),by=gy-52-v0*tb+G*tb*tb/2;
 for(var i=0;i<10;i++){var x=((i*60-(cam?g.T*V:0))%600+600)%600-40;g.line(x,gy+14,x+26,gy+14,{c:C.L,w:4});}g.line(0,gy,480,gy,{w:3,c:C.S});
 if(s===1||s===2||s===4)g.path(Array.from({length:40},function(_,i){var q=tb*i/39;return [70+V*q,gy-52-v0*q+G*q*q/2];}),{c:C.B,w:2,dash:1});
 if(s===3)g.line(240,gy-52,240,by,{c:C.B,dash:1});
 g.car(X,gy,80,{h:20});g.rect(X-7,gy-48,14,19,{f:'#99a'});
 if(s===2){g.arr(bx,by,58,0,C.O,g.k(2,2),'V');g.arr(X+44,gy-20,58,0,C.O,g.k(2,1),'V');g.pop(360,60,'横の速さはずっと同じ',g.k(2,2),{c:C.O});}
 g.ball(bx,by,9,{f:'#ffb070'});if(s===0)g.pop(300,90,'おいていかれる？',g.k(0,1),{c:C.B});if(s===1)g.pop(370,60,'ちゃんと戻る！',g.k(1,1),{});
 if(s===3){g.man(X-26,gy-30,40,{one:1});g.pop(370,90,'台車から：投げ上げ',g.k(3,1),{c:C.B});}
 if(s===4){g.man(440,gy,46);g.pop(330,40,'床から：放物線',g.k(4,1),{c:C.B});if(tb<Te){g.arr(bx,by,58,0,C.O,1,'');g.arr(bx,by,0,-(v0-G*tb)*.5+.01,C.G,1,'');}}}});
})();
