/* 波の性質 W */
(function(){var A=VXP.add,P2=2*Math.PI;
/* 媒質の点を並べて波を見せる */
function dots(g,x1,x2,y,am,lam,ph,o){o=o||{};var d=o.d||14;for(var x=x1;x<=x2+.1;x+=d)g.circ(x,y-am*Math.sin(P2*(x-x1)/lam-ph),o.r||3.2,{f:o.f||'#9fc6ea',c:0});}
function ax(g,x,y,w,h,xl,yl){g.arr(x,y,w,0,g.C.K,1,xl,{w:1.6});g.arr(x,y+h,0,-2*h,g.C.K,1,yl,{w:1.6,ly:-6});}
A('W1',{t:'波のことば　振幅・波長・周期・振動数',sc:[
 'ロープのはしを、上下にゆらすと、|波が、つたわっていきます。',
 '真ん中から、山のてっぺんまでが、|振幅A。|山から谷まで、ではありませんよ。',
 '山から、次の山までが、|波長λです。',
 '赤い点に注目。|1回、上下に振動する時間が、|周期Tです。',
 ['1秒間に振動する回数が、|振動数f。|周期とは、逆数の関係です。','$f=\\dfrac1T$']],
draw:function(g){var C=g.C,s=g.s,Y=150,am=48,lam=140,X=50,w=s===4?P2*1:2.4,fr=s===1||s===2,ph=fr?.0+Math.PI*1.5:w*(s===0?g.t:g.T),L=s===0?Math.min(400,g.t*w/P2*lam+6):400;g.line(X,Y,X+400,Y,{dash:1,c:C.S});if(s===0&&L<400)g.line(X+L,Y,X+400,Y,{c:C.B,w:3});g.wave(X,X+L,Y,am,lam,ph,{c:C.B,w:3.4});if(s===0){var y0=Y-am*Math.sin(-ph);g.circ(X,y0,10,{f:'#ffe0c2'});g.arr(X-24,Y,0,-am,C.O,1,'');g.arr(X-24,Y,0,am,C.O,1,'');g.txt(X+4,Y+am+26,'手でゆらす',{z:14});}
 if(s===1){var m=X+lam*(.25+.75);/* sin(kx−ph) 最大 */m=X+lam*(.25+.75)%lam;m=X+lam*((ph/P2+.25)%1)+lam;g.dim(m,Y,m,Y-am,'A',g.k(1,1),{lx:14,c:C.R});g.pop(330,50,'山から谷まで ではない',g.k(1,2),{c:C.R});}
 if(s===2){m=X+lam*((ph/P2+.25)%1);g.dim(m,Y-am-14,m+lam,Y-am-14,'λ',g.k(2,1),{ly:-14,c:C.R});g.dim(m+lam/2+0,Y+am+14,m+lam*1.5,Y+am+14,'λ',g.k(2,1),{ly:14,c:C.R});}
 if(s>=3){var x=X+210,y=Y-am*Math.sin(P2*210/lam-ph);g.line(x,Y-am,x,Y+am,{c:C.L});g.circ(x,y,8,{f:C.R});if(s===3)g.pop(360,50,'1往復する時間＝T',g.k(3,2),{c:C.R});if(s===4)g.pop(350,50,'1秒に何回？ ＝ f',g.k(4,1),{c:C.R});}}});
A('W2',{t:'波の速さ　1周期で、1波長進む',sc:[
 '赤い点が、1回振動する間に、|波は、どれだけ進むでしょう？',
 '見てください。|ちょうど、1波長です。',
 ['だから、速さは、|距離わる時間で、|波長わる周期。','$v=\\dfrac{\\lambda}{T}$'],
 ['周期の逆数が、振動数なので、|こうも書けます。|いちばんよく使う式です。','$v=f\\lambda$'],
 '同じ媒質なら、速さは同じ。|振動数を2倍にすると、|波長は、半分になります。'],
draw:function(g){var C=g.C,s=g.s,Y=130,am=44,lam=150,X=40,u;if(s===4){[[80,150,1],[215,75,2]].forEach(function(q,i){g.wave(X,X+400,q[0],34,q[1],1.6*q[2]*g.t,{c:i?C.O:C.B,w:3});g.txt(250,q[0]+52,i?'振動数2f → 波長 半分':'振動数 f',{z:14,k:i?g.k(4,2):1});g.circ(X,q[0]-34*Math.sin(-1.6*q[2]*g.t),7,{f:C.R});});return;}
 u=(g.t%4.4)/3.4;u=Math.min(1,u);var ph=P2*u;g.line(X,Y,X+400,Y,{dash:1,c:C.S});g.wave(X,X+400,Y,am,lam,ph-Math.PI/2*0,{c:C.B,w:3});var m0=X+lam*.25,m=m0+lam*u;g.circ(m,Y-am,7,{f:C.O});g.line(m0,Y-am,m0,Y-am-26,{dash:1,c:C.S});if(u>.1)g.dim(m0,Y-am-18,m,Y-am-18,u>=1&&s>0?'λ':'',1,{ly:-13,c:C.O});g.circ(X+lam,Y-am*Math.sin(-ph),8,{f:C.R});g.txt(X+lam,Y+am+22,'振動：'+(u).toFixed(1)+' 回',{c:C.R,z:15});
 if(s===1)g.pop(330,230,'1回振動 ＝ 1波長 進む',g.k(1,1),{c:C.O});if(s===2)g.pop(330,230,'v＝λ ÷ T',g.k(2,2),{c:C.R,z:19});if(s===3)g.pop(330,230,'v＝fλ',g.k(3,1),{c:C.R,z:21});}});
A('W3',{t:'少しあとの波形　そのまま横にずらす',sc:[
 'ある時刻の、波の形です。|少しあとの波形を、かいてみましょう。',
 '波は、形を変えずに、進みます。|だから、もとの波形を、|進む向きに、ずらすだけです。',
 ['ずらす長さは、|速さかける時間です。','$\\Delta x=v\\Delta t$'],
 '4分の1周期なら、|4分の1波長だけ、ずらします。',
 'すると、原点の高さは、|谷に変わりましたね。|ずらした波形から、読みとれます。'],
draw:function(g){var C=g.C,s=g.s,Y=145,am=55,lam=180,X=60,k=s===0?0:s===1?g.k(1,2,1.6)*.6:s===2?.6:s===3?g.k(3,1,1.6):1,d=lam/4*k;ax(g,X,Y,390,85,'x','y');g.wave(X,X+370,Y,am,lam,0,{c:s?'#a9c8e6':C.B,w:3});if(s)g.wave(X,X+370,Y,am,lam,P2*d/lam,{c:C.R,w:3.4});var m=X+lam/4;if(s>=2&&s<=3&&d>4)g.arr(m,Y-am-16,d,0,C.O,1,s===3?'{λ/4}':'vΔt',{ly:-16,lx:-14});if(s===1)g.pop(330,40,'形は そのまま、横へ',g.k(1,2),{c:C.R});if(s===4){g.circ(X,Y,6,{f:'#a9c8e6'});g.arr(X,Y,0,am-6,C.G,g.k(4,1),'',{w:4});g.circ(X,Y+am,7,{f:C.R});g.pop(200,265,'原点は 谷になった',g.k(4,1),{c:C.G,tx:X+8,ty:Y+am});}}});
A('W4',{t:'2つのグラフのちがい　写真とビデオ',sc:[
 '波のグラフには、2種類あります。|横軸を、よく見てください。',
 '横軸がxなら、|ある瞬間を写した、写真です。|山から山までは、波長になります。',
 '横軸がtなら、|1つの点を追いかけた、ビデオです。|山から山までは、周期になります。',
 ['2つがそろえば、|波の速さが、計算できますね。','$v=\\dfrac{\\lambda}{T}$'],
 '同じ形に見えても、|まず、横軸を確認。|これが、いちばん大切です。'],
draw:function(g){var C=g.C,s=g.s,X=50,Y1=80,Y2=220,am=36,w=1.7,ph=s===1?Math.min(1.2,g.t*w):w*g.T,lam=130,Tp=130;var a1=s===2?.35:1,a2=s===1?.35:1;g.alpha(a1,function(){ax(g,X,Y1,300,52,'x','y');g.wave(X,X+285,Y1,am,lam,ph,{c:C.B,w:3});if(s!==1)g.circ(X+lam,Y1-am*Math.sin(-ph),7,{f:C.R});if(s===1){g.rect(X-14,16,316,122,{c:C.O,w:4});var m=X+((ph/P2+.25)%1)*lam;g.dim(m,Y1-am-6,m+lam,Y1-am-6,'λ',g.k(1,2),{ly:-10,c:C.R});}});
 g.alpha(a2,function(){ax(g,X,Y2,300,52,'t','y');var L=s===2?Math.min(285,g.t*w/P2*Tp):285,p0=s===2?0:ph;g.wave(X,X+Math.max(1,L),Y2,am,Tp,Math.PI,{c:C.G,w:3});if(s===2){g.circ(X+L,Y2-am*Math.sin(P2*L/Tp-Math.PI),7,{f:C.R});if(L>220)g.dim(X+Tp*.75,Y2-am-6,X+Tp*1.75,Y2-am-6,'T',1,{ly:-10,c:C.R});}else{var u=((ph/P2)%2)*Tp;g.circ(X+u,Y2-am*Math.sin(P2*u/Tp-Math.PI),7,{f:C.R});}});
 g.pop(415,Y1,'写真（ある瞬間）',s===1?g.k(1,1):s>1?1:0,{c:C.B});g.pop(415,Y2,'ビデオ（1つの点）',s===2?g.k(2,1):s>2?1:0,{c:C.G});if(s===3)g.pop(400,150,'v＝λ／T',g.k(3,1),{c:C.R,z:18});if(s===4)g.pop(400,150,'横軸を見る！',g.k(4,1),{c:C.R});}});
A('W5',{t:'媒質の点は、上に動く？　下に動く？',sc:[
 '波が、右に進んでいます。でも、それぞれの点は、|横には進まず、|その場で、上下に振動しているだけです。',
 'では、この瞬間、|点Bは、上と下、どちらに動くでしょう？',
 '波形を、進む向きに、|ほんの少し、ずらしてみます。|新しい波形は、点Bより上にありますね。だから、上に動きます。',
 '山と谷の点は、|向きが変わる瞬間なので、|速さは0です。',
 '高さ0の点は、|いちばん速く、動いています。|単振動の、真ん中と同じですね。'],
draw:function(g){var C=g.C,s=g.s,Y=145,am=55,lam=220,X=40,ph=s===0?1.8*g.t:0;g.line(X,Y,X+400,Y,{c:C.S,w:1.4});if(s===0){g.wave(X,X+400,Y,am,lam,ph,{c:C.B,w:2});dots(g,X,X+400,Y,am,lam,ph,{d:20,r:4.5});var x=X+200;g.line(x,Y-am,x,Y+am,{c:C.L});g.circ(x,Y-am*Math.sin(P2*200/lam-ph),8,{f:C.R});g.pop(330,40,'点は その場で上下',g.k(0,2),{c:C.R});return;}
 g.wave(X,X+400,Y,am,lam,0,{c:C.B,w:3});g.arr(330,40,70,0,C.O,1,'進む向き',{ly:-14,lx:-40});function pt(u,l,k){var y=Y-am*Math.sin(P2*u);g.circ(X+u*lam,y,7,{f:C.R});if(l)g.txt(X+u*lam-14,y-14,l,{});return y;}
 if(s===1||s===2){var y=pt(.5,'B'),d=s===2?26*g.k(2,1,1.2):0;if(s===1){g.arr(X+.5*lam+10,Y,0,-40,C.S,g.k(1,1),'？',{dash:1});g.arr(X+.5*lam+10,Y,0,40,C.S,g.k(1,1),'？',{dash:1});}if(s===2){g.wave(X,X+400,Y,am,lam,P2*d/lam,{c:C.R,w:2.4,dash:1});g.arr(X+.5*lam,y,0,-am*Math.sin(P2*26/lam)*1.4,C.G,g.k(2,2),'上へ！',{w:5});}}
 if(s===3){pt(.25);pt(.75);pt(1.25);pt(1.75);g.pop(240,265,'山と谷：速さ 0',g.k(3,2),{c:C.R});}if(s===4){[0,.5,1,1.5].forEach(function(u){pt(u);var dir=u%1?-1:1;g.arr(X+u*lam,Y,0,dir*46,C.G,g.k(4,1),'',{w:5});});g.pop(240,265,'高さ 0：速さ 最大',g.k(4,1),{c:C.G});}}});
A('W6',{t:'横波と縦波　ゆれる向きのちがい',sc:[
 ['波の進む向きと、|垂直にゆれるのが、横波。|ロープの波や、光が、そうです。',''],
 '進む向きと、|同じ向きにゆれるのが、縦波。|代表は、音です。',
 '縦波では、|混みあった「密」と、|すいている「疎」が、つたわっていきます。だから、疎密波ともいいます。',
 '物質のゆれとしてつたわる横波は、固体の中だけ。|縦波は、固体、液体、気体、|どれでもつたわります。',
 '赤い点を見ると、|どちらも、その場で振動しているだけ。|進んでいるのは、ゆれ、なのです。'],
draw:function(g){var C=g.C,s=g.s,lam=150,w=2.6,ph=w*g.T,al1=s===1||s===2?.3:1,al2=s===0?.3:1;g.alpha(al1,function(){g.txt(40,34,'横波',{a:'l'});for(var i=0;i<=28;i++){var x=50+i*14,y=85-28*Math.sin(P2*i*14/lam-ph);g.circ(x,y,i===14?7:4.5,{f:i===14?C.R:'#9fc6ea',c:i===14?C.K:0});}g.arr(400,30,56,0,C.O,1,'');if(s===0||s===4)g.arr(246,85,0,-44,C.R,s===0?g.k(0,1):1,'',{});if(s===0||s===4)g.arr(246,85,0,44,C.R,s===0?g.k(0,1):1,'');});
 g.alpha(al2,function(){g.txt(40,160,'縦波',{a:'l'});for(var i=0;i<=40;i++){var x0=50+i*10,x=x0+16*Math.sin(P2*i*10/lam-ph);for(var j=0;j<4;j++)g.circ(x,185+j*16,i===20&&j===1?7:3.6,{f:i===20&&j===1?C.R:'#9fc6ea',c:i===20&&j===1?C.K:0});}g.arr(400,160,56,0,C.O,1,'');if(s===1||s===4){g.arr(250,201,44,0,C.R,s===1?g.k(1,1):1,'');g.arr(250,201,-44,0,C.R,s===1?g.k(1,1):1,'');}});
 if(s===2){/* 密：変位の傾きが負で最大 → kx−ph=π */for(var n=0;n<4;n++){var xd=50+((ph+Math.PI)/P2%1+n-0)*lam,xs=xd-lam/2;if(xd<450)g.txt(xd,258,'密',{c:C.R,z:18,k:g.k(2,1)});if(xs>50&&xs<450)g.txt(xs,258,'疎',{c:C.B,z:18,k:g.k(2,2)});}}
 if(s===3){g.txt(240,125,'固体だけ',{c:C.O,k:g.k(3,0)});g.txt(240,268,'固体・液体・気体',{c:C.O,k:g.k(3,1)});}if(s===0)g.pop(330,150,'進む向きと 垂直',g.k(0,1),{c:C.R});if(s===1)g.pop(330,110,'進む向きと 同じ',g.k(1,1),{c:C.R});}});
A('W7',{t:'縦波を、横波のように表す',sc:[
 '縦波は、そのままだと、グラフにかきにくいですね。',
 'そこで、|右へのずれを、上に。|左へのずれを、下に。矢印を、90度回して、かきます。',
 '矢印の先を、|なめらかに結ぶと、|見なれた波の形になりました。',
 'では、密は、どこでしょう？|左の点は右へ、|右の点は左へずれて、集まってくるところ。右下がりの点です。',
 '反対に、右上がりの点は、|みんなが、はなれていくので、|疎になります。'],
draw:function(g){var C=g.C,s=g.s,lam=200,X=50,Y1=60,Y=180,am=26,n=20,d=20,ph=0,k=s===0?0:s===1?g.k(1,1,1.4):1;for(var i=0;i<=n;i++){var x0=X+i*d,u=am*Math.sin(P2*i*d/lam-ph);g.circ(x0,Y1-22,3,{f:C.L,c:0});g.circ(x0+u*.62,Y1,5,{f:'#7fb2e2',c:0});if(Math.abs(u)>3)g.arr(x0,Y1-22,u*.62,0,C.O,s===0?0:1,'',{w:2.4,h:7});if(s>=1){var th=k*Math.PI/2;g.line(X,Y,X+n*d+16,Y,{c:C.S,w:1.4});if(Math.abs(u)>3)g.arr(x0,Y,u*Math.cos(th)*1.0,-u*Math.sin(th)*1.9,C.O,1,'',{w:2.4,h:7});}}
 if(s>=2)g.fn(function(x){return Y-am*1.9*Math.sin(P2*(x-X)/lam);},X,X+n*d,{c:C.B,w:3,k:s===2?g.k(2,1,1.6):1});if(s===0)g.pop(240,150,'右へ左へ ゆれている',1,{c:C.B});if(s===1)g.pop(240,262,'右へのずれ → 上　左へのずれ → 下',g.k(1,1),{c:C.O});
 if(s===3||s===4){[.5,1.5].forEach(function(q){var x=X+q*lam,m=s===3?g.k(3,3):1;g.circ(x,Y,8,{f:C.R});g.line(x,Y1+12,x,Y-12,{dash:1,c:C.R,k:m});g.txt(x,Y1+20,'密',{c:C.R,k:m,z:19});if(s===3){g.arr(x-54,Y+60,40,0,C.R,g.k(3,1),'');g.arr(x+54,Y+60,-40,0,C.R,g.k(3,2),'');}});if(s===4)[1,2].forEach(function(q){var x=X+q*lam,m=g.k(4,2);g.circ(x,Y,8,{f:C.B});g.line(x,Y1+12,x,Y-12,{dash:1,c:C.B,k:m});g.txt(x,Y1+20,'疎',{c:C.B,k:m,z:19});g.arr(x-10,Y+60,-40,0,C.B,g.k(4,1),'');g.arr(x+10,Y+60,40,0,C.B,g.k(4,1),'');});}}});
A('W8',{t:'同じ動きの点、逆の動きの点',sc:[
 '波の上の点を、いくつか選んで、動きを見てみましょう。',
 '赤い点どうしは、|いつも、まったく同じ動き。|これを、同位相といいます。',
 ['同位相の点は、|波長の、整数倍だけ、はなれています。','$\\lambda,\\;2\\lambda,\\;3\\lambda,\\cdots$'],
 '青い点は、赤い点と、|いつも逆の動き。|これが、逆位相です。',
 ['逆位相の点は、|半波長だけ、はなれていますね。|山と谷の関係です。','$\\dfrac{\\lambda}{2},\\;\\dfrac{3\\lambda}{2},\\cdots$']],
draw:function(g){var C=g.C,s=g.s,X=50,Y=140,am=46,lam=150,ph=s===2||s===4?0:2*g.T;g.line(X,Y,X+390,Y,{c:C.S,w:1.4});g.wave(X,X+390,Y,am,lam,ph,{c:'#9fc6ea',w:3});function p(u,c,arr){var a=P2*u-ph,y=Y-am*Math.sin(a),v=Math.cos(a);g.line(X+u*lam,Y-am,X+u*lam,Y+am,{c:C.L});if(arr&&Math.abs(v)>.12)g.arr(X+u*lam+13,y,0,v*34,c,1,'',{w:4});g.circ(X+u*lam,y,8,{f:c});}
 [.25,1.25,2.25].forEach(function(u){p(u,C.R,s===1||s===3);});if(s>=3||s===0)[.75,1.75].forEach(function(u){p(u,C.B,s===3);});if(s===0)[.5,1].forEach(function(u){p(u,C.G);});
 if(s===2){g.dim(X+.25*lam,Y-am-18,X+1.25*lam,Y-am-18,'λ',g.k(2,1),{ly:-13,c:C.R});g.dim(X+.25*lam,Y+am+18,X+2.25*lam,Y+am+18,'2λ',g.k(2,1),{ly:14,c:C.R});}if(s===4){g.dim(X+.25*lam,Y-am-18,X+.75*lam,Y-am-18,'{λ/2}',g.k(4,1),{ly:-18,c:C.B});}if(s===1)g.pop(240,250,'同位相：いつも同じ動き',g.k(1,1),{c:C.R});if(s===3)g.pop(240,250,'逆位相：いつも逆の動き',g.k(3,2),{c:C.B});}});
function pulse(x,c,h,w){return h*Math.exp(-Math.pow((x-c)/(w||26),2));}
A('W9',{t:'重ね合わせ　ぶつかっても、すりぬける',sc:[
 '右と左から、2つの波がやってきます。ぶつかったら、どうなるでしょう？',
 ['重なっている間は、|高さが、足し算になります。|これが、重ね合わせの原理です。','$y=y_1+y_2$'],
 'そして、すれちがったあとは、|何もなかったように、|もとの形のまま進みます。波の、独立性といいます。',
 '山と谷なら、|高さは、引き算。|同じ大きさなら、一瞬、消えてしまいます。',
 'でも、消えたわけでは、ありません。|そのあと、また、|ちゃんと、あらわれますよ。'],
draw:function(g){var C=g.C,s=g.s,Y=170,X1=30,X2=450,h2=s>=3?-60:34,h1=60,t=s===0?Math.min(g.t*70,150):s===1?g.lerp(140,190,g.k(1,0,1.4)):s===2?Math.min(400,190+Math.max(0,g.t-.3)*60):s===3?Math.min(190,(g.t%5)*62):190+Math.max(0,(g.t%4.6)-1)*62,a=50+t,b=430-t;g.line(X1,Y,X2,Y,{c:C.S,w:1.3});var ov=Math.abs(a-b)<100;
 g.fn(function(x){return Y-pulse(x,a,h1);},X1,X2,{c:C.B,w:2,dash:1,n:140});g.fn(function(x){return Y-pulse(x,b,h2);},X1,X2,{c:C.G,w:2,dash:1,n:140});g.fn(function(x){return Y-pulse(x,a,h1)-pulse(x,b,h2);},X1,X2,{c:C.R,w:3.6,n:160});if(a<460)g.arr(a-14,Y-h1-22,34,0,C.B,1,'');if(b>20)g.arr(b+14,h2>0?Y-h2-16-(ov?40:0):Y+80,-34,0,C.G,1,'');
 if(s===1){g.dim(240+44,Y,240+44,Y-h1,'y₁',g.k(1,1),{lx:14,c:C.B});g.dim(240+76,Y,240+76,Y-h2,'y₂',g.k(1,1),{lx:14,c:C.G});g.pop(240,40,'高さは 足し算',g.k(1,1),{c:C.R});}if(s===2)g.pop(240,40,'もとの形のまま',g.k(2,2),{c:C.B});if(s===3&&t>=189)g.pop(240,60,'一瞬 0 になる',1,{c:C.R});if(s===4)g.pop(240,40,'また あらわれる',g.k(4,1),{c:C.B});}});
A('W10',{t:'反射　山のまま返る？　谷になって返る？',sc:[
 '波が、はしで反射します。はしには、2種類あります。',
 'はしが自由に動ける、自由端。|はしは、大きくゆれて、|山は、山のまま、返ってきます。',
 'はしが固定された、固定端。|山は、ひっくり返って、|谷になって、返ってきます。',
 '作図は、こう考えます。|壁の向こうから、反射波がやってくる、と想像するのです。|自由端なら、鏡にうつした形。',
 '固定端なら、|さらに、上下も逆にした形です。|壁のところで、足すと、いつも0になりますね。'],
draw:function(g){var C=g.C,s=g.s,W=310,X=40;function one(Y,free,t,im){var a=70+t,b=2*W-a,h=42,f=free?1:-1;g.rect(W,Y-66,10,free?116:116,{f:'#cfd6df',w:1.4});if(im){g.rect(W,Y-70,165,130,{f:'#eef1f5',c:0,al:.8});g.line(W,Y-66,W,Y+56,{w:4});g.fn(function(x){return Y-pulse(x,b,h*f);},W,470,{c:C.G,w:2.4,dash:1});g.fn(function(x){return Y-pulse(x,a,h);},W,470,{c:C.B,w:1.6,dash:1});g.txt(410,Y-54,'壁の向こう',{z:12,c:C.S});g.fn(function(x){return Y-pulse(x,a,h);},X,W,{c:C.B,w:1.8,dash:1});g.fn(function(x){return Y-pulse(x,b,h*f);},X,W,{c:C.G,w:1.8,dash:1});}
  g.line(X,Y,W,Y,{c:C.L,w:1.2});g.fn(function(x){return Y-pulse(x,a,h)-pulse(x,b,h*f);},X,W,{c:C.R,w:3.4,n:130});var ye=Y-pulse(W,a,h)-pulse(W,b,h*f);if(!im){if(free){g.line(W,Y-66,W,Y+50,{w:3,c:C.S});g.circ(W,ye,8,{c:C.K,w:3});}else g.circ(W,Y,6,{f:C.K});}else if(!free)g.circ(W,Y,6,{f:C.K});var ar=a<W?[a,1,h]:[b,-1,h*f];if(ar[0]>60)g.arr(ar[0]-12*ar[1],Y-(ar[2]>0?58:-58),30*ar[1],0,C.O,1,'');}
 var t=(g.t*85)%500;if(s===0){one(90,1,t);one(220,0,t);g.txt(400,90,'自由端',{});g.txt(400,220,'固定端',{});}if(s===1){one(150,1,t);g.pop(170,40,'自由端：山 → 山',g.k(1,1),{c:C.B});}if(s===2){one(150,0,t);g.pop(170,40,'固定端：山 → 谷',g.k(2,1),{c:C.R});}if(s===3){one(150,1,t%420,1);g.pop(170,40,'左右を折り返した波',g.k(3,2),{c:C.G});}if(s===4){one(150,0,t%420,1);g.pop(170,40,'さらに 上下も逆',g.k(4,1),{c:C.G});}}});
A('W11',{t:'定常波　進まない波のふしぎ',sc:[
 '同じ波が、右と左から、やってきて、重なっています。',
 '足し合わせた波は、|なんと、進みません。|その場で、大きくなったり、小さくなったりします。これが、定常波です。',
 'まったく動かない点が、節。|いちばん大きくゆれる点が、|腹です。',
 ['腹では、|山と山が重なるので、|振幅は、もとの2倍になります。','$2A$'],
 ['節と節の間は、|半波長。|腹と節の間は、4分の1波長です。','$\\dfrac{\\lambda}{2},\\quad\\dfrac{\\lambda}{4}$']],
draw:function(g){var C=g.C,s=g.s,X=40,lam=200,am=28,w=2.2,ph=w*g.T,Y=s<=1?195:150;if(s<=1){g.wave(X,X+400,70,am,lam,ph,{c:C.B,w:2.6});g.wave(X,X+400,70,am,lam,-ph+0,{c:C.G,w:2.6});g.arr(60,24,50,0,C.B,1,'');g.arr(420,24,-50,0,C.G,1,'');}
 var k=s===0?.0:1;function st(x){return 2*am*Math.sin(P2*(x-X)/lam)*Math.cos(ph);}if(s>=1){g.line(X,Y,X+400,Y,{c:C.S,w:1.3});g.fn(function(x){return Y-st(x);},X,X+400,{c:C.R,w:3.6});if(s>=2){g.fn(function(x){return Y-2*am*Math.sin(P2*(x-X)/lam);},X,X+400,{c:C.L,w:1.6,dash:1});g.fn(function(x){return Y+2*am*Math.sin(P2*(x-X)/lam);},X,X+400,{c:C.L,w:1.6,dash:1});}}
 if(s>=2){[0,.5,1,1.5,2].forEach(function(u){g.circ(X+u*lam,Y,6,{f:C.K});g.txt(X+u*lam,Y+22,'節',{z:15,k:s===2?g.k(2,0):1});});[.25,.75,1.25,1.75].forEach(function(u){g.circ(X+u*lam,Y-st(X+u*lam),7,{f:C.O});g.txt(X+u*lam,Y-76,'腹',{c:C.O,z:15,k:s===2?g.k(2,2):1});});}if(s===3)g.dim(X+.25*lam+14,Y,X+.25*lam+14,Y-2*am,'2A',g.k(3,2),{lx:18,c:C.R});if(s===4){g.dim(X+.5*lam,Y+50,X+lam,Y+50,'{λ/2}',g.k(4,1),{ly:22,c:C.B});g.dim(X+1.25*lam,Y+50,X+1.5*lam,Y+50,'{λ/4}',g.k(4,2),{ly:22,c:C.O});}
 if(s===0)g.pop(240,190,'重なると？',1,{c:C.R});if(s===1)g.pop(240,280,'進まない！',g.k(1,1),{c:C.R});}});
A('W12',{t:'反射でできる定常波　はしは、節？ 腹？',sc:[
 'はしで反射した波と、|入ってくる波が重なると、|定常波ができます。',
 '固定端は、|動けませんね。|だから、必ず、節になります。',
 '自由端は、|大きくゆれるので、|腹になります。',
 'あとは、はしから、|半波長ごとに、|同じものが、くり返します。',
 ['固定端から、最初の節は、半波長先。|自由端からなら、4分の1波長先です。','$\\dfrac{\\lambda}{2},\\quad\\dfrac{\\lambda}{4}$']],
draw:function(g){var C=g.C,s=g.s,W=400,lam=170,am=26,w=2.4,ph=w*g.T;function st(Y,free,on){var f=function(x){var d=(W-x)*P2/lam;return free?Math.cos(d):Math.sin(d);};g.alpha(on,function(){g.rect(W,Y-60,12,120,{f:'#cfd6df',w:1.4});g.line(40,Y,W,Y,{c:C.S,w:1.2});if(s===0){g.fn(function(x){return Y-am*Math.sin(P2*(x-W)/lam-ph);},40,W,{c:C.B,w:1.6,dash:1});g.fn(function(x){return Y-am*(free?Math.sin(-P2*(x-W)/lam-ph):-Math.sin(-P2*(x-W)/lam-ph));},40,W,{c:C.G,w:1.6,dash:1});var q=function(x){return am*Math.sin(P2*(x-W)/lam-ph)+am*(free?Math.sin(-P2*(x-W)/lam-ph):-Math.sin(-P2*(x-W)/lam-ph));};g.fn(function(x){return Y-q(x);},40,W,{c:C.R,w:3.4});}else{g.fn(function(x){return Y-2*am*f(x)*Math.cos(ph);},40,W,{c:C.R,w:3.4});g.fn(function(x){return Y-2*am*f(x);},40,W,{c:C.L,w:1.4,dash:1});g.fn(function(x){return Y+2*am*f(x);},40,W,{c:C.L,w:1.4,dash:1});}
   var yE=free&&s>0?Y-2*am*Math.cos(ph):Y;if(free){if(s>0)g.circ(W,yE,8,{f:C.O});}else g.circ(W,Y,7,{f:C.K});});g.txt(446,Y,free?'自由端':'固定端',{z:14});}
 st(80,0,s===2?.3:1);st(220,1,s===1?.3:1);if(s===1)g.pop(330,160,'固定端＝節',g.k(1,2),{});if(s===2)g.pop(320,150,'自由端＝腹',g.k(2,2),{c:C.O});if(s>=3){for(var i=1;i<=4;i++){var x=W-i*lam/2;if(x>=40){g.circ(x,80,6,{f:C.K});}x=W-(i-.5)*lam/2;if(x>=40)g.circ(x,220,6,{f:C.K});}if(s===3){g.dim(W-lam/2,18,W,18,'{λ/2}',g.k(3,1),{lx:-60,c:C.B});g.dim(W-lam,18,W-lam/2,18,'',g.k(3,1),{c:C.B});}else{g.dim(W-lam/2,18,W,18,'{λ/2}',g.k(4,0),{lx:-60,c:C.B});g.dim(W-lam/4,288,W,288,'{λ/4}',g.k(4,1),{lx:-46,ly:-6,c:C.O});}}}});
A('W13',{t:'波の式の第一歩　原点の動き',sc:[
 '波の式は、むずかしそうに見えます。|でも、出発点は、|原点の動き、ただ1つです。',
 ['原点の媒質は、|単振動していますね。|だから、サインで書けます。','$y=A\\sin\\omega t$'],
 ['1周で、周期T。|ωは、2πわるTです。','$y=A\\sin\\dfrac{2\\pi}{T}t$'],
 '確かめてみましょう。|4分の1周期で、山。|半周期で、0。|4分の3周期で、谷になります。',
 'グラフから読みとるのは、|振幅Aと、|周期T。この2つだけです。'],
draw:function(g){var C=g.C,s=g.s,Y=150,am=62,X=150,Tp=150,W=290,t=s===3?(g.k(3,3)>0?g.lerp(.5,.75,g.k(3,3)):g.k(3,2)>0?g.lerp(.25,.5,g.k(3,2)):.25*g.k(3,1)):(g.t*.3)%1.9,y=Y-am*Math.sin(P2*t);g.line(70,Y-am-10,70,Y+am+10,{c:C.S});g.line(60,Y,80,Y);g.txt(70,Y+am+28,'原点の媒質',{z:13});ax(g,X,Y,W+20,92,'t','y');g.fn(function(x){return Y-am*Math.sin(P2*(x-X)/Tp);},X,X+Math.max(1,(s===3||s===4)?W-5:t*Tp),{c:s===3?'#b7d3ee':C.B,w:3});if(s===3)g.fn(function(x){return Y-am*Math.sin(P2*(x-X)/Tp);},X,X+Math.max(1,t*Tp),{c:C.B,w:3.6});if(s===4){t=(g.t*.3)%1.9;y=Y-am*Math.sin(P2*t);}g.line(70,y,X+t*Tp,y,{dash:1,c:'#e6b800'});g.circ(70,y,10,{f:C.R});g.circ(X+t*Tp,y,6,{f:C.R});
 if(s===0)g.pop(330,40,'まずは 原点だけ',g.k(0,2),{c:C.R});if(s===3)g.txt(X+t*Tp+4,y-18,t<.26?'{T/4}：山':t<.51?'{T/2}：0':'{3T/4}：谷',{c:C.R,a:'l',k:t>.24?1:0});if(s===4||s===2){g.dim(X,Y+am+14,X+Tp,Y+am+14,'T',s===2?g.k(2,0):g.k(4,2),{ly:14,c:C.O});g.dim(X+Tp/4,Y,X+Tp/4,Y-am,'A',s===2?0:g.k(4,1),{lx:14,c:C.R});}if(s===1)g.pop(330,40,'単振動 → サイン',g.k(1,2),{c:C.B});}});
A('W14',{t:'波の式　おくれて、同じ動きをする',sc:[
 '波が、右に進んでいます。|原点と、はなれた点Pを、くらべてみましょう。',
 '点Pは、原点より、|おくれて、|まったく同じ動きをしています。',
 ['おくれる時間は、|距離xを、速さvで割ったもの。','$\\dfrac{x}{v}$'],
 ['だから、原点の式の、tを、|「t引く、おくれ」に、おきかえるだけ。|これが、波の式です。','$y=A\\sin\\dfrac{2\\pi}{T}\\left(t-\\dfrac{x}{v}\\right)$'],
 ['v＝[λ/T=>ラムダわるティー]を入れて、整理すると、|よく見る形になります。','$y=A\\sin2\\pi\\left(\\dfrac tT-\\dfrac x\\lambda\\right)$'],
 '式を見たら、|tの下にあるのが、周期T。|xの下にあるのが、波長λ。すぐに読みとれますね。'],
draw:function(g){var C=g.C,s=g.s,X=60,Y=140,am=46,lam=170,w=1.9,d=lam*.75,ph=w*(s===0?g.t:g.T);ax(g,X,Y,390,80,'x','y');var L=s===0?Math.min(375,g.t*w/P2*lam+1):375;g.fn(function(x){return Y-am*Math.sin(ph-P2*(x-X)/lam);},X,X+L,{c:C.B,w:3});var y1=s===0&&L<d?Y:Y-am*Math.sin(ph-P2*d/lam);g.line(X+d,Y-am,X+d,Y+am,{c:C.L});g.circ(X,Y-am*Math.sin(ph),8,{f:C.R});g.circ(X+d,y1,8,{f:C.G});g.txt(X+d,Y+66,'P',{c:C.G,z:18});g.txt(X-18,Y+16,'O',{z:14});
 if(s===1||s===2)g.pop(350,40,'P は おくれて 同じ動き',s===1?g.k(1,1):1,{c:C.G});if(s>=2&&s<5)g.dim(X,Y+90,X+d,Y+90,'x',s===2?g.k(2,1):1,{ly:14,c:C.O});if(s===2)g.pop(330,240,'おくれ＝x ÷ v',g.k(2,1),{c:C.O});if(s===3)g.pop(330,240,'t → t－x／v',g.k(3,1),{c:C.R,z:18});if(s===4)g.pop(330,240,'－ なら 右へ進む波',1,{c:C.B});if(s===5){g.pop(150,260,'t の下 → 周期 T',g.k(5,1),{c:C.O});g.pop(360,260,'x の下 → 波長 λ',g.k(5,2),{c:C.R});}}});
A('W15',{t:'左に進む波の式　符号が変わるわけ',sc:[
 '今度は、波が、左に進んでいます。',
 '点Pを見てください。|原点より、|先に、振動していますね。',
 ['先に、動くので、|「おくれ」は、マイナス。|だから、引き算が、足し算に変わります。','$y=A\\sin\\dfrac{2\\pi}{T}\\left(t+\\dfrac xv\\right)$'],
 ['まとめましょう。|マイナスなら、右へ。|プラスなら、左へ進む波です。','$y=A\\sin2\\pi\\left(\\dfrac tT\\mp\\dfrac x\\lambda\\right)$'],
 '符号と、進む向きが、|逆に見えるので、|まちがえやすいところです。気をつけましょう。'],
draw:function(g){var C=g.C,s=g.s,X=60,am=s>=3?32:46,lam=170,w=1.9,ph=w*g.T;if(s>=3){[[80,1,C.B,'t／T － x／λ　→ 右へ'],[210,-1,C.G,'t／T ＋ x／λ　→ 左へ']].forEach(function(q,i){ax(g,X,q[0],390,46,'x','y');g.fn(function(x){return q[0]-am*Math.sin(ph-q[1]*P2*(x-X)/lam);},X,X+375,{c:q[2],w:3});g.arr(q[1]>0?250:310,q[0]-48,q[1]*60,0,q[2],1,'',{w:5});g.txt(300,q[0]+54,q[3],{c:q[2],k:s===3?g.k(3,i+1):1});});return;}
 var Y=140,d=lam*.75;ax(g,X,Y,390,80,'x','y');g.fn(function(x){return Y-am*Math.sin(ph+P2*(x-X)/lam);},X,X+375,{c:C.B,w:3});g.arr(400,40,-70,0,C.O,1,'',{w:5});g.line(X+d,Y-am,X+d,Y+am,{c:C.L});g.circ(X,Y-am*Math.sin(ph),8,{f:C.R});g.circ(X+d,Y-am*Math.sin(ph+P2*d/lam),8,{f:C.G});g.txt(X+d,Y+66,'P',{c:C.G,z:18});g.txt(X-18,Y+16,'O',{z:14});if(s===1)g.pop(300,250,'P のほうが 先に動く',g.k(1,2),{c:C.G});if(s===2)g.pop(300,250,'t → t＋x／v',g.k(2,2),{c:C.R,z:18});}});
A('W16',{t:'波形から式を作る　最初の動きに注意',sc:[
 '時刻0の、波形の図から、式を作る問題です。',
 'まず、原点が、このあと、|上に動くか、下に動くかを、調べます。',
 '波形を、進む向きに、少しずらしましょう。|原点は、下に下がりました。',
 ['下から始まるので、|原点の式には、|マイナスがつきます。','$y=-A\\sin\\dfrac{2\\pi}{T}t$'],
 ['あとは、いつもの通り。|tを、おくれの分だけ、おきかえれば、|完成です。','$y=-A\\sin\\dfrac{2\\pi}{T}\\left(t-\\dfrac xv\\right)$']],
draw:function(g){var C=g.C,s=g.s,X=80,Y=140,am=50,lam=180,d=s===2?26*g.k(2,0,1.2):s>2?26:0,go=s===4;ax(g,X,Y,370,80,'x','y');g.wave(X,X+355,Y,am,lam,0,{c:s>=2?'#a9c8e6':C.B,w:3});var ph=go?1.8*g.t:P2*d/lam;if(s>=2)g.wave(X,X+355,Y,am,lam,ph,{c:C.R,w:3});g.arr(330,40,64,0,C.O,1,'進む向き',{ly:-14,lx:-36});g.txt(X-16,Y-14,'O',{z:14});g.circ(X,go?Y+am*Math.sin(ph):Y,7,{f:C.R});if(s===1){g.arr(X-10,Y,0,-36,C.S,g.k(1,1),'？',{dash:1,a:'r'});g.arr(X-10,Y,0,36,C.S,g.k(1,1),'？',{dash:1,a:'r'});}if(s===2||s===3){g.arr(X,Y,0,am*Math.sin(P2*26/lam)*1.6,C.G,s===2?g.k(2,1):1,'下へ',{w:5,a:'r',lx:-14});}if(s===3){ /* 原点の y–t */var X2=250,Y2=245;g.arr(X2,Y2,180,0,C.K,1,'t',{w:1.4});g.arr(X2,Y2+36,0,-76,C.K,1,'y',{w:1.4});g.fn(function(x){return Y2+28*Math.sin((x-X2)/110*P2);},X2,X2+165,{c:C.G,w:3,k:g.k(3,1,1.4)});}if(s===4)g.pop(300,255,'最後に t → t－x／v',g.k(4,1),{c:C.R});}});
})();
