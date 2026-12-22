/* 音 A */
(function(){var A=VXP.add;
A('A13',{t:'ドップラー効果　音源が動くとき',sc:[
 '救急車が止まって、音を出しています。|音の波は、丸く、同じ間かくで広がります。|前の人にも、後ろの人にも、同じ高さに聞こえます。',
 '救急車が、右に走りだしました。|波を1つ出すたびに、出す場所が前へずれていきます。',
 ['すると、前のほうは、|波がつまって、波長が短くなります。','$\\lambda\'=\\dfrac{V-v}{f}$'],
 ['後ろのほうは、|波がのびて、波長が長くなります。','$\\lambda\'\'=\\dfrac{V+v}{f}$'],
 ['音の速さVは、救急車が動いても変わりません。|だから、波長の短い前の人には、1秒間にたくさんの波が届いて、|高い音に聞こえます。','$f\'=\\dfrac{V}{\\lambda\'}=\\dfrac{V}{V-v}\\,f$'],
 ['後ろの人には、|低い音に聞こえます。|救急車が通りすぎた瞬間に、音が低くなるのは、このためです。','$f\'\'=\\dfrac{V}{V+v}\\,f$']],
draw:function(g){var C=g.C,s=g.s,V=58,v=s?26:0,P=.42,y=150;
 // 1番目の字幕から走りだす。画面からはみ出さないように、くり返す
 var cyc=9.5,t=s?g.since(1,0)%cyc:g.t,x0=s?115:240,sx=x0+v*t;
 for(var i=0;i<60;i++){var te=(Math.floor(t/P)-i)*P;if(!s&&te<0)break;if(te<-6)break;var ex=te<0?x0:x0+v*te,r=V*(t-te);if(r>0&&r<420)g.circ(ex,y,r,{c:'rgba(31,111,178,'+Math.max(.12,.75-r/420)+')',w:1.8});if(s===1&&te>=0&&r>0&&te>t-3)g.circ(ex,y,2.5,{f:C.O,c:0});}
 g.line(0,y+30,W,y+30,{c:C.L,w:2});
 var W=480;
 // 救急車
 g.box(sx-4,y+24,52,26,'',{f:'#fff'});g.rect(sx-30,y+8,52,5,{f:C.R,c:0});g.rect(sx+8,y,12,9,{f:'#cfe8fb',w:1.2});g.circ(sx-6,y-5,4,{f:C.R,w:1.2});g.circ(sx-18,y+25,6,{f:'#667'});g.circ(sx+10,y+25,6,{f:'#667'});
 g.man(456,y+30,48,{});g.man(24,y+30,48,{hx:-8});
 if(s)g.arr(sx-20,y-22,44,0,C.O,g.k(1,0),'v');
 if(s===0){g.pop(240,40,'どちらにも同じ高さ',g.k(0,2),{c:C.B});}
 if(s===1)g.pop(240,262,'波を出す場所（オレンジの点）が前へずれる',g.k(1,1),{c:C.O});
 if(s===2)g.pop(370,45,'つまる：波長が短い',g.k(2,1),{c:C.P,tx:Math.min(420,sx+60),ty:y-20});
 if(s===3)g.pop(100,45,'のびる：波長が長い',g.k(3,1),{c:C.N,tx:Math.max(50,sx-80),ty:y-20});
 if(s===4){g.pop(390,250,'高い音 ♪',g.k(4,2),{c:C.P,tx:456,ty:y+34});g.pop(250,45,'前の人に届く波が多い',g.k(4,1),{c:C.B});}
 if(s===5){g.pop(100,250,'低い音 ♪',g.k(5,1),{c:C.N,tx:24,ty:y+34});}
}});
})();
(function(){var A=VXP.add,P2=2*Math.PI;
/* 丸く広がる音 */
function rings(g,x,y,V,P,t,o){o=o||{};for(var i=0;i<40;i++){var te=(Math.floor(t/P)-i)*P,r=V*(t-te);if(te<(o.from===undefined?-20:o.from))break;if(r>(o.R||420))break;if(r>1)g.circ(x,y,r,{c:o.c||'rgba(31,111,178,'+Math.max(.12,.7-r/420)+')',w:1.8,a:o.a,b:o.b});}}
function spk(g,x,y,l,d){d=d||1;g.at(x,y,0,function(){g.poly([[-10*d,-8],[0,-8],[12*d,-18],[12*d,18],[0,8],[-10*d,8]],{f:'#8fa3bd',w:1.8});});if(l)g.txt(x-4*d,y+30,l,{z:14});}
function fork(g,x,y,t,l){var q=2*Math.sin(t*60);g.line(x-8-q,y-50,x-8,y-10,{w:5,c:'#789'});g.line(x+8+q,y-50,x+8,y-10,{w:5,c:'#789'});g.circ(x,y-10,8,{a:0,b:Math.PI,c:'#789',w:5});g.line(x,y-2,x,y+16,{w:5,c:'#789'});if(l)g.txt(x,y+32,l,{z:13});}
A('A1',{t:'音の速さは、気温で変わる',sc:[
 'たいこをたたくと、|まわりの空気が、押されて、|その動きが、次々につたわります。これが音です。',
 '空気の中では、|1秒間に、およそ340メートル。|自動車より、ずっと速いですね。',
 ['気温が高いほど、|空気の分子が、元気に動くので、|音も、速くつたわります。1度上がるごとに、0.6メートル毎秒、速くなります。','$V=331.5+0.6t$'],
 '水の中では、もっと速く、|固い鉄の中では、さらに速い。|でも、真空の中では、つたわりません。つたえるものが、ないからです。'],
draw:function(g){var C=g.C,s=g.s,w=5,lam=90;if(s===0){for(var j=0;j<7;j++)for(var i=0;i<34;i++){var x0=80+i*12,ph=w*g.t,k=(x0-80)/lam*P2,u=(ph>k)?8*Math.sin(k-ph):0;g.circ(x0+u,90+j*20,3,{f:'#8fbbe4',c:0});}var q=6*Math.sin(-w*g.t);g.c.save();g.c.beginPath();g.c.ellipse(62+q,150,12,58,0,0,7);g.c.fillStyle='#e9c892';g.c.fill();g.c.lineWidth=2.4;g.c.strokeStyle='#223';g.c.stroke();g.c.restore();g.pop(300,40,'空気の ゆれが つたわる',g.k(0,2),{c:C.B});return;}
 var rows=s===1?[['車',.09,'#ddd'],['音（空気）',1,C.B]]:s===2?[['0℃：331.5 m/s',331.5/340,C.B],['30℃：349.5 m/s',349.5/340*1.08,C.R]]:[['空気 340 m/s',.23,C.B],['水 約1500 m/s',1,C.G],['鉄 約5000 m/s',3.2,C.O],['真空：つたわらない',0,C.S]];
 rows.forEach(function(r,i){var Y=60+i*62+(rows.length===2?40:0),t=g.t%4.4,x=170+Math.min(290,t*(s===3?70:s===2?66:90)*r[1]);g.txt(160,Y,r[0],{a:'r',z:14});g.line(170,Y,460,Y,{c:C.L,w:8});if(r[1]){g.line(170,Y,x,Y,{c:r[2],w:8});if(i===0&&s===1)g.car(x+10,Y+8,34,{});else [0,1,2].forEach(function(j){g.circ(x-6-j*8,Y,9+j*0,{a:-.9,b:.9,c:r[2],w:3});});}else g.txt(320,Y,'×',{c:C.R,z:24});});if(s===2)g.pop(310,250,'1℃で ＋0.6 m/s',g.k(2,2),{c:C.R});}});
A('A2',{t:'やまびこ　往復の時間に注意',sc:[
 '山に向かって、ヤッホー！|しばらくして、声が、返ってきました。',
 '音は、行って、帰ってきます。|だから、進んだ道のりは、|距離の2倍ですね。',
 ['片道の距離は、|速さかける時間を、|2で割ります。','$L=\\dfrac{Vt}{2}$'],
 'かみなりは、どうでしょう。|光は、一瞬で届くので、|音だけが、おくれて聞こえます。',
 ['光ってから、音が聞こえるまでの時間に、|音の速さをかければ、|かみなりまでの距離です。こちらは、片道なので、2で割りません。','$L=Vt$']],
draw:function(g){var C=g.C,s=g.s,Y=230;g.floor(0,480,Y);if(s<=2){g.poly([[360,Y],[400,90],[430,130],[455,70],[480,120],[480,Y]],{f:'#c9d8b8'});g.man(60,Y,70,{});var T=3.4,t=g.t%4.4,u=Math.min(t,T)/T,go=u<.5,x=go?80+290*u*2:370-290*(u-.5)*2;for(var i=0;i<3;i++)g.circ(x-(go?1:-1)*i*10,170,16,{a:go?-.8:Math.PI-.8,b:go?.8:Math.PI+.8,c:go?C.B:C.R,w:3.4});g.dim(70,262,380,262,'L',s>=1?1:0,{ly:14});g.txt(110,140,t<1?'ヤッホー！':t>T?'ヤッホー…':'',{c:t<1?C.B:C.R});g.txt(240,60,t.toFixed(1)+' 秒',{z:20});if(s>=1){g.line(80,196,go?x:370,196,{c:C.B,w:4});if(!go)g.line(370,206,x,206,{c:C.R,w:4});}if(s===2)g.pop(240,110,'往復 → ÷2',g.k(2,2),{c:C.R});return;}
 t=g.t%4.6;g.man(60,Y,70,{});g.circ(400,50,24,{f:'#9aa7b8',c:0});g.circ(426,56,20,{f:'#9aa7b8',c:0});g.circ(374,58,18,{f:'#9aa7b8',c:0});if(t<.35){g.rect(0,0,480,300,{f:'#fff7b0',al:.5,c:0});g.poly([[405,72],[388,130],[402,130],[386,200],[424,118],[408,118],[420,72]],{f:'#ffd400'});}var x=390-Math.min(310,t*90);if(t>.1)for(i=0;i<3;i++)g.circ(x+i*10,150,18,{a:Math.PI-.8,b:Math.PI+.8,c:C.B,w:3.4});g.txt(240,50,Math.min(3.4,t).toFixed(1)+' 秒',{z:20});if(t>3.4)g.txt(80,130,'ゴロゴロ…',{c:C.B});if(s===4){g.dim(70,262,400,262,'L＝Vt（片道）',g.k(4,1),{ly:14,c:C.R});}}});
A('A3',{t:'2つのスピーカー　大きい所と小さい所',sc:[
 '2つのスピーカーから、同じ音を出します。|歩いてみると、|音が、大きくなったり、小さくなったりします。',
 '水面の波と、同じ。|音の、干渉です。',
 ['まず、波長を出しましょう。','$\\lambda=\\dfrac{V}{f}$'],
 ['2つの道のりの差が、|波長の整数倍なら、大きく。|半波長ずれると、小さく聞こえます。','$|l_1-l_2|=m\\lambda\\;\\to\\;\\text{大}$'],
 '真ん中の線の上は、|経路差が0。|いつも、大きく聞こえますよ。'],
draw:function(g){var C=g.C,s=g.s,x0=60,ya=105,yb=195,lam=26,V=52,P=lam/V;rings(g,x0+12,ya,V,P,g.T+20,{a:-1.3,b:1.3});rings(g,x0+12,yb,V,P,g.T+20,{a:-1.3,b:1.3,c:'rgba(42,157,75,.45)'});spk(g,x0,ya,'S₁');spk(g,x0,yb,'S₂');var X=360,sy=s===4?150:s===3?(g.lerp(237.5,192.3,g.k(3,2))):150+100*Math.sin(g.t*.8),L1=Math.hypot(X-x0-12,sy-ya),L2=Math.hypot(X-x0-12,sy-yb),am=Math.abs(Math.cos(Math.PI*(L1-L2)/lam));g.line(X,30,X,280,{dash:1,c:C.L});g.circ(X,sy,13,{f:'#ffe0c2'});g.line(x0+12,ya,X-12,sy,{c:C.B,w:s>=3?3:1.2});g.line(x0+12,yb,X-12,sy,{c:C.G,w:s>=3?3:1.2});g.rect(400,60,26,180,{f:'#fff'});g.rect(400,240-180*am,26,180*am,{f:am>.6?C.R:C.B,c:0});g.txt(413,254,'音の大きさ',{z:13});
 if(s===3)g.pop(210,275,'差＝'+(Math.abs(L1-L2)/lam).toFixed(1)+'λ',1,{c:am>.5?C.R:C.B,z:17});if(s===4){g.line(x0,150,X,150,{c:C.O,w:3});g.pop(210,275,'経路差 0 → いつも大',g.k(4,2),{c:C.R});}if(s===2)g.pop(210,275,'λ＝V ÷ f',g.k(2,0),{c:C.R});if(s===1)g.pop(210,275,'音の干渉',g.k(1,1),{c:C.R});}});
A('A4',{t:'クインケ管　道の長さを変えてみよう',sc:[
 'ここから入った音が、|2つの道に分かれて、|出口で、また出会います。',
 '同じ長さなら、|山と山が、そろって出てくるので、|大きく聞こえます。',
 ['片方の管を、dだけ引き出すと、|行きと帰りで、|道は、2d長くなります。','$\\text{経路差}=2d$'],
 ['2dが、半波長になると、|山と谷が出会って、|音が、消えてしまいます。','$2d=\\dfrac{\\lambda}{2}$'],
 ['さらに引き出して、次に消えるのは、|2dが、3/2波長のとき。|引き出した差から、波長がわかります。','$2d\'=\\dfrac{3\\lambda}{2}$']],
draw:function(g){var C=g.C,s=g.s,lam=88,X=210,yt=90,yb=210,d=s<=1?0:s===2?lam/4*g.k(2,0,1.6)*.6:s===3?lam/4*(.6+.4*g.k(3,0,1.2)):lam/4*(1+2*g.k(4,0,3)),xl=X-70,xr=X+70+d;
 function tube(p,c){g.poly(p,{close:false,c:'#b8c4d4',w:20});g.poly(p,{close:false,c:c,w:15});}var U=[[X,40],[X,yt],[xl,yt],[xl,yb],[X,yb],[X,265]],D=[[X,yt],[xr,yt],[xr,yb],[X,yb]];tube(U,'#eaf2fb');tube(D,'#fff3df');g.line(X+34,yt-16,X+34,yt+16,{c:C.S});g.line(X+34,yb-16,X+34,yb+16,{c:C.S});spk(g,X-26,34,'');g.txt(X-56,34,'P',{});g.txt(X-22,262,'Q',{});g.txt(xr+22,150,'A',{});g.txt(xl-22,150,'B',{});
 var u=g.T*60;var PL=[[X,46],[X,yt],[xl,yt],[xl,yb],[X,yb]],PR=[[X,46],[X,yt],[xr,yt],[xr,yb],[X,yb]];g.flow(PL,u,{n:Math.round((44+140+120)/lam*1.0+.0)||3,c:C.B,r:6});var LL=44+70+120+70,LR=LL+2*d;/* 山の位置：波長ごと */
 g.circ(0,0,0);var am=Math.abs(Math.cos(Math.PI*2*d/lam));[PR].forEach(function(p){for(var z=(u%lam);z<LR;z+=lam){var q=g.on_path(p,z);g.circ(q[0],q[1],6,{f:C.O,c:0});}});
 g.rect(400,60,26,180,{f:'#fff'});g.rect(400,240-180*am,26,180*am,{f:am>.5?C.R:C.B,c:0});g.txt(413,256,'Qの音',{z:13});if(d>4)g.dim(X+70,yt-28,xr,yt-28,s===4?"d′":'d',1,{ly:-12,c:C.R});if(s===3)g.pop(90,150,'音が消えた！',g.k(3,2),{c:C.B});if(s===1)g.pop(90,150,'そろう → 大',g.k(1,2),{c:C.R});if(s===2)g.pop(90,150,'2d 長くなる',g.k(2,2),{c:C.O});if(s===4)g.pop(90,150,'2回目の「消える」',g.k(4,1),{c:C.B});}});
A('A5',{t:'うなり　少しだけちがう2つの音',sc:[
 '高さが、少しだけちがう音を、同時に鳴らします。|すると、ウワーン、ウワーンと、大きさが変わります。これが、うなりです。',
 '2つの波を、重ねてみましょう。|そろっている所は、大きく、|ずれている所は、打ち消しあって、小さくなります。',
 ['1秒間の、うなりの回数は、|2つの振動数の、|差になります。','$f=|f_1-f_2|$'],
 'たとえば、440ヘルツと、444ヘルツなら、|1秒間に、4回です。',
 ['うなり1回にかかる時間、周期は、|その逆数ですね。','$T=\\dfrac{1}{|f_1-f_2|}$']],
draw:function(g){var C=g.C,s=g.s,X=40,W=400,l1=20,l2=22.2,ph=g.T*3;if(s===0){fork(g,120,140,g.t,'440 Hz');fork(g,200,140,g.t,'444 Hz');var am=Math.abs(Math.cos(g.t*3));g.txt(350,60,'音の大きさ',{z:14});g.circ(350,145,20+55*am,{f:'rgba(232,80,90,'+(.15+.5*am)+')',c:C.R});g.txt(350,145,am>.7?'大':am<.3?'小':'',{z:20});return;}
 g.fn(function(x){return 60-18*Math.sin(P2*(x-X)/l1-ph);},X,X+W,{c:C.B,w:1.8,n:400});g.fn(function(x){return 115-18*Math.sin(P2*(x-X)/l2-ph);},X,X+W,{c:C.G,w:1.8,n:400});var Y=200,B=1/(1/l1-1/l2);g.fn(function(x){return Y-18*Math.sin(P2*(x-X)/l1-ph)-18*Math.sin(P2*(x-X)/l2-ph);},X,X+W,{c:C.R,w:2,n:500});g.fn(function(x){return Y-38*Math.abs(Math.cos(Math.PI*(x-X)/B));},X,X+W,{c:C.O,w:2.4,dash:1,n:200});
 if(s===1){[0,B].forEach(function(b){g.rect(X+b-(b?26:0),36,b?52:26,104,{f:'#ffe08a',al:.4*g.k(1,1),c:0});});[B/2,1.5*B].forEach(function(b){if(b<W)g.rect(X+b-20,36,40,104,{f:'#9fc6ea',al:.4*g.k(1,2),c:0});});g.txt(X+B,Y+56,'大',{c:C.R,k:g.k(1,1),z:19});g.txt(X+B/2,Y+56,'小',{c:C.B,k:g.k(1,2),z:19});}else g.dim(X,Y+52,X+B,Y+52,s===4?'T':'うなり1回',1,{ly:16,c:C.O});if(s===3)g.pop(330,270,'444－440 ＝ 4回',g.k(3,1),{c:C.R});if(s===2)g.pop(330,270,'差が うなりの回数',g.k(2,2),{c:C.R});}});
A('A6',{t:'うなりの問題　候補は2つある',sc:[
 '400ヘルツのおんさと鳴らすと、うなりが、1秒に3回。|さて、もう一方は、何ヘルツでしょう？',
 'わかるのは、差が3、ということだけ。|だから、候補は、|397か、403の、2つです。',
 'どちらかを決めるには、|もう1つ、手がかりが必要です。',
 '弦を強くはると、音は、高くなります。|うなりが、ふえたなら、|400から、はなれていったので、はじめは403です。',
 '反対に、うなりが、へったなら、|400に、近づいたので、|はじめは、397だったとわかります。'],
draw:function(g){var C=g.C,s=g.s,Y=150,X0=240,u=34;g.line(40,Y,440,Y,{w:2.4});for(var i=-5;i<=5;i++)g.line(X0+i*u,Y-6,X0+i*u,Y+6);g.circ(X0,Y,9,{f:C.B});g.txt(X0,Y+28,'400',{c:C.B});g.arr(400,Y+60,60,0,C.S,1,'高い',{ly:16,lx:-34});if(s>=1){var k=s===1?g.k(1,1):1;[-3,3].forEach(function(q){var on=s<3||s===3&&q>0||s===4&&q<0,mv=s>=3?1.3*u*g.k(s,1,2)*.9:0,a=on?1:.25;g.alpha(k*a,function(){g.circ(X0+q*u,Y,9,{f:C.O});g.txt(X0+q*u,Y+28,q<0?'397':'403',{c:C.O});if(on&&s>=3){g.circ(X0+q*u+mv,Y,9,{f:C.R});g.arr(X0+q*u,Y-20,Math.max(2,mv),0,C.R,mv>4?1:0,'');}});g.dim(X0,Y-44,X0+q*u+(on?mv:0),Y-44,'差3'.slice(0,s>=3?1:2),k*(on?1:0),{ly:-13});});}
 if(s===0)g.pop(240,60,'うなり 3回／秒',g.k(0,1),{c:C.R});if(s===2)g.pop(240,60,'もう1つの手がかりは？',g.k(2,1),{c:C.R});if(s===3)g.pop(240,250,'うなりが ふえた → 403',g.k(3,2),{c:C.R});if(s===4)g.pop(240,250,'うなりが へった → 397',g.k(4,2),{c:C.R});}});
A('A7',{t:'弦の振動　腹の数で音が変わる',sc:[
 '両はしを、とめた弦を、はじきます。|両はしは、動けないので、必ず、節になります。',
 ['いちばん簡単なのは、|腹が1つ。これが、基本振動です。|弦の長さは、半波長ですね。','$L=\\dfrac{\\lambda}{2}$'],
 ['腹が2つなら、2倍振動。|3つなら、3倍振動。|半波長が、何個入るかを、数えます。','$L=m\\times\\dfrac{\\lambda}{2}$'],
 ['波の速さは、同じなので、|波長が短いほど、振動数は大きく、|高い音になります。','$f=\\dfrac{v}{\\lambda}=\\dfrac{mv}{2L}$'],
 'だから、m倍振動の振動数は、|基本振動の、ちょうどm倍です。'],
draw:function(g){var C=g.C,s=g.s,X=60,L=340;function st(Y,m,am,w){g.fn(function(x){return Y-am*Math.sin(m*Math.PI*(x-X)/L)*Math.cos(w*g.T);},X,X+L,{c:C.R,w:3.4});g.fn(function(x){return Y-am*Math.sin(m*Math.PI*(x-X)/L);},X,X+L,{c:C.L,w:1.4,dash:1});g.fn(function(x){return Y+am*Math.sin(m*Math.PI*(x-X)/L);},X,X+L,{c:C.L,w:1.4,dash:1});for(var i=0;i<=m;i++)g.circ(X+i*L/m,Y,i%m?4.5:7,{f:C.K});}
 if(s<=1){st(130,1,46,6);g.txt(X,160,'節',{z:14});g.txt(X+L,160,'節',{z:14});if(s===1){g.txt(X+L/2,68,'腹',{c:C.O});g.dim(X,200,X+L,200,'L ＝ {λ/2}',g.k(1,2),{ly:26,c:C.B});}return;}
 [[55,1],[150,2],[245,3]].forEach(function(q,i){var on=s===2?(i===0?1:g.k(2,i-1)):1;g.alpha(on,function(){st(q[0],q[1],28,3.4*q[1]);g.txt(X+L+42,q[0],s===2?['基本','2倍振動','3倍振動'][i]:s===3?['低い','','高い'][i]:['f₁','2f₁','3f₁'][i],{z:14,c:C.R});});});}});
A('A8',{t:'弦を伝わる波の速さ　強くはると速い',sc:[
 'おもりで、弦を引っぱります。|弦の上を、波が、進んでいきます。',
 '強くはると、|もどそうとする力が、大きくなって、|波は、速くなります。',
 '太くて重い弦だと、|動きにくいので、|おそくなります。',
 ['式にすると、こうです。|Sが、引っぱる力。|ローは、1メートルあたりの重さ、線密度です。','$v=\\sqrt{\\dfrac{S}{\\rho}}$'],
 'ギターも、同じ。|細い弦を、強くはるほど、|高い音が出ますね。'],
draw:function(g){var C=g.C,s=g.s;function str(Y,m,v,w,lab,f){g.line(40,Y+34,360,Y+34,{c:'#caa',w:3});g.circ(50,Y,7,{f:C.K});var t=(g.t*v)%330,c=55+t;g.fn(function(x){return Y-24*Math.exp(-Math.pow((x-c)/16,2));},50,370,{c:C.B,w:w,n:140});g.pulley(370,Y+13,13,0);g.line(383,Y+13,383,Y+34);var h=18+m*12;g.box(383,Y+34+h,16+m*10,h,m>1?'重':'',{z:12});g.txt(200,Y-38,lab||'',{z:14,c:f});}
 if(s===0||s===3)str(110,1.4,110,2.6);if(s===1){str(75,.6,70,2.6,'弱くはる',C.S);str(205,2.4,150,2.6,'強くはる → 速い',C.R);}if(s===2){str(75,1.4,130,2,'細い弦',C.S);str(205,1.4,65,6,'太くて重い弦 → おそい',C.R);}if(s===3){g.arr(330,92,44,0,C.P,g.k(3,1),'S');g.pop(170,220,'S：張力　ρ：1mの重さ',g.k(3,2),{c:C.R});}
 if(s===4){[[70,1.6,7,'細い・強い → 高い音'],[190,6,2.6,'太い・ゆるい → 低い音']].forEach(function(q){g.fn(function(x){return q[0]-20*Math.sin(Math.PI*(x-60)/360)*Math.cos(q[2]*2*g.t);},60,420,{c:C.R,w:q[1]});g.circ(60,q[0],5,{f:C.K});g.circ(420,q[0],5,{f:C.K});g.txt(240,q[0]+48,q[3],{z:15});});}}});
A('A9',{t:'弦の波と、空気の波　同じものは？',sc:[
 '弦が振動すると、|まわりの空気がゆれて、|音になって、広がります。',
 ['弦が、1回振動すれば、|空気も、1回振動します。|だから、振動数は同じです。','$f_{\\text{弦}}=f_{\\text{音}}$'],
 'でも、進む速さは、|弦の上と、空気の中で、ちがいます。',
 ['だから、波長も、ちがいます。|それぞれの速さを、|同じfで割りましょう。','$\\lambda_{\\text{弦}}=\\dfrac{v}{f}\\qquad\\lambda_{\\text{音}}=\\dfrac{V}{f}$'],
 '弦を、短くおさえると、|波長が短くなって、|高い音になります。バイオリンや、ギターと同じですね。'],
draw:function(g){var C=g.C,s=g.s,Y=90,w=4,sh=s===4?1-.4*g.k(4,0,1):1,L=170*sh,X=40,ww=w/sh,ph=ww*g.T;g.line(X,Y,X+170,Y,{c:C.L});g.fn(function(x){return Y-30*Math.sin(Math.PI*(x-X)/L)*Math.sin(-ph);},X,X+L,{c:C.R,w:3.4});g.circ(X,Y,6,{f:C.K});g.circ(X+L,Y,6,{f:s===4?C.O:C.K});if(s===4)g.line(X+L,Y,X+170,Y,{c:C.R,w:3.4});g.txt(X+85,Y+52,'弦',{});
 var lam=150*sh;for(var i=0;i<24;i++)for(var j=0;j<5;j++){var x0=240+i*10,u=7*Math.sin(P2*(x0-240)/lam-ph);g.circ(x0+u,Y-34+j*17,3,{f:'#8fbbe4',c:0});}g.txt(355,Y+62,'空気（音）',{});if(s>=1&&s<4){var n=Math.floor(ph/P2)%10;g.txt(X+85,205,'振動 '+n+' 回',{c:C.R,k:s===1?g.k(1,0):1});g.txt(355,205,'振動 '+n+' 回',{c:C.B,k:s===1?g.k(1,1):1});if(s===1)g.pop(240,260,'振動数は 同じ',g.k(1,2),{c:C.R});}if(s===2){g.pop(125,255,'速さ v',g.k(2,1),{c:C.R});g.pop(355,255,'速さ V＝340 m/s',g.k(2,1),{c:C.B});}if(s===3){g.pop(125,255,'λ＝2L',g.k(3,1),{c:C.R});g.pop(355,255,'λ＝V ÷ f',g.k(3,1),{c:C.B});}if(s===4)g.pop(240,240,'短い → 高い音 ♪',g.k(4,2),{c:C.R});}});
/* 管：open=右はしが開くか。左は音の入口（開） */
function pipe(g,X,Y,L,h,closed){g.line(X,Y-h,X+L,Y-h,{w:3});g.line(X,Y+h,X+L,Y+h,{w:3});if(closed)g.line(X+L,Y-h,X+L,Y+h,{w:5});}
function air(g,X,Y,L,h,q,closed,w,o){var C=g.C,k=q*Math.PI/2/L,cs=Math.cos(w*g.T),dir=closed?1:1;function f(x){return Math.cos(k*(x-X));}[1,-1].forEach(function(z){g.fn(function(x){return Y-z*(h-6)*f(x);},X,X+L,{c:C.L,w:1.6,dash:1});});g.fn(function(x){return Y-(h-6)*f(x)*cs;},X,X+L,{c:C.R,w:3});if(o&&o.p)for(var i=0;i<=L/11;i++){var x=X+i*11;g.circ(x+8*f(x)*cs,Y+h+14,3,{f:'#8fbbe4',c:0});}for(i=0;i<=q;i++){var xx=X+i*L/q;if(Math.abs(f(xx))<.01)g.circ(xx,Y,5,{f:C.K});}}
A('A10',{t:'閉管　4分の1波長が、いくつ入る？',sc:[
 '片方が閉じた管に、音を送ります。|ちょうどよい高さのとき、|大きな音で鳴りひびきます。これが、共鳴です。',
 '閉じたはしでは、|空気が、動けないので、節。|開いた口では、よく動くので、腹になります。',
 ['いちばん簡単な形は、|節から腹まで。|4分の1波長です。','$L=\\dfrac{\\lambda}{4}$'],
 ['次は、4分の3。その次は、4分の5。|奇数だけ、ですね。','$L=(2m-1)\\dfrac{\\lambda}{4}$'],
 '偶数だと、|閉じたはしが、腹になってしまいます。|だから、2倍振動や、4倍振動は、ないのです。'],
draw:function(g){var C=g.C,s=g.s,X=70,L=300;if(s<=2){var Y=130,h=40;pipe(g,X,Y,L,h,1);air(g,X,Y,L,h,s===0?3:1,1,5,{p:1});spk(g,X-34,Y,'');if(s>=1){g.txt(X+L+26,Y,'節',{k:s===1?g.k(1,1):1,z:18});g.txt(X,Y-h-16,'腹',{c:C.O,k:s===1?g.k(1,2):1,z:18});}if(s===2)g.dim(X,Y+h+40,X+L,Y+h+40,'L ＝ {λ/4}',g.k(2,2),{ly:26,c:C.B});if(s===0)g.pop(240,45,'共鳴！',g.k(0,2),{c:C.R});return;}
 if(s===3){[[50,1,'基本'],[145,3,'3倍振動'],[240,5,'5倍振動']].forEach(function(q,i){g.alpha(i===2?g.k(3,1):1,function(){pipe(g,X,q[0],L,26,1);air(g,X,q[0],L,26,q[1],1,2.4*q[1]);g.txt(X+L+50,q[0]-10,'{'+q[1]+'/4}λ',{c:C.B});g.txt(X+L+50,q[0]+18,q[2],{z:13});});});return;}
 var Y=130;pipe(g,X,Y,L,40,1);air(g,X,Y,L,40,2,1,5);g.txt(X+L+30,Y,'腹？',{c:C.R,z:18});g.alpha(g.k(4,1),function(){g.line(X+40,60,X+L-40,200,{c:C.R,w:7});g.line(X+L-40,60,X+40,200,{c:C.R,w:7});});g.pop(240,250,'偶数倍は できない',g.k(4,2),{c:C.R});}});
A('A11',{t:'開管　両方のはしが腹になる',sc:[
 '両方のはしが、開いた管です。|どちらも、空気がよく動くので、|両はしが、腹になります。',
 ['いちばん簡単な形は、|腹から腹まで。|真ん中に、節が1つ。長さは、半波長です。','$L=\\dfrac{\\lambda}{2}$'],
 ['次は、2倍、3倍。|今度は、すべての整数倍ができます。','$L=m\\times\\dfrac{\\lambda}{2}$'],
 '同じ長さの、閉管とくらべてみましょう。|開管のほうが、|波長は半分。振動数は2倍です。',
 'リコーダーの穴を、おさえたり、はなしたりすると、|管の長さが変わって、|音の高さが、変わるのです。'],
draw:function(g){var C=g.C,s=g.s,X=80,L=290;if(s<=1){var Y=130,h=40;pipe(g,X,Y,L,h,0);air(g,X,Y,L,h,2,0,5,{p:1});g.txt(X,Y-h-16,'腹',{c:C.O,z:18,k:s===0?g.k(0,2):1});g.txt(X+L,Y-h-16,'腹',{c:C.O,z:18,k:s===0?g.k(0,2):1});if(s===1){g.txt(X+L/2,Y-h-16,'節',{z:18,k:g.k(1,2)});g.dim(X,Y+h+40,X+L,Y+h+40,'L ＝ {λ/2}',g.k(1,2),{ly:26,c:C.B});}return;}
 if(s===2){[[50,2,'基本'],[145,4,'2倍振動'],[240,6,'3倍振動']].forEach(function(q,i){pipe(g,X,q[0],L,26,0);air(g,X,q[0],L,26,q[1],0,1.6*q[1]);g.txt(X+L+54,q[0],q[2],{z:14,c:C.B});});return;}
 if(s===3){pipe(g,X,80,L,32,1);air(g,X,80,L,32,1,1,2.6);g.txt(X+L+54,80,'閉管 f',{z:14});pipe(g,X,200,L,32,0);air(g,X,200,L,32,2,0,5.2);g.txt(X+L+54,200,'開管 2f',{z:14,c:C.R,k:g.k(3,1)});return;}
 var n=Math.floor(g.t/1.1)%4,l=170+n*36;g.rect(60,110,340,44,{f:'#f3e3c0'});g.rect(60,118,30,28,{f:'#d9b98a'});for(var i=0;i<5;i++)g.circ(210+i*36,132,9,{f:i<n+0?'#444':'#fff'});g.fn(function(x){return 210-22*Math.cos(Math.PI*(x-60)/l)*Math.cos(9*170/l*g.t);},60,60+l,{c:C.R,w:3});g.dim(60,250,60+l,250,'管の長さ',1,{ly:14,c:C.B});g.pop(240,60,['高い ♪','','','低い ♪'][n]||'♪',1,{c:C.R});}});
A('A12',{t:'共鳴の実験　開口端補正のひみつ',sc:[
 '管の中のピストンを、動かしていくと、|大きな音がする場所が、あります。1回目の共鳴です。',
 'さらに引くと、2回目の共鳴。|増えた分は、|ちょうど、半波長です。',
 ['だから、2つの長さの差から、|波長が、正確にわかります。','$\\lambda=2(l_2-l_1)$'],
 ['実は、腹は、管の口より、|ほんの少し、外側にできます。|このずれを、開口端補正といいます。','$\\Delta l=\\dfrac{\\lambda}{4}-l_1$'],
 '1回目の長さだけで、4倍すると、|このずれの分だけ、まちがえてしまいます。|差をとると、ずれが消えるのが、すごいところです。'],
draw:function(g){var C=g.C,s=g.s,X=100,Y=120,h=30,lam=200,dl=14,l1=lam/4-dl,l2=l1+lam/2,l=s===0?g.lerp(8,l1,g.k(0,0,4)):s===1?g.lerp(l1,l2,g.k(1,0,2.2)):l2,E=Math.max(0,1-Math.min(Math.abs(l-l1),Math.abs(l-l2))/12);g.line(X,Y-h,X+320,Y-h,{w:3});g.line(X,Y+h,X+320,Y+h,{w:3});spk(g,X-40,Y,'');g.rect(X+l,Y-h+2,16,2*h-4,{f:'#8a95a5'});g.line(X+l+16,Y,X+340,Y,{w:5,c:'#8a95a5'});
 var L=l+dl,k=P2/lam;if(E>.05){g.alpha(E,function(){[1,-1].forEach(function(z){g.fn(function(x){return Y-z*(h-6)*Math.sin(k*(X+l-x));},X-dl,X+l,{c:C.L,w:1.5,dash:1});});g.fn(function(x){return Y-(h-6)*Math.sin(k*(X+l-x))*Math.cos(6*g.t);},X-dl,X+l,{c:C.R,w:3.2});g.txt(X-40,Y-48,'♪',{c:C.R,z:20+8*E});});}
 if(s>=1){g.dim(X,Y+48,X+l1,Y+48,'l₁',1,{ly:14});g.line(X+l1,Y-h,X+l1,Y+58,{dash:1,c:C.S});}if(s===1&&g.k(1,1)>0||s>=2){g.dim(X,Y+86,X+l2,Y+86,'l₂',s===1?g.k(1,1):1,{ly:14});g.dim(X+l1,Y+48,X+l2,Y+48,'{λ/2}',s===1?g.k(1,2):1,{ly:18,c:C.R});}if(s>=3){g.line(X-dl,Y-h-26,X-dl,Y+h+6,{dash:1,c:C.O});g.arr(X-dl+40,Y-h-20,-24,0,C.O,g.k(3,1),'');g.txt(X+88,Y-h-20,'Δl（はみ出し）',{c:C.O,z:14,k:s===3?g.k(3,2):1});}if(s===4)g.pop(330,40,'差をとれば Δl は消える',g.k(4,2),{c:C.R});if(s===0&&g.k(0,1)>0)g.pop(330,40,'1回目の共鳴！',E>.8?1:0,{c:C.R});if(s===1)g.pop(330,40,'2回目の共鳴！',E>.8&&g.k(1,1)>0?1:0,{c:C.R});}});
function ped(g,x,y,d){g.man(x,y,48,{});if(d)g.arr(x-(d>0?6:-6),y-62,d*36,0,g.C.O,1,'u');}
A('A14',{t:'ドップラー効果　聞く人が動くとき',sc:[
 '今度は、音源は、止まったまま。|聞く人のほうが、動きます。',
 '波の間かく、つまり波長は、|どこでも、同じ。変わりません。',
 ['音源に近づいていくと、|自分から、波をむかえに行くので、|1秒間に出会う波の数が、ふえます。だから、高く聞こえます。','$f\'=\\dfrac{V+u}{V}f$'],
 ['遠ざかると、|波から、にげていくので、|出会う数がへって、低く聞こえます。','$f\'=\\dfrac{V-u}{V}f$'],
 ['両方が動くときは、|分子に、聞く人。|分母に、音源の速さを入れます。','$f\'=\\dfrac{V-u}{V-v}f$'],
 '公式の符号に、まよったら、|「近づくと高い、遠ざかると低い」。|これに、合うように、決めましょう。'],
draw:function(g){var C=g.C,s=g.s,V=56,P=.62,Y=150,sx=90;if(s>=4){g.line(0,Y+30,480,Y+30,{c:C.L,w:2});g.circ(110,Y,16,{f:C.O});g.txt(110,Y,'♪',{z:16});g.txt(110,Y+50,'音源',{z:14});g.man(350,Y+28,56,{});g.txt(350,Y+50,'聞く人',{z:14});g.arr(110,Y-34,70,0,C.O,1,'v');g.arr(350,Y-48,60,0,C.B,1,'u');g.arr(200,270,80,0,C.S,1,'音の向きを ＋',{});if(s===4){g.pop(350,50,'分子に u',g.k(4,1),{c:C.B});g.pop(120,50,'分母に v',g.k(4,2),{c:C.O});}else g.pop(240,40,'近づく → 高い　遠ざかる → 低い',g.k(5,1),{c:C.R});return;}
 g.line(0,Y+30,480,Y+30,{c:C.L,w:2});rings(g,sx,Y,V,P,g.T+20);g.circ(sx,Y,14,{f:C.O});g.txt(sx,Y,'♪',{z:15});var cyc=5,t=g.t%cyc,u=s===2?-34:s===3?34:0,x=s===2?440+u*t:s===3?250+u*t:s===0?380+40*Math.sin(g.t):380;var n=Math.floor(((g.T)*V-(0))/1)*0;/* 出会った波の数 */var rel=s===2?V-u:s===3?V-u:V,cnt=Math.floor(t*rel/(V*P));if(s===0)g.man(x,Y+28,56,{});else ped(g,x,Y+28,s===1?0:u>0?1:-1);if(s>=1)g.circ(x,Y-20,4,{f:C.R,c:0});if(s===1){var r=((g.T+20)%P)*V,k=3;g.dim(sx+r+k*V*P,Y-46,sx+r+(k+1)*V*P,Y-46,'λ',1,{ly:-13,c:C.R});g.dim(sx+r+(k+2)*V*P,Y-46,sx+r+(k+3)*V*P,Y-46,'λ',1,{ly:-13,c:C.R});g.pop(240,265,'波長は どこでも同じ',g.k(1,1),{c:C.B});}
 if(s===2||s===3){g.txt(240,40,t.toFixed(1)+' 秒間に出会った波：'+cnt+' 個',{z:17,c:C.R});g.pop(240,265,s===2?'出会う数がふえる → 高い ♪':'出会う数がへる → 低い ♪',g.k(s,s===2?2:2),{c:s===2?C.R:C.B});}}});
A('A15',{t:'動く板で反射する音　2回、変わる',sc:[
 '音源に向かって、板が近づいてきます。|板で、はね返った音は、どう聞こえるでしょう？',
 ['まず、板を、「聞く人」と考えます。|近づいているので、|板が受けとる音は、高くなります。','$f_1=\\dfrac{V+v}{V}f$'],
 ['次に、板を、「音源」と考えます。|受けとった音を、近づきながら出すので、|さらに、高くなります。','$f_2=\\dfrac{V}{V-v}f_1$'],
 '1回目は、聞く人として。|2回目は、音源として。|2段階で、考えるのがコツです。',
 ['直接の音と、反射した音は、|高さが、少しちがいますね。|だから、うなりが聞こえるのです。','$|f_2-f|$']],
draw:function(g){var C=g.C,s=g.s,V=58,v=14,P=.6,Y=140,sx=60,t=g.t%7+3,bx=s>=3?330:430-v*(g.t%7);g.circ(sx,Y,14,{f:C.O});g.txt(sx,Y,'♪',{z:15});g.rect(bx,Y-80,12,160,{f:'#a9b6c6'});if(s<3)g.arr(bx-4,Y-94,-44,0,C.O,1,'v',{a:'r'});
 if(s<=2){/* 行きの波（板まで） */var T0=g.t%7;for(var i=-14;i<20;i++){var te=i*P,x=sx+V*(T0-te);if(x>sx&&x<bx)g.line(x,Y-46,x,Y-6,{c:C.B,w:3});/* 反射波：板に当たった時刻 th: sx+V(th-te)=430-v th */var th=(430-sx+V*te)/(V+v),xh=430-v*th,xr=xh-V*(T0-th);if(s!==1&&T0>th&&xr>sx-50&&th>-6)g.line(xr,Y+6,xr,Y+46,{c:C.R,w:3});}g.txt(sx+90,Y-62,'行き',{c:C.B,z:14});if(s!==1)g.txt(sx+90,Y+62,'帰り（間かくが せまい）',{c:C.R,z:14});if(s===1)g.pop(240,265,'① 板＝近づく「聞く人」',g.k(1,0),{c:C.B});if(s===2)g.pop(240,265,'② 板＝近づく「音源」',g.k(2,0),{c:C.R});return;}
 if(s===3){g.pop(220,80,'① 聞く人として：f → f₁',g.k(3,0),{c:C.B});g.txt(220,115,'↓',{z:20});g.pop(220,150,'② 音源として：f₁ → f₂',g.k(3,1),{c:C.R});return;}
 g.man(150,Y+28,56,{});g.arr(80,Y-50,50,0,C.B,1,'f',{ly:-12,lx:-24});g.arr(310,Y-50,-130,0,C.R,1,'f₂',{ly:-12,a:'r',lx:60});var am=Math.abs(Math.cos(g.t*3));g.circ(150,Y-60,14+14*am,{c:C.O,w:3});g.fn(function(x){return 245-26*Math.cos((x-60)/38-g.t*2)*Math.sin((x-60)*.7-g.t*9);},60,420,{c:C.R,w:1.8,n:400});g.txt(440,245,'うなり',{c:C.R,z:13,k:g.k(4,2)});}});
A('A16',{t:'ななめのドップラー効果　通りすぎる電車',sc:[
 '電車が、音を鳴らしながら、|目の前を、通りすぎていきます。',
 '音の高さを変えるのは、|こちらに向かう速さだけ。|速度を、2つに分けて考えます。',
 ['使うのは、|音源と自分を結ぶ向きの、成分です。','$v\\cos\\theta$'],
 ['これを、いつもの式の、|vのところに入れましょう。','$f\'=\\dfrac{V}{V-v\\cos\\theta}f$'],
 '真横に来たときに出した音は、|こちらに向かう速さが0。|もとの高さで、聞こえます。だから、だんだん低くなっていくのです。'],
draw:function(g){var C=g.C,s=g.s,Y=80,O=[240,250],x=s===0||s===4?(g.t*70)%440+20:s===1||s===2||s===3?90:90,dx=O[0]-x,dy=O[1]-Y,D=Math.hypot(dx,dy),cs=dx/D,sn=dy/D,vv=90;g.line(0,Y+18,480,Y+18,{c:C.S,w:3});g.rect(x-34,Y-18,68,30,{f:'#ffe6b0'});g.rect(x-26,Y-12,14,12,{f:'#cfe8fb',w:1});g.rect(x-6,Y-12,14,12,{f:'#cfe8fb',w:1});g.circ(x-20,Y+14,5,{f:'#667'});g.circ(x+20,Y+14,5,{f:'#667'});g.man(O[0],O[1]+28,56,{});if(s===0||s===4){for(var i=0;i<9;i++){var te=i*.5+(g.t%.5),xe=x-70*te,r=100*te;if(xe>-200&&xe>-60)g.circ(xe,Y,r,{c:'rgba(31,111,178,'+Math.max(.08,.6-r/500)+')',w:1.7});}}
 g.line(x,Y,O[0],O[1]-10,{dash:1,c:C.S});if(s!==0){g.arr(x,Y,s===4?70:vv,0,C.B,1,'v');var q=(s===4?70:vv)*cs;if(Math.abs(q)>3)g.arr(x,Y,q*cs,q*sn,C.R,s===1?g.k(1,1):1,s===4?'':'v cosθ',{w:5,a:'r',ly:16,lx:-6});if(s<4){g.arr(x,Y,vv-q*cs,-q*sn,C.S,s===1?g.k(1,2):.6,'',{dash:1});g.ang(x,Y,34,-Math.atan2(dy,dx)*180/g.PI,0,'θ');}}
 g.rect(420,110,22,150,{f:'#fff'});var f=.5+cs*.42*(s===0||s===4?1:1);g.rect(420,260-150*f,22,150*f,{f:f>.52?C.R:f<.48?C.B:C.G,c:0});g.txt(431,276,'音の高さ',{z:13});if(s===4&&Math.abs(cs)<.18)g.pop(110,200,'真横：もとの高さ',1,{c:C.G});if(s===3)g.pop(110,230,'v → v cosθ',g.k(3,1),{c:C.R,z:18});}});
})();
