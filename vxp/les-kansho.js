/* 干渉・反射・屈折 H */
(function(){var A=VXP.add;
A('H7',{t:'屈折する波の作図　どうして曲がるの？',sc:[
 '波が、ななめに進んできました。|線は波面、|矢印は波の進む向きです。上は速さv₁、下は速さv₂で、下のほうがおそいとします。',
 '波面の左のはしが、先に境目の点Aに着きました。|このとき、右のはしは、まだ点Bにいます。',
 ['Bが境目の点Cに着くまでの時間を、tとします。|Bは、[v₁t=>ブイいちティー]だけ進みます。','$BC=v_1t$'],
 ['その間に、Aからは、|丸い波が、下へ広がります。下はおそいので、半径は[v₂t=>ブイにティー]。少し小さくなります。','$AD=v_2t$'],
 'Cから、この円に接する線を引きます。|これが、屈折したあとの新しい波面です。',
 '波は、波面に垂直に進みます。|だから、AからDの向きへ曲がって進みます。これが屈折です。',
 ['法線からはかった角が、|入射角iと、|屈折角rです。','$\\sin i=\\dfrac{v_1t}{AC}\\qquad \\sin r=\\dfrac{v_2t}{AC}$'],
 ['割り算すると、|tもACも消えて、屈折の法則になります。|速さの比だけで、曲がり方が決まるのです。','$\\dfrac{\\sin i}{\\sin r}=\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}$']],
draw:function(g){var C=g.C,s=g.s,y=150,i=g.rad(48),n=1.6,r=Math.asin(Math.sin(i)/n),AC=170,Ax=150,Cx=Ax+AC;
 var ui=[Math.sin(i),Math.cos(i)],ur=[Math.sin(r),Math.cos(r)],v1t=AC*Math.sin(i),v2t=AC*Math.sin(r);
 var B=[Cx-ui[0]*v1t,y-ui[1]*v1t],D=[Ax+ur[0]*v2t,y+ur[1]*v2t];
 g.rect(0,y,480,150,{f:'#dff1fb',c:0});g.line(0,y,480,y,{w:2});g.txt(6,y-14,'速い v₁',{a:'l',z:13,c:C.S});g.txt(6,y+16,'おそい v₂',{a:'l',z:13,c:C.N});
 if(s===0||s===7||s===5){ // 波面が流れるアニメ
  var lam=34,l2=lam/n,ph=(g.T*26)%lam,a0=s===5?.45:1;g.alpha(a0,function(){for(var k=-12;k<18;k++){var d=k*lam+ph; // 波面が境目と交わる点 x
    var xi=Ax+d/Math.sin(i),L=230; // 上側：境目の点から左右の上へ
    g.c.save();g.c.beginPath();g.c.rect(0,0,480,y);g.c.clip();g.line(xi,y,xi+L*Math.cos(i),y-L*Math.sin(i),{c:C.B,w:2});g.c.restore();
    g.c.save();g.c.beginPath();g.c.rect(0,y,480,150);g.c.clip();g.alpha(s===0?.45:1,function(){g.line(xi,y,xi-L*Math.cos(r),y+L*Math.sin(r),{c:C.N,w:2});});g.c.restore();}});
  if(s!==5){g.arr(110,40,ui[0]*70,ui[1]*70,C.O,s===0?g.k(0,2):1,'');if(s===7)g.arr(250,185,ur[0]*75,ur[1]*75,C.O,1,'');}
  if(s===0)g.pop(330,40,'波面',g.k(0,1),{c:C.B});if(s===7)g.pop(380,255,'速さの比で決まる',g.k(7,2),{c:C.P});}
 if(s>=1&&s<=6){
  g.line(Ax,y,B[0],B[1],{c:C.B,w:3,k:1});g.arr(Ax-ui[0]*70,y-ui[1]*70,ui[0]*64,ui[1]*64,C.O,1,'',{w:3});
  g.txt(Ax-10,y-14,'A',{z:16});g.txt(B[0],B[1]-14,'B',{z:16,k:g.k(1,1)});g.circ(Ax,y,4,{f:C.K});g.circ(B[0],B[1],4,{f:C.K,c:0});
  if(s===1)g.pop(80,225,'先に着いた',g.k(1,0),{c:C.B,tx:Ax,ty:y+4});
  var k=s===2?g.k(2,1,1.8):s>2?1:0;
  if(s>=2){g.line(B[0],B[1],Cx,y,{c:C.O,w:2.6,k:k});g.circ(B[0]+(Cx-B[0])*k,B[1]+(y-B[1])*k,5,{f:C.O});g.txt(Cx+12,y-14,'C',{z:16});g.circ(Cx,y,4,{f:C.K});g.txt((B[0]+Cx)/2+24,(B[1]+y)/2-6,'v₁t',{c:C.O,k:k});}
  if(s>=3){var kr=s===3?g.k(3,1,1.8):1;g.circ(Ax,y,v2t*kr,{a:0,b:g.PI,c:C.N,w:2});if(s===3)g.arr(Ax,y,-v2t*.7*kr,v2t*.71*kr,C.N,1,'v₂t',{w:2});}
  if(s>=4){g.line(Cx,y,D[0],D[1],{c:C.N,w:3.4,k:g.k(4,0,1.4)});g.txt(D[0]-4,D[1]+16,'D',{z:16,k:g.k(4,0,1.4)});if(s===4)g.pop(380,235,'新しい波面',g.k(4,1),{c:C.N,tx:(Cx+D[0])/2,ty:(y+D[1])/2});}
  if(s>=5){g.arr(Ax,y,ur[0]*(v2t+46),ur[1]*(v2t+46),C.O,g.k(5,1,1),'',{w:4});if(s===5)g.pop(385,250,'波面に垂直に進む',g.k(5,1),{c:C.O});}
  if(s===6){g.line(Ax,20,Ax,285,{dash:1,c:C.S,w:1.6});g.txt(Ax+18,22,'法線',{z:12,c:C.S,k:1});g.ang(Ax,y,44,90,90+48,'i',{k:g.k(6,1),c:C.P,z:17});g.ang(Ax,y,40,-90,-90+r*180/g.PI,'r',{k:g.k(6,2),c:C.P,z:17});g.ang(Ax,y,34,0,48,'i',{k:g.k(6,1),c:C.P,z:15});g.ang(Cx,y,58,180,180+r*180/g.PI,'r',{k:g.k(6,2),c:C.P,z:15});}
 }
}});
})();
(function(){var A=VXP.add,P2=2*Math.PI,cv=null;
/* 水面波の色つき模様：src=[[x,y,位相]…]。小さく計算して引きのばす */
function field(g,src,lam,ph,o){o=o||{};var w=120,h=75;if(!cv){cv=document.createElement('canvas');cv.width=w;cv.height=h;}var c=cv.getContext('2d'),im=c.createImageData(w,h),d=im.data,k=P2/lam,n=src.length;for(var j=0;j<h;j++)for(var i=0;i<w;i++){var x=i*4+2,y=j*4+2,u=0;for(var q=0;q<n;q++){var r=Math.hypot(x-src[q][0],y-src[q][1]);if(o.R&&r>o.R)continue;u+=Math.sin(k*r-ph+(src[q][2]||0));}u/=n;var p=(j*w+i)*4,m=u>0?u:0,z=u<0?-u:0;d[p]=255-m*150-z*20;d[p+1]=255-m*75-z*85;d[p+2]=255-m*20-z*120;d[p+3]=o.al||200;}c.putImageData(im,0,0);g.c.save();g.c.imageSmoothingEnabled=true;g.c.drawImage(cv,0,0,480,300);g.c.restore();}
function src(g,x,y,l){g.circ(x,y,7,{f:g.C.R});g.txt(x,y+20,l,{});}
/* 経路差が m·λ の線（A(ax,y),B(bx,y)） */
function hyper(g,ax,bx,y,d,o){var c=(bx-ax)/2,mx=(ax+bx)/2,a=d/2;if(Math.abs(a)>=c)return;var b=Math.sqrt(c*c-a*a),p=[];for(var t=-3;t<=3.01;t+=.12)p.push([mx+a*Math.cosh(t),y+b*Math.sinh(t)]);if(Math.abs(a)<.5)p=[[mx,0],[mx,300]];g.path(p,o);}
/* 2つの波が点Pに着くようすを、下の段に波で見せる */
function twoWave(g,l1,l2,lam,ph,x,y,am){var C=g.C;[[l1,C.B,0,'A から'],[l2,C.G,1,'B から']].forEach(function(q){var Y=y+q[2]*52;g.line(x,Y,x+q[0],Y,{c:C.L,w:1.3});g.fn(function(X){return Y-am*Math.sin(P2*(X-x)/lam-ph);},x,x+q[0],{c:q[1],w:2.4});g.circ(x+q[0],Y-am*Math.sin(P2*q[0]/lam-ph),6,{f:q[1]});g.circ(x,Y,4,{f:C.R});g.txt(x-10,Y,q[3],{a:'r',z:13,c:q[1]});});}
A('H1',{t:'波の干渉　強めあう点と、弱めあう点',sc:[
 '水面の2か所を、同じリズムで、つつきます。|2つの波が、重なりあいます。',
 '山と山が重なるところは、|大きくゆれて、強めあいます。|山と谷が重なるところは、打ち消しあって、ほとんど動きません。',
 ['決め手は、2つの波源からの、|道のりの差。|これを、経路差といいます。','$|l_1-l_2|$'],
 ['経路差が、波長の整数倍なら、|山と山が、そろって届くので、|強めあいます。','$|l_1-l_2|=m\\lambda$'],
 ['半波長だけ、ずれていると、|山と谷が、いっしょに届いて、|弱めあいます。','$|l_1-l_2|=\\left(m+\\dfrac12\\right)\\lambda$']],
draw:function(g){var C=g.C,s=g.s,lam=40,w=4,ax=190,bx=290,y=90;if(s<=1){field(g,[[ax,150],[bx,150]],lam,w*g.T,{R:s===0?g.t*70:0});src(g,ax,150,'A');src(g,bx,150,'B');if(s===1){hyper(g,ax,bx,150,0,{c:C.O,w:4,k:g.k(1,1)});g.pop(150,30,'強めあう',g.k(1,1),{c:C.O,tx:240,ty:60});[-20,20].forEach(function(d){hyper(g,ax,bx,150,d,{c:C.N,w:3,dash:1,k:g.k(1,2)});});g.pop(390,270,'弱めあう（動かない）',g.k(1,2),{c:C.N,tx:272,ty:235});}return;}
 var m=s===3?1:s===4?.5:.8,P=[330,40],l1=230,l2=l1-lam*1.0*m;if(s===2){var A0=[130,230],B0=[230,230];src(g,A0[0],A0[1],'A');src(g,B0[0],B0[1],'B');g.line(A0[0],A0[1],P[0],P[1],{c:C.B,w:3});g.line(B0[0],B0[1],P[0],P[1],{c:C.G,w:3});g.circ(P[0],P[1],7,{f:C.O});g.txt(P[0]+16,P[1],'P',{});g.txt(215,120,'l₁',{c:C.B,a:'r'});g.txt(300,140,'l₂',{c:C.G,a:'l'});var L1=Math.hypot(200,190),L2=Math.hypot(100,190),f=(L1-L2)/L1;g.line(A0[0],A0[1],A0[0]+200*f,A0[1]-190*f,{c:C.R,w:7,k:g.k(2,2)});g.pop(90,110,'道のりの差',g.k(2,1),{c:C.R,tx:A0[0]+100*f,ty:A0[1]-95*f});return;}
 lam=60;l1=300;l2=l1-lam*m;var ph=3*g.T;twoWave(g,l1,l2,lam,ph,90,60,17);g.line(90+l2,125,90+l1,125,{c:C.R,w:3});g.dim(90+l2,138,90+l1,138,s===3?'λ':'{λ/2}',g.k(s,0),{ly:s===3?14:20,c:C.R});var a=17*Math.sin(P2*l1/lam-ph),b=17*Math.sin(P2*l2/lam-ph);g.txt(200,196,'点Pのゆれ（2つの和）',{z:14});g.line(120,235,420,235,{c:C.L});g.fn(function(x){var q=ph-(x-120)*.05;return 235-17*Math.sin(P2*l1/lam-q)-17*Math.sin(P2*l2/lam-q);},120,420,{c:C.R,w:3.4});g.circ(120,235-a-b,7,{f:C.R});g.pop(400,195,s===3?'強めあう！':'消える！',g.k(s,2),{c:C.R});}});
A('H2',{t:'節の線は、何本できる？',sc:[
 'AとBの間に、|弱めあう線や、強めあう線は、何本できるでしょう？',
 '真ん中は、|経路差が0。|必ず、強めあいます。',
 'AとBを結ぶ線の上では、|経路差は、|マイナスABから、プラスABまで。それより、大きくはなりません。',
 ['この範囲の中で、|条件に合う数を、|数えればいいのです。','$-AB<l_1-l_2<AB$'],
 '左右は、対称。|片側だけ数えて、2倍し、|最後に、真ん中を考えましょう。'],
draw:function(g){var C=g.C,s=g.s,lam=40,ax=175,bx=305,y=150;field(g,[[ax,y],[bx,y]],lam,3*g.T,{al:s?130:200});src(g,ax,y,'A');src(g,bx,y,'B');if(s>=1){hyper(g,ax,bx,y,0,{c:C.O,w:4,k:s===1?g.k(1,0):1});}
 if(s===1)g.pop(110,40,'経路差 0 → 強めあう',g.k(1,2),{c:C.O,tx:240,ty:60});if(s===2){var x=240+62*Math.sin(g.t*1.1);g.line(ax,y,bx,y,{w:2});g.circ(x,y,7,{f:C.G});g.line(ax,y-24,x,y-24,{c:C.B,w:5});g.line(x,y-36,bx,y-36,{c:C.G,w:5});g.pop(240,265,'経路差：'+((x-ax-(bx-x))/lam).toFixed(1)+' λ',1,{c:C.R});}
 if(s>=3){var n=0;[-3,-2,-1,1,2,3].forEach(function(m){hyper(g,ax,bx,y,m*lam,{c:C.O,w:3,k:s===3?g.k(3,1,1.4):1});});[-2.5,-1.5,-.5,.5,1.5,2.5].forEach(function(m){hyper(g,ax,bx,y,m*lam,{c:C.N,w:2.4,dash:1,k:s===3?g.k(3,1,1.4):1});});g.line(ax,y,bx,y);if(s===4){g.pop(80,40,'左に 3本',g.k(4,1),{c:C.O});g.pop(400,40,'右に 3本',g.k(4,1),{c:C.O});g.pop(240,270,'＋ 真ん中 1本 ＝ 7本',g.k(4,2),{c:C.R});}else g.pop(240,270,'オレンジ：強めあう　紺：弱めあう',g.k(3,2),{});}}});
A('H3',{t:'その点の振幅は？　2倍か、0か',sc:[
 'ある点の、ゆれの大きさを知りたいときは、|まず、経路差を出します。',
 '次に、|半波長の、何倍かを調べます。',
 ['偶数倍なら、|強めあって、|振幅は、2倍の2A。','$\\dfrac{\\lambda}{2}\\times\\text{偶数}\\;\\to\\;2A$'],
 ['奇数倍なら、|弱めあって、|振幅は、0です。','$\\dfrac{\\lambda}{2}\\times\\text{奇数}\\;\\to\\;0$'],
 '迷ったら、|「半波長で、割る」。|これだけ、おぼえておきましょう。'],
draw:function(g){var C=g.C,s=g.s,lam=64,odd=s===3||(s===4&&g.t%6>3),n=s<=1?2:odd?3:2,l2=160,l1=l2+n*lam/2,ph=3*g.T;twoWave(g,l1,l2,lam,ph,80,60,16);for(var i=0;i<n;i++){g.rect(80+l2+i*lam/2,122,lam/2,14,{f:i%2?'#ffd9a0':'#ffc06a',w:1.2,al:s===0?g.k(0,1):1});if(s>=1)g.txt(80+l2+(i+.5)*lam/2,152,'{λ/2}',{z:13,k:s===1?g.k(1,1):1});}g.txt(80+l2+n*lam/4,s?184:155,'経路差',{z:14,c:C.O});
 if(s>=2){var y=240;g.line(80,y,300,y,{c:C.L});g.fn(function(x){var q=ph-(x-80)*.05;return y-16*Math.sin(P2*l1/lam-q)-16*Math.sin(P2*l2/lam-q);},80,300,{c:C.R,w:3.4});g.pop(390,y,odd?n+'個（奇数）→ 0':n+'個（偶数）→ 2A',1,{c:C.R});}}});
A('H4',{t:'AとBの間には、定常波ができる',sc:[
 'AとBを結ぶ線の上では、|2つの波が、向かいあって進んでいます。',
 '向かいあう波が、重なると…|そう、定常波です。',
 ['だから、|節と節の間は、|半波長。等しい間かくで、ならびます。','$\\dfrac{\\lambda}{2}$'],
 '真ん中は、腹。|そこから、4分の1波長のところに、|節があります。',
 '線の外の点なら、|三平方の定理で、|距離を出して、経路差を調べましょう。'],
draw:function(g){var C=g.C,s=g.s,ax=60,bx=420,y=140,lam=120,ph=2.6*g.T,am=26;if(s===4){var A0=[110,230],B0=[290,230],P=[110,95];src(g,A0[0],A0[1],'A');src(g,B0[0],B0[1],'B');g.line(A0[0],A0[1],B0[0],B0[1],{c:C.S});g.line(A0[0],A0[1],P[0],P[1],{c:C.B,w:3,k:g.k(4,0)});g.line(B0[0],B0[1],P[0],P[1],{c:C.G,w:3,k:g.k(4,1)});g.circ(P[0],P[1],7,{f:C.O});g.txt(P[0]-16,P[1],'P',{});g.poly([[A0[0]+14,A0[1]],[A0[0]+14,A0[1]-14],[A0[0],A0[1]-14]],{close:false,w:1.6});g.txt(90,165,'3',{});g.txt(200,250,'4',{});g.txt(215,150,'5',{k:g.k(4,1)});g.pop(370,80,'経路差 ＝ 5－3 ＝ 2',g.k(4,2),{c:C.R});return;}
 g.line(ax,y,bx,y,{c:C.S});if(s===0){g.fn(function(x){return y-am*Math.sin(P2*(x-ax)/lam-ph);},ax,Math.min(bx,ax+g.t*120+2),{c:C.B,w:2.6});g.fn(function(x){return y-am*Math.sin(P2*(bx-x)/lam-ph);},Math.max(ax,bx-g.t*120-2),bx,{c:C.G,w:2.6});g.arr(100,60,60,0,C.B,1,'');g.arr(380,60,-60,0,C.G,1,'');}
 else{var f=function(x){return 2*am*Math.cos(P2*(x-240)/lam);},cs=Math.sin(P2*180/lam-ph);g.fn(function(x){return y-f(x)*cs;},ax,bx,{c:C.R,w:3.6});g.fn(function(x){return y-f(x);},ax,bx,{c:C.L,w:1.5,dash:1});g.fn(function(x){return y+f(x);},ax,bx,{c:C.L,w:1.5,dash:1});for(var i=-3;i<3;i++){var x=240+(i+.5)*lam/2;if(s>=2)g.circ(x,y,6,{f:C.K});}if(s===2)g.dim(240+lam/4,y+66,240+lam*.75,y+66,'{λ/2}',g.k(2,2),{ly:22,c:C.B});if(s===3){g.line(240,y-66,240,y+60,{dash:1,c:C.O});g.txt(240,y-76,'腹',{c:C.O});g.dim(240,y+66,240+lam/4,y+66,'{λ/4}',g.k(3,1),{ly:22,c:C.O});}if(s===1)g.pop(240,50,'定常波！',g.k(1,1),{c:C.R});}src(g,ax,y,'A');src(g,bx,y,'B');}});
A('H5',{t:'波源が逆のリズムなら、条件も逆になる',sc:[
 '今度は、AとBを、逆のリズムで、ゆらします。|Aが山を出すとき、Bは谷を出します。',
 '真ん中の線を見てください。|経路差は0なのに、|山と谷が出会って、弱めあっています。',
 ['つまり、|条件が、入れかわるのです。','$|l_1-l_2|=m\\lambda\\;\\to\\;\\text{弱めあう}$'],
 ['半波長ずれると、|最初のずれと合わせて、|今度は、山と山がそろいます。','$|l_1-l_2|=\\left(m+\\dfrac12\\right)\\lambda\\;\\to\\;\\text{強めあう}$'],
 '問題文の、|「同位相」か、「逆位相」かを、|必ず、先に確認しましょう。'],
draw:function(g){var C=g.C,s=g.s,lam=44,ax=185,bx=295,y=150;if(s===2||s===3){lam=60;var m=s===2?1:.5,l1=290,l2=l1-lam*m,ph=3*g.T;[[l1,C.B,0,0],[l2,C.G,1,Math.PI]].forEach(function(q){var Y=60+q[2]*52;g.line(90,Y,90+q[0],Y,{c:C.L});g.fn(function(X){return Y-17*Math.sin(P2*(X-90)/lam-ph+q[3]);},90,90+q[0],{c:q[1],w:2.4});g.circ(90+q[0],Y-17*Math.sin(P2*q[0]/lam-ph+q[3]),6,{f:q[1]});g.txt(78,Y,q[2]?'B':'A',{c:q[1],a:'r'});});g.dim(90+l2,140,90+l1,140,m===1?'λ':'{λ/2}',1,{ly:m===1?14:20,c:C.R});g.line(120,235,420,235,{c:C.L});g.fn(function(x){var q=ph-(x-120)*.05;return 235-17*Math.sin(P2*l1/lam-q)-17*Math.sin(P2*l2/lam-q+Math.PI);},120,420,{c:C.R,w:3.4});g.pop(350,195,m===1?'弱めあう':'強めあう',g.k(s,s===2?1:2),{c:C.R});return;}
 field(g,[[ax,y,0],[bx,y,Math.PI]],lam,3.4*g.T,{});src(g,ax,y,'A');src(g,bx,y,'B');if(s===0){g.arr(ax-20,y,0,-30*Math.sin(3.4*g.T),C.K,1,'');g.arr(bx+20,y,0,30*Math.sin(3.4*g.T),C.K,1,'');g.pop(240,40,'逆のリズム（逆位相）',g.k(0,1),{c:C.R});}if(s===1){hyper(g,ax,bx,y,0,{c:C.N,w:4,dash:1});g.pop(240,40,'経路差 0 なのに 弱めあう',g.k(1,2),{c:C.N});}if(s===4)g.pop(240,40,'同位相？ 逆位相？',g.k(4,1),{c:C.R});}});
/* 平面波：進む向き th（下向き法線から）、y<Y の側 */
function fronts(g,th,lam,ph,clip,o){o=o||{};var c=g.c;c.save();c.beginPath();c.rect(clip[0],clip[1],clip[2],clip[3]);c.clip();var u=[Math.sin(th),Math.cos(th)],v=[-u[1],u[0]];for(var k=-20;k<30;k++){var d=k*lam+ph,x=o.x0+u[0]*d,y=o.y0+u[1]*d;g.line(x-v[0]*700,y-v[1]*700,x+v[0]*700,y+v[1]*700,{c:o.c||g.C.B,w:o.w||2});}c.restore();}
A('H6',{t:'反射の法則　入射角＝反射角',sc:[
 '波が、壁にななめに当たって、はね返ります。',
 '角度は、壁からではなく、|壁に垂直な線、|法線から測ります。ここが、大事です。',
 ['入ってくる角が、入射角。|出ていく角が、反射角。|この2つは、必ず等しくなります。','$i=j$'],
 '波面は、|進む向きに、いつも垂直。|だから、波面と壁の間の角も、入射角と同じです。',
 '反射しても、|速さも、波長も、振動数も、|変わりません。'],
draw:function(g){var C=g.C,s=g.s,Y=235,X=240,i=g.rad(40),L=210,ph=(g.T*34)%30;g.rect(0,Y,480,65,{f:'#cfd6df',c:0});g.line(0,Y,480,Y,{w:3});
 var a=[X-Math.sin(i)*L,Y-Math.cos(i)*L],b=[X+Math.sin(i)*L,Y-Math.cos(i)*L];if(s===0||s===3||s===4){g.alpha(.75,function(){for(var k=0;k<8;k++){var d=k*30+ph;if(d<L){var x=X-Math.sin(i)*(L-d),y=Y-Math.cos(i)*(L-d),h=Math.min(46,(L-d)/Math.tan(i)*1);g.line(x-Math.cos(i)*46,y+Math.sin(i)*46*1,x+Math.cos(i)*46,y-Math.sin(i)*46,{c:C.B,w:2.2});x=X+Math.sin(i)*d;y=Y-Math.cos(i)*d;g.line(x-Math.cos(i)*46,y-Math.sin(i)*46,x+Math.cos(i)*46,y+Math.sin(i)*46,{c:C.G,w:2.2});}}g.rect(0,Y,480,65,{f:'#cfd6df',c:0});g.line(0,Y,480,Y,{w:3});});}
 g.ray([a,[X,Y],b],s===0?g.k(0,0,2.4):1,{c:C.O});if(s>=1){g.line(X,40,X,Y,{dash:1,c:C.S,k:s===1?g.k(1,1):1});g.txt(X+22,44,'法線',{z:13,c:C.S,k:s===1?g.k(1,2):1});}if(s>=2){g.ang(X,Y,56,90,130,'i',{c:C.R,k:s===2?g.k(2,0):1,z:18});g.ang(X,Y,56,50,90,'j',{c:C.R,k:s===2?g.k(2,1):1,z:18});}
 if(s===2)g.pop(240,275,'入射角 ＝ 反射角',g.k(2,2),{c:C.R});if(s===3){var x=X-Math.sin(i)*62,y=Y-Math.cos(i)*62,q=62/Math.tan(i);var fx=X-62/Math.sin(i);g.line(fx,Y,x+(x-fx)*.6,y+(y-Y)*.6,{c:C.N,w:4,k:g.k(3,1)});g.ang(fx,Y,34,0,40,'i',{c:C.R,k:g.k(3,2)});g.pop(240,275,'波面と壁の角 ＝ i',g.k(3,2),{c:C.N});}if(s===4)g.pop(240,275,'速さ・波長・振動数は そのまま',g.k(4,1),{});}});
A('H8',{t:'屈折しても、変わらないものは？',sc:[
 '波が、深い所から、浅い所に入ります。|浅い所では、おそくなります。',
 '境目を見ていると、|1秒間に、入ってくる波の数と、|出ていく波の数は、同じ。だから、振動数は変わりません。',
 ['速さが、おそくなった分は、|波長が、|短くなります。','$\\lambda=\\dfrac{v}{f}$'],
 ['つまり、速さの比と、|波長の比は、同じです。','$\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}$'],
 '振動数は、波源が決めるもの。|途中で変わることは、|ありません。'],
draw:function(g){var C=g.C,s=g.s,X=240,l1=60,l2=32,w=2.6,ph=w*g.T;g.rect(0,60,X,150,{f:'#bfe0f5',c:0});g.rect(X,60,X,150,{f:'#e3f3fc',c:0});g.line(X,50,X,220,{w:2});g.txt(110,40,'深い（速い）',{z:14,c:C.N});g.txt(370,40,'浅い（おそい）',{z:14,c:C.S});for(var k=-20;k<20;k++){var a=(ph/P2+k),x=a*l1;x=X+a*l1;if(a<0&&x>0)g.line(x,60,x,210,{c:C.B,w:3});x=X+a*l2;if(a>=0&&x<480)g.line(x,60,x,210,{c:C.N,w:3});}
 g.arr(40,235,64,0,C.B,1,'v₁');g.arr(300,235,34,0,C.N,1,'v₂');if(s===1){var f=(ph/P2)%1;g.circ(X,135,10+12*(1-f),{c:C.R,w:3});g.pop(240,275,'入る数 ＝ 出る数 → f は同じ',g.k(1,2),{c:C.R});}if(s===2||s===3){var o=(ph/P2)%1;var x1=X+(o-2)*l1,x2=X+(o+1)*l2;g.dim(x1,135,x1+l1,135,'λ₁',1,{ly:-14,c:C.R});g.dim(x2,135,x2+l2,135,'λ₂',1,{ly:-14,c:C.R});if(s===3)g.pop(240,275,'v の比 ＝ λ の比',g.k(3,1),{c:C.R});}if(s===4)g.pop(240,275,'振動数は 波源が決める',g.k(4,0),{c:C.R});}});
A('H9',{t:'屈折率nの意味　光は、どれだけおそくなる？',sc:[
 '光は、真空の中では、1秒間に30万キロメートル。|何よりも速く、進みます。',
 'でも、水やガラスの中では、|少し、おそくなります。',
 ['どれだけ、おそくなるかを、表すのが、|屈折率n。|真空中の速さを、その中の速さで割ります。','$n=\\dfrac{c}{v}$'],
 '水は、およそ1.3。|ガラスは、およそ1.5。|数が大きいほど、おそいのです。',
 ['振動数は変わらないので、|波長も、|n分の1に、短くなります。','$\\lambda=\\dfrac{\\lambda_0}{n}$']],
draw:function(g){var C=g.C,s=g.s,rows=[['真空',1,'#fff'],['水 n＝1.33',1.33,'#d9effb'],['ガラス n＝1.5',1.5,'#dff3e6']],n=s===0?1:s>=1?3:1;if(s===4){var X=210,v=2.4;g.rect(X,70,180,140,{f:'#dff3e6'});var ph=v*g.T;g.fn(function(x){return 140-34*Math.sin(P2*(x-X)/70-ph);},20,X,{c:C.O,w:3});g.fn(function(x){return 140-34*Math.sin(P2*(x-X)/(70/1.5)-ph);},X,X+180,{c:C.O,w:3,n:120});g.fn(function(x){return 140-34*Math.sin(P2*(x-X-180)/70-ph+P2*180*1.5/70);},X+180,470,{c:C.O,w:3});g.dim(80,90,150,90,'λ₀',1,{ly:-14,c:C.R});g.dim(260,90,260+46.7,90,'{λ₀/n}',g.k(4,2),{ly:-22,c:C.R});return;}
 rows.slice(0,n).forEach(function(q,i){var Y=n===1?130:60+i*78,t=g.t%3.4,x=130+t*150/q[1];g.rect(130,Y-26,330,52,{f:q[2],w:1.6});g.txt(120,Y,q[0],{a:'r',z:14});g.line(130,Y,Math.min(460,x),Y,{c:'#ffd98a',w:4});if(x<455)g.circ(x,Y,7,{f:'#fff3a0',c:C.O,w:2.4});if(x>130&&x<440)g.arr(x,Y,46/q[1],0,C.O,1,'');});if(s===0)g.pop(290,200,'c＝3.0×10⁸ m/s',g.k(0,1),{c:C.O,z:18});if(s===3)g.pop(300,280,'n が大きいほど おそい',g.k(3,2),{c:C.R});if(s===2)g.pop(300,280,'n＝c ÷ v',g.k(2,2),{c:C.R,z:18});}});
/* 光の道すじ：境界 y=Y、入射点 X */
function media(g,Y,c1,c2,t1,t2){g.rect(0,0,480,Y,{f:c1,c:0});g.rect(0,Y,480,300-Y,{f:c2,c:0});g.line(0,Y,480,Y,{w:2.4});if(t1)g.txt(10,Y-14,t1,{a:'l',z:14,c:g.C.N});if(t2)g.txt(10,Y+16,t2,{a:'l',z:14,c:g.C.N});}
var AIR='#fbfdff',WAT='#d6edfa',GLS='#d9f0e2';
A('H10',{t:'屈折の法則を、覚えやすい形に',sc:[
 '光が、水からガラスへ進みます。|屈折の法則を、使いやすい形にしましょう。',
 ['角度の比は、|速さの比と同じでしたね。|速さは、屈折率で書けます。','$\\dfrac{\\sin i}{\\sin r}=\\dfrac{v_1}{v_2}=\\dfrac{n_2}{n_1}$'],
 ['たすきがけにすると、|とても、きれいな形になります。|どちらの側も、同じ形です。','$n_1\\sin i=n_2\\sin r$'],
 'つまり、|屈折率かけるサインは、|境目をこえても、変わりません。',
 ['速さや、波長も、同じです。|屈折率をかけると、|どちらの側でも、同じ値になります。','$n_1v_1=n_2v_2\\qquad n_1\\lambda_1=n_2\\lambda_2$']],
draw:function(g){var C=g.C,s=g.s,Y=150,X=230,n1=1.33,n2=1.8,i=g.rad(s===3?20+45*(.5-.5*Math.cos(g.t*.9)):50),r=Math.asin(n1*Math.sin(i)/n2);media(g,Y,WAT,GLS,'水 n₁','ガラス n₂');g.line(X,20,X,285,{dash:1,c:C.S});g.ray([[X-Math.sin(i)*165,Y-Math.cos(i)*165],[X,Y],[X+Math.sin(r)*150,Y+Math.cos(r)*150]],s===0?g.k(0,0,2.4):1,{c:C.O,w:4});if(s>0||g.t>2){g.ang(X,Y,46,90,90+i*180/g.PI,'i',{c:C.R,z:17});g.ang(X,Y,46,-90,-90+r*180/g.PI,'r',{c:C.R,z:17});}
 if(s===2){g.pop(390,90,'n₁ × sin i',g.k(2,0),{c:C.B});g.txt(390,150,'‖',{z:20,k:g.k(2,1)});g.pop(390,210,'n₂ × sin r',g.k(2,1),{c:C.G});}if(s===3){[[0,n1*Math.sin(i),C.B,'n₁sin i'],[1,n2*Math.sin(r),C.G,'n₂sin r']].forEach(function(q){g.bar(370+q[0]*56,250,30,q[1]*130,q[2],q[3],{z:12});});g.pop(390,40,'いつも 同じ高さ',g.k(3,2),{c:C.R});}
 if(s===4){g.pop(390,90,'n × v も',g.k(4,0),{c:C.B});g.pop(390,210,'n × λ も 同じ',g.k(4,0),{c:C.G});}}});
A('H11',{t:'光の進む道を、作図してみよう',sc:[
 '空気からガラスへ。光の道すじを、いっしょにかいてみましょう。',
 'まず、光が当たった点に、|境目と垂直な、法線をかきます。',
 ['次に、入射角を測って、|式に入れます。|空気の屈折率は、1です。','$1\\times\\sin60^\\circ=\\sqrt3\\times\\sin r$'],
 ['計算すると、|サインrは、2分の1。|屈折角は、30度です。','$\\sin r=\\dfrac12\\;\\to\\;r=30^\\circ$'],
 '法線から30度のところに、|線を引きます。|これが、ガラスの中の光です。',
 'まちがえていないか、確かめる方法。|屈折率の大きい方へ進むと、法線に近づき、|小さい方へ出ると、法線から遠ざかります。'],
draw:function(g){var C=g.C,s=g.s,Y=150,X=230,rev=s===5&&g.k(5,2)>0,i=g.rad(60),r=g.rad(30);media(g,Y,AIR,GLS,'空気 n＝1','ガラス n＝√3');var a=[X-Math.sin(i)*170,Y-Math.cos(i)*170],b=[X+Math.sin(r)*145,Y+Math.cos(r)*145];if(rev){var kk=g.k(5,2,2);g.line(X,15,X,290,{dash:1,c:C.S});g.ray([[X-Math.sin(r)*145,Y+Math.cos(r)*145],[X,Y],[X+Math.sin(i)*170,Y-Math.cos(i)*170]],kk,{c:C.O,w:4});g.ang(X,Y,44,-120,-90,'30°',{c:C.R,z:14});g.ang(X,Y,44,30,90,'60°',{c:C.R,z:14});g.pop(390,220,'遠ざかる',1,{c:C.R});return;}
 g.ray([a,[X,Y]],s===0?g.k(0,0,1.6):1,{c:C.O,w:4});if(s>=1){g.line(X,Y,X,15,{dash:1,c:C.S,w:2,k:s===1?g.k(1,1):1});g.line(X,Y,X,290,{dash:1,c:C.S,w:2,k:s===1?g.k(1,1):1});if(s===1){g.poly([[X+12,Y],[X+12,Y-12],[X,Y-12]],{close:false,w:1.6});g.pop(360,50,'法線（垂直な線）',g.k(1,2),{c:C.S,tx:X,ty:50});}}if(s>=2)g.ang(X,Y,48,90,150,'60°',{c:C.R,k:s===2?g.k(2,0):1,z:15});if(s>=3){g.ang(X,Y,54,-90,-60,'30°',{c:C.R,k:s===3?g.k(3,2):1,z:15});}if(s>=4)g.ray([[X,Y],b],s===4?g.k(4,1,1.4):1,{c:C.O,w:4});if(s===4)g.line(X,Y,X+(a[0]-X)*-.8,Y-(a[1]-Y)*.8,{dash:1,c:C.L});if(s===5)g.pop(390,220,'法線に 近づく',g.k(5,1),{c:C.B});}});
A('H12',{t:'全反射　光が外に出られなくなる',sc:[
 '今度は、水の中から、空気へ。|光は、法線から、遠ざかるように曲がります。',
 '入射角を、だんだん大きくすると、|屈折角は、|もっと大きくなって…',
 ['ついに、90度！|このときの入射角を、|臨界角といいます。','$\\sin i_0=\\dfrac{1}{n}$'],
 'これより大きくすると、|光は、もう外に出られず、|すべて反射します。これが、全反射です。',
 '全反射が起こるのは、|屈折率の大きい方から、小さい方へ進むとき、だけです。|逆の向きでは、起こりません。'],
draw:function(g){var C=g.C,s=g.s,Y=130,X=230,n=1.33,ic=Math.asin(1/n)*180/g.PI,d=s===0?30:s===1?g.lerp(30,46,g.k(1,0,4)):s===2?ic-.01:s===3?g.lerp(ic,64,g.k(3,0,1.8)):60,i=g.rad(d),sn=n*Math.sin(i);if(s===4){media(g,Y,AIR,WAT,'空気','水');[[130,1],[350,0]].forEach(function(q){var x=q[0];g.line(x,30,x,250,{dash:1,c:C.S});if(q[1]){g.ray([[x-90,Y+70],[x,Y],[x+90,Y+70]],g.k(4,1,1.4),{c:C.O,w:4});g.txt(x,276,'水 → 空気：全反射あり',{z:13,c:C.R});}else{g.ray([[x-100,Y-66],[x,Y],[x+62,Y+98]],g.k(4,2,1.4),{c:C.O,w:4});g.txt(x,276,'空気 → 水：なし',{z:13,c:C.B});}});return;}
 media(g,Y,AIR,WAT,'空気 n＝1','水 n＝1.33');g.line(X,15,X,290,{dash:1,c:C.S});var a=[X-Math.sin(i)*165,Y+Math.cos(i)*165],k=s===0?g.k(0,0,2):1;g.ray([a,[X,Y]],Math.min(1,k*2),{c:C.O,w:4});var out=sn<1.0001;if(out){var r=Math.asin(Math.min(1,sn)),fr=Math.pow(Math.max(0,1-Math.cos(r)),2);if(k>=.5||s>0)g.alpha(s===2?1:1-.5*fr,function(){g.ray([[X,Y],[X+Math.sin(r)*Math.min(170,(Y-12)/Math.max(.01,Math.cos(r))),Y-Math.cos(r)*Math.min(170,(Y-12)/Math.max(.01,Math.cos(r)))]],s===0?(k-.5)*2:1,{c:C.O,w:4});});g.alpha(.25+.5*fr,function(){g.line(X,Y,X+Math.sin(i)*160,Y+Math.cos(i)*160,{c:C.O,w:3,dash:1});});if(s>0)g.ang(X,Y,44,90-r*180/g.PI,90,s===2?'90°':'r',{c:C.B,z:15});}else g.ray([[X,Y],[X+Math.sin(i)*165,Y+Math.cos(i)*165]],1,{c:C.O,w:4.6});
 g.ang(X,Y,48,-90-d,-90,s===2?'i₀':'i',{c:C.R,z:16});if(s===2)g.pop(390,60,'臨界角 i₀（水：約49°）',g.k(2,2),{c:C.R});if(s===3)g.pop(390,60,'全反射！',g.k(3,2),{c:C.R,z:19});if(s===1)g.pop(390,50,'屈折角のほうが大きい',g.k(1,2),{c:C.B});}});
A('H13',{t:'水の中の明かりは、丸い窓からしか出ない',sc:[
 '水の中に、小さな明かりがあります。|いろいろな向きに、光が出ています。',
 '真上に近い光は、|水面から、外に出られます。',
 'でも、臨界角より、ななめの光は、|全反射して、|水の中に、もどってしまいます。',
 ['光が出られるのは、|明かりの真上を中心にした、丸い部分だけ。|半径は、直角三角形で求めます。','$R=d\\tan i_0$'],
 'この円を、板でふさぐと、|外からは、|明かりが、まったく見えなくなります。'],
draw:function(g){var C=g.C,s=g.s,Y=110,X=240,D=130,n=1.33,ic=Math.asin(1/n),R=D*Math.tan(ic);media(g,Y,AIR,WAT,'空気','水');var k=s===0?g.k(0,1,2):1;[-68,-58,-49.5,-38,-26,-13,0,13,26,38,49.5,58,68].forEach(function(d){var a=g.rad(d),x=X+D*Math.tan(a),ab=Math.abs(a);var big=ab>ic,p=[[X,Y+D],[x,Y]];if(s===0){g.ray([[X,Y+D],[X+Math.sin(a)*110,Y+D-Math.cos(a)*110]],k,{c:C.O,w:2.4});return;}if(big){if(s>=1){p.push([x+Math.sin(a)*150,Y+Math.cos(a)*150]);g.ray(p,s===1?.45:s===2?g.k(2,1,1.6)*.6+.4:1,{c:s>=2?C.R:C.O,w:2.4});}}else{var r=Math.asin(n*Math.sin(a));if(s<4)p.push([x+Math.sin(r)*90,Y-Math.cos(r)*90]);g.ray(p,s===1?g.k(1,1,1.6)*.6+.4:1,{c:C.O,w:2.6});}});g.circ(X,Y+D,9,{f:'#fff3a0',c:C.O,w:3});
 if(s>=3){g.line(X-R,Y,X+R,Y,{c:s===4?'#444':C.G,w:s===4?9:6});g.line(X,Y+D,X,Y,{c:C.K,w:2,dash:1});if(s===3){g.txt(X-12,Y+D/2,'d',{a:'r'});g.txt(X+R/2,Y-16,'R',{c:C.G,k:g.k(3,1),z:18});g.ang(X,Y+D,40,90-49,90,'i₀',{c:C.R});g.pop(100,40,'丸い窓',g.k(3,1),{c:C.G,tx:X-R/2,ty:Y});}}if(s===4)g.pop(240,45,'外から見えない！',g.k(4,2),{c:C.R});if(s===2)g.pop(400,40,'全反射して もどる',g.k(2,1),{c:C.R});}});
A('H14',{t:'何枚重ねても、最後は同じ角度',sc:[
 '屈折率のちがう板が、何枚も重なっています。光を、入れてみましょう。',
 '平行な板なら、|ある板の屈折角は、|次の境目の入射角と、同じ。平行線の、錯角だからです。',
 ['だから、|屈折率かけるサインは、|ずっと、同じ値のまま、つながります。','$n_1\\sin\\theta_1=n_2\\sin\\theta_2=n_3\\sin\\theta_3$'],
 '途中の板は、気にしなくて大丈夫。|最初と、最後だけで、|角度が決まります。',
 '空気にもどれば、|はじめと同じ角度。|平行に、少しずれて出てきます。'],
draw:function(g){var C=g.C,s=g.s,ns=[1,1.4,1.75,1.25,1],ys=[0,70,125,180,235,300],col=[AIR,WAT,GLS,'#f8ecd6',AIR],th=g.rad(56),x=70,p=[[x,8]];for(var i=0;i<5;i++){g.rect(0,ys[i],480,ys[i+1]-ys[i],{f:col[i],c:0});if(i)g.line(0,ys[i],480,ys[i],{w:1.8});g.txt(470,(ys[i]+ys[i+1])/2,'n＝'+ns[i],{a:'r',z:13,c:C.N});var a=Math.asin(Math.sin(th)/ns[i]),h=ys[i+1]-(i?ys[i]:8);x+=h*Math.tan(a);p.push([x,ys[i+1]]);}
 g.ray(p,s===0?g.k(0,0,4):1,{c:C.O,w:4});if(s>=1)for(i=1;i<5;i++){if(s===1&&i!==2&&i!==1)continue;if(s>=3&&i!==1&&i!==4)continue;var q=p[i],a1=Math.asin(Math.sin(th)/ns[i-1])*180/g.PI,a2=Math.asin(Math.sin(th)/ns[i])*180/g.PI;g.line(q[0],q[1]-46,q[0],q[1]+46,{dash:1,c:C.S});if(!(s>=3&&i===4))if(!(s===1&&i===1))g.ang(q[0],q[1],30,90,90+a1,s===1?'●':'θ'+'₁₂₃₄'[i-1],{c:C.R,z:13});if(!(s>=3&&i===1))if(!(s===1&&i===2))g.ang(q[0],q[1],30,-90,-90+a2,s===1?'●':s>=3?'θ₁':'θ'+'₂₃₄₅'[i-1],{c:C.R,z:13});}
 if(s===2)g.pop(110,265,'n sinθ は ずっと同じ',g.k(2,1),{c:C.R});if(s===4){var u=[Math.sin(th),Math.cos(th)];g.line(70,8,70+u[0]*330/u[1]*.88,8+330*.88,{dash:1,c:C.L,w:2});g.pop(110,265,'平行に 出てくる',g.k(4,2),{c:C.B});}}});
A('H15',{t:'海の波は、なぜ岸に平行にやってくる？',sc:[
 '海の波は、浅い所ほど、ゆっくり進みます。',
 '深い所から、浅い所へ、ななめに入ると、|おそくなった側から、|向きが変わっていきます。',
 ['速さの比で、|屈折の法則が、使えます。','$\\dfrac{\\sin i}{\\sin r}=\\dfrac{v_1}{v_2}=\\dfrac{\\lambda_1}{\\lambda_2}$'],
 '海岸に近づくほど、|どんどん浅くなるので、|少しずつ、何回も、曲がっていきます。',
 'だから、沖では、ななめに来た波も、|岸に着くころには、|海岸線に、ほぼ平行になっているのです。'],
draw:function(g){var C=g.C,s=g.s;if(s<=2){var Y=140,i=g.rad(48),n=2,r=Math.asin(Math.sin(i)/n),X=230,lam=36,ph=g.T*26;g.rect(0,0,480,Y,{f:'#a9d3ee',c:0});g.rect(0,Y,480,160,{f:'#dff1fb',c:0});g.line(0,Y,480,Y);g.txt(12,16,'深い',{a:'l'});g.txt(12,284,'浅い',{a:'l'});fronts(g,i,lam,ph%lam,[0,0,480,Y],{x0:X,y0:Y});fronts(g,r,lam/n,(ph%lam)/n,[0,Y,480,160],{x0:X,y0:Y,c:C.N});if(s>=1)g.ray([[X-Math.sin(i)*150,Y-Math.cos(i)*150],[X,Y],[X+Math.sin(r)*140,Y+Math.cos(r)*140]],s===1?g.k(1,0,2.4):1,{c:C.O,w:4.4});if(s===2){g.line(X,10,X,290,{dash:1,c:C.K});g.ang(X,Y,46,90,138,'i',{c:C.R,z:18});g.ang(X,Y,50,-90,-90+r*180/g.PI,'r',{c:C.R,z:18});}return;}
 /* 連続的に浅くなる海：v ∝ depth */var gr=g.c.createLinearGradient(0,0,0,250);gr.addColorStop(0,'#8cc3e8');gr.addColorStop(1,'#eaf7fd');g.c.fillStyle=gr;g.c.fillRect(0,0,480,250);g.rect(0,250,480,50,{f:'#f3deb0',c:0});g.line(0,250,480,250,{c:'#caa75e',w:3});function v(y){return .22+.78*Math.pow(1-g.clamp(y/250),.9);}var s0=Math.sin(g.rad(52));/* 射線 x(y)：dx/dy=tan */var N=50,dx=[0],T=[0];for(var j=0;j<N;j++){var y=(j+.5)*5,sn=s0*v(y),cs=Math.sqrt(1-sn*sn);dx.push(dx[j]+5*sn/cs);T.push(T[j]+5/(v(y)*cs));}
 var per=34,t0=(g.T*30)%per;for(var m=-14;m<14;m++){var tt=t0+m*per,pp=[];for(var x0=-420;x0<=520;x0+=12){var tm=tt-x0*s0;/* 波面が深い側から着く時刻 */if(tm<0||tm>T[N])continue;for(j=0;j<N;j++)if(T[j+1]>tm)break;if(j>=N)continue;var f=(tm-T[j])/(T[j+1]-T[j]);pp.push([x0+dx[j]+(dx[j+1]-dx[j])*f,(j+f)*5]);}if(pp.length>1)g.path(pp,{c:C.B,w:2.2});}
 for(x0=0;x0<=200;x0+=100){var q=[];for(j=0;j<=N;j+=2)q.push([x0+20+dx[j],j*5]);g.ray(q,g.k(s,0,2.6),{c:C.O,w:3.4,na:1});}g.txt(440,275,'海岸',{});g.txt(440,16,'沖（深い）',{});if(s===4)g.pop(240,278,'岸に ほぼ平行！',g.k(4,2),{c:C.R});}});
A('H16',{t:'光ファイバー　全反射をくり返して進む',sc:[
 '透明な板の、はしから、光を入れます。',
 'まず、はしの面で屈折。|屈折角をrとすると、|横の面に当たる角は、90度引くrです。',
 ['この角が、臨界角より大きければ、|全反射します。','$\\sin(90^\\circ-r)>\\dfrac1n$'],
 'あとは、同じ角度で、|全反射を、何度も、何度もくり返して、|外にもれずに、進んでいきます。',
 'これが、光ファイバー。|曲がっていても、大丈夫。|インターネットの光も、こうして、海の底を通ってとどきます。'],
draw:function(g){var C=g.C,s=g.s;if(s===4){var p1=[],p2=[],mid=[];for(var i=0;i<=80;i++){var u=i/80,x=20+440*u,y=150+70*Math.sin(u*5.4),dy=70*5.4/440*Math.cos(u*5.4),L=Math.hypot(1,dy),nx=-dy/L,ny=1/L;p1.push([x+nx*16,y+ny*16]);p2.push([x-nx*16,y-ny*16]);var z=Math.asin(Math.sin(u*34))/1.571*14;mid.push([x+nx*z,y+ny*z]);}g.poly(p1.concat(p2.slice().reverse()),{f:GLS,w:2});g.path(mid,{c:C.O,w:2.6});g.flow(mid,g.T*150,{n:4,c:'#ff9d00',r:5});g.pop(330,50,'曲がっていても OK',g.k(4,1),{c:C.B});return;}
 var Y1=90,Y2=190,X=110,n=1.5,a=g.rad(38),r=Math.asin(Math.sin(a)/n),y0=140;g.rect(X,Y1,370,Y2-Y1,{f:GLS});var p=[[X-90,y0+90*Math.tan(a)],[X,y0]],x=X,y=y0,up=-1;for(i=0;i<5;i++){var ty=up<0?Y1:Y2,dx=Math.abs(ty-y)/Math.tan(r);if(x+dx>480){p.push([480,y+up*(480-x)*Math.tan(r)]);break;}x+=dx;y=ty;p.push([x,y]);up=-up;}var np=s===1||s===2?p.slice(0,4):p;g.ray(np,s===0?g.k(0,0,3.6):s===3?((g.t%4)/3):1,{c:C.O,w:4});
 if(s===1||s===2){g.line(X-50,y0,X+80,y0,{dash:1,c:C.S});g.ang(X,y0,60,0,r*180/g.PI,'r',{c:C.B,k:s===1?g.k(1,1):1});var q=p[2];g.line(q[0],Y1-40,q[0],Y1+70,{dash:1,c:C.S});g.ang(q[0],Y1,36,180+r*180/g.PI,270,'',{c:C.R,k:s===1?g.k(1,2):1});g.txt(q[0]+38,Y1+34,'90°－r',{c:C.R,k:s===1?g.k(1,2):1});if(s===2)g.pop(330,40,'臨界角より大 → 全反射',g.k(2,1),{c:C.R});}if(s===3)g.pop(300,40,'全反射を くり返す',g.k(3,1),{c:C.R});}});
})();
