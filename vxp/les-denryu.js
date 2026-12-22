/* 電流と磁界 B1–B16 */
(function(){var A=VXP.add,P2=2*Math.PI;
function R(n){var x=Math.sin(n*127.1+11.7)*43758.5;return x-Math.floor(x);}
function ell(g,x,y,rx,ry,o){o=o||{};var c=g.c;c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,o.a||0,o.b===undefined?7:o.b);if(o.f){c.fillStyle=o.f;c.fill();}if(o.c!==0){c.lineWidth=o.w||2.4;c.strokeStyle=o.c||g.C.G;if(o.dash)c.setLineDash([6,5]);c.stroke();}c.restore();}
function mag(g,x,y,w,h){g.rect(x,y,w/2,h,{f:'#ef8a8f'});g.rect(x+w/2,y,w/2,h,{f:'#8fb4e6'});g.txt(x+w/4,y+h/2,'N',{z:18});g.txt(x+w*.75,y+h/2,'S',{z:18});}
/* 磁力線つき矢じり */
function head(g,x,y,a,c,z){z=z||1;g.at(x,y,a,function(){g.poly([[8*z,0],[-5*z,-6*z],[-5*z,6*z]],{f:c||g.C.G,c:0});});}
/* 棒磁石の磁力線 */
function mlines(g,cx,cy,a,k){if(k<=0)return;[1,2,3,4].forEach(function(n){[-1,1].forEach(function(s){var h=16+n*24,L=a+n*13,p=[];for(var i=0;i<=30*k;i++){var t=Math.PI*i/30;p.push([cx-L*Math.cos(t)*1,cy+s*h*Math.sin(t)]);}g.poly(p,{close:false,c:g.C.G,w:2});if(k>.6){head(g,cx,cy+s*h,0,g.C.G,.8);}});});}
A('B1',{t:'磁場　N極が受ける力の向き',sc:[
 '磁石のまわりには、|目に見えない、磁場が、できています。|鉄の粉をまくと、もようが、見えますね。',
 '磁場の向きは、|方位磁針の、N極がさす向き。|磁力線は、N極から出て、S極に入ります。',
 ['強さは、|1ウェーバーのN極が、|受ける力で、表します。','$F=mH$'],
 'これは、電界の話と、そっくりです。|電荷が、磁気量に、|電界が、磁場に、変わっただけですよ。'],
draw:function(g){var C=g.C,s=g.s,cx=240,cy=150;if(s===3){[['電気','電荷 q','電界 E','F ＝ qE',C.B],['磁気','磁気量 m','磁場 H','F ＝ mH',C.G]].forEach(function(q,i){var x=135+i*210;g.rect(x-85,50,170,200,{f:i?'#eaf6ec':'#eaf2fb',w:2.4});for(var j=0;j<4;j++)g.txt(x,80+j*48,q[j],{z:j===0?20:18,c:j?C.K:q[4],k:j===0?1:g.k(3,j>1?2:1)});});g.txt(240,150,'＝',{z:28});return;}
 mlines(g,cx,cy,55,s===0?g.k(0,1,2):1);mag(g,cx-60,cy-19,120,38);if(s===0&&g.k(0,2)>0)for(var i=0;i<90;i++){var n=1+i%4,sg=i%2?1:-1,h=16+n*24,L=55+n*13,t=Math.PI*R(i),x=cx-L*Math.cos(t)+8*(R(i+99)-.5),y=cy+sg*h*Math.sin(t)+8*(R(i+55)-.5),a=Math.atan2(sg*h*Math.cos(t),L*Math.sin(t));g.at(x,y,a,function(){g.line(-5,0,5,0,{w:2,c:'#667',k:g.k(0,2)});});}
 if(s===1){var u=(g.t*.22)%1,t2=Math.PI*u,x2=cx-107*Math.cos(t2),y2=cy-112*Math.sin(t2),a2=Math.atan2(-112*Math.cos(t2),107*Math.sin(t2));g.circ(x2,y2,17,{f:'#fff'});g.at(x2,y2,a2,function(){g.poly([[13,0],[0,-5],[0,5]],{f:C.R,c:0});g.poly([[-13,0],[0,-5],[0,5]],{f:'#4a7fc0',c:0});});g.pop(400,275,'N から S へ',g.k(1,2),{c:C.G});}if(s===2){g.circ(cx,cy-112+0,13,{f:'#ef8a8f'});g.txt(cx,cy-112,'N',{z:14});g.arr(cx+14,cy-112,64,0,C.P,g.k(2,2),'F',{ly:-14});g.pop(385,275,'＋1Wb が 受ける力',g.k(2,1),{c:C.P});}}});
A('B2',{t:'まっすぐな電流がつくる磁場　右ねじ',sc:[
 'まっすぐな導線に、電流を流します。|まわりに、丸い磁場が、できました。',
 '向きは、右ねじの法則。|電流の向きに、ねじを進めるとき、|ねじを、まわす向きです。',
 '右手でも、わかります。|親指を、電流の向きに。|にぎった指の向きが、磁場です。',
 ['強さは、電流に比例して、|距離に、反比例します。','$H=\\dfrac{I}{2\\pi r}$'],
 '上から見ると、こうです。|手前に来る電流なら、反時計回り。|おくへ行く電流なら、時計回りですね。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=160;if(s===4){[[130,1],[350,0]].forEach(function(q){[36,62,88].forEach(function(r){g.circ(q[0],140,r,{c:C.G,w:2.4});for(var i=0;i<3;i++){var a=(q[1]?-1:1)*(g.t*.7*50/r)+i*P2/3;head(g,q[0]+r*Math.cos(a),140+r*Math.sin(a),a+(q[1]?-1:1)*Math.PI/2);}});g.dotx(q[0],140,q[1],13,C.O);g.txt(q[0],255,q[1]?'手前へ：反時計回り':'おくへ：時計回り',{z:15,c:q[1]?C.R:C.B});});return;}
 var k=s===0?g.k(0,1,1.4):1,rs=s===3?[50+45*(.5-.5*Math.cos(g.t))]:[40,72,104];g.line(X,Y,X,280,{w:7,c:'#b97'});rs.forEach(function(r){g.alpha(k,function(){ell(g,X,Y,r,r*.36,{c:C.G,w:s===3?1.4+3*50/r:2.6});for(var i=0;i<3;i++){var a=-(g.t*1.0*50/r)+i*P2/3;head(g,X+r*Math.cos(a),Y+r*.36*Math.sin(a),Math.atan2(-.36*Math.cos(a),Math.sin(a)));}});});g.line(X,20,X,Y+(k>0?-0:0),{w:7,c:'#b97'});for(var i=0;i<6;i++){var y=280-((g.T*50+i*43)%258);g.at(X,y,-Math.PI/2,function(){g.poly([[6,0],[-4,-5],[-4,5]],{f:C.O,c:0});});}g.arr(X+22,100,0,-56,C.O,1,'I');
 if(s===1){var a=g.t*2;g.at(390,170,0,function(){var yy=-((g.t*14)%40);g.poly([[-20,-34+yy],[20,-34+yy],[10,-44+yy],[-10,-44+yy]].map(function(p){return[p[0],-p[1]];}),{f:'#cdd3dc'});g.rect(-7,-44+yy,14,78,{f:'#dfe3ea'});for(var j=0;j<6;j++)g.line(-9,-38+yy+j*12+5*0,9,-44+yy+j*12,{w:2});g.poly([[-7,-44+yy],[7,-44+yy],[0,-58+yy]],{f:'#dfe3ea'});});g.txt(390,275,'右ねじ',{});ell(g,390,232,36,11,{c:C.G,w:3,a:.3,b:5.6});head(g,390+36*Math.cos(.3),232+11*Math.sin(.3),-Math.PI/2);g.arr(440,170,0,-60,C.O,g.k(1,1),'進む',{lx:-2,ly:-10});}
 if(s===2){g.arr(390,170,0,-80,C.O,g.k(2,1),'親指 ＝ I',{lx:-40,ly:-14});ell(g,390,200,50,17,{c:C.G,w:4,a:.4,b:5.9});head(g,390+50*Math.cos(.4),200+17*Math.sin(.4),-Math.PI/2+.3,C.G,1.4);g.txt(390,250,'4本の指 ＝ 磁場',{z:15,c:C.G,k:g.k(2,2)});}if(s===3){g.line(X,Y,X+rs[0],Y,{c:C.R,w:3});g.txt(X+rs[0]/2,Y-14,'r',{c:C.R});var H=50/rs[0];g.rect(385,60,40,170,{f:'#fff'});g.rect(385,230-165*H,40,165*H,{f:C.G,c:0});g.txt(405,250,'H',{c:C.G});g.pop(350,28,'遠いほど 弱い',g.k(3,1),{c:C.G});}}});
A('B3',{t:'円形電流とコイルの磁場',sc:[
 '導線を、丸くして、電流を流すと、|どの部分も、輪の中に、|同じ向きの磁場を、つくります。',
 ['だから、中心では、強くなって、|2パイではなく、|2rで、割る式になります。','$H=\\dfrac{I}{2r}$'],
 '向きは、右手で、わかります。|4本の指を、電流にそって、まわすと、|親指が、磁場の向きです。',
 ['ぐるぐる巻いたものが、ソレノイド。|中の磁場は、どこでも同じ。|強さは、1メートルあたりの巻き数で、決まります。','$H=nI$'],
 'これが、電磁石ですね。|たくさん巻いて、|電流を強くすれば、強い磁石になります。'],
draw:function(g){var C=g.C,s=g.s;if(s<=2){var X=190,Y=155,r=85;g.circ(X,Y,r,{c:'#b97',w:7});for(var i=0;i<8;i++){var a=-g.T*.7+i*P2/8;head(g,X+r*Math.cos(a),Y+r*Math.sin(a),a-Math.PI/2,C.O,.9);}for(i=0;i<8;i++){a=i*P2/8;var on=s===0?g.k(0,1,2)*8>i:1;if(on)g.dotx(X+52*Math.cos(a),Y+52*Math.sin(a),1,9,C.G);}g.dotx(X,Y,1,s===0?12:18,C.G);g.txt(X+r+24,Y,'I',{c:C.O,z:20});if(s===0)g.pop(385,60,'輪の中は 全部 同じ向き',g.k(0,2),{c:C.G,z:14});if(s===1){g.line(X,Y,X+r*.707,Y+r*.707,{c:C.R,w:3});g.txt(X+44,Y+26,'r',{c:C.R});g.pop(385,60,'直線：2πr　輪：2r',g.k(1,2),{c:C.R,z:14});}if(s===2){ell(g,385,190,52,20,{c:C.O,w:4,a:.4,b:5.9});head(g,385+52*Math.cos(.4),190+20*Math.sin(.4),-Math.PI/2+.3,C.O,1.4);g.arr(385,185,0,-90,C.G,g.k(2,2),'親指 ＝ 磁場',{lx:-44,ly:-14});g.txt(385,235,'4本の指 ＝ 電流',{z:15,c:C.O,k:g.k(2,1)});}return;}
 var n=10,x0=90,w=30,Yc=140,h=55,I=s===4?.4+.6*(.5-.5*Math.cos(g.t)):1;[-30,-10,10,30].forEach(function(y,i){g.line(50,Yc+y,430,Yc+y,{c:C.G,w:1.5+2*I,k:s===3?g.k(3,1):1});if(s===4||g.k(3,1)>.8)for(var j=0;j<4;j++)head(g,50+((g.T*50+j*95)%380),Yc+y,0);});for(i=0;i<n;i++){var x=x0+i*w;g.poly([[x,Yc+h],[x+4,Yc+h*.4],[x+10,Yc-h*.4],[x+14,Yc-h]],{close:false,c:C.O,w:5});g.dotx(x,Yc+h,0,8,C.O);g.dotx(x+14,Yc-h,1,8,C.O);}if(s===3){g.dim(x0,Yc+h+32,x0+100,Yc+h+32,'1m に n 回',g.k(3,2),{ly:15});g.pop(330,265,'中は どこでも 同じ強さ',g.k(3,1),{c:C.G});}if(s===4){g.at(445+20*(1-I),Yc,0,function(){g.line(-10,-14,10,14,{w:5,c:'#889'});g.line(-10,16,14,-6,{w:5,c:'#889'});});g.txt(60,Yc,'S',{c:C.B,z:24});g.txt(425,Yc-54,'N',{c:C.R,z:24});g.pop(240,265,'電流 '+(I>.7?'強 → 強い磁石':'弱'),g.k(4,0),{c:C.O});}}});
A('B4',{t:'2本の電流がつくる磁場の足し算',sc:[
 '導線が2本。|1本ずつ、磁場を、考えてから、|合わせます。',
 'まず、左の電流だけ。|右ねじで、|向きを、かきましょう。',
 '次に、右の電流だけ。|こちらは、|反対の向きに、なりました。',
 'どちらも、同じ向きの電流なら、|間では、反対向き。|だから、引き算です。ちょうど真ん中では、0になりますね。',
 '反対向きの電流なら、|間では、同じ向き。|今度は、たし算で、強くなります。'],
draw:function(g){var C=g.C,s=g.s,a=130,b=350,Y=165,op=s===4,P=s===3?g.lerp(200,240,g.k(3,2,1)):200;if(s===4)P=240;function rg(x,out,c,al){g.alpha(al,function(){[P-a,60].forEach(function(r0,j){var r=x===a?(j?45:P-a):(j?45:b-P);g.circ(x,Y,r,{c:c,w:2,dash:j===0?1:0});for(var i=0;i<2;i++){var t=(out?-1:1)*g.T*.6*60/r+i*Math.PI;head(g,x+r*Math.cos(t),Y+r*Math.sin(t),t+(out?-1:1)*Math.PI/2,c,.9);}});});}rg(a,1,C.R,s===2?.15:1);if(s!==1)rg(b,op?0:1,C.B,s===0?1:1);else rg(b,1,C.B,.12);g.dotx(a,Y,1,13,C.O);g.dotx(b,Y,op?0:1,13,C.O);g.circ(P,Y,5,{f:C.K});g.txt(P,Y+20,'P',{});var h1=70*80/(P-a),h2=70*80/(b-P);if(s>=1&&s!==2)g.arr(P-5,Y,0,-h1,C.R,s===1?g.k(1,2):1,'H₁',{lx:-32});if(s>=2)g.arr(P+5,Y,0,op?-h2:h2,C.B,s===2?g.k(2,2):1,'H₂',{lx:4});if(s===3)g.pop(240,28,'真ん中で 0',g.k(3,2),{c:C.G});if(s===4)g.pop(240,28,'同じ向き → たし算',g.k(4,2),{c:C.R});}});
A('B5',{t:'磁束密度と磁束',sc:[
 ['磁場の強さに、|まわりの物質の、性質を、かけたもの。|それが、磁束密度Bです。','$B=\\mu H$'],
 '鉄の芯を入れると、|磁力線が、ぎゅっと集まって、|とても強くなります。',
 ['Bは、1平方メートルを通る、|線の本数だと、思いましょう。|面積をかけると、磁束。全部の本数です。','$\\Phi=BS$'],
 ['面が、かたむいていたら、|通る本数は、減ります。|垂直な分だけを、使います。','$\\Phi=BS\\cos\\theta$']],
draw:function(g){var C=g.C,s=g.s,Y=150,i;if(s<=1){var k=s===1?g.k(1,0,1.4):0,m=s===1?g.k(1,1,1.4):0;g.rect(120,Y-24,240,48,{f:k>0?'rgba(150,160,175,'+.8*k+')':'#fff',c:k>0?C.K:C.L});for(i=0;i<9;i++){var y0=Y-88+i*22,ty=Y-18+i*4.5,p=[];for(var x=20;x<=460;x+=10){var u=g.clamp((x-60)/70,0,1)*g.clamp((420-x)/70,0,1);u=g.ease?g.ease(u):u;p.push([x,y0+(ty-y0)*u*m]);}g.poly(p,{close:false,c:C.G,w:2.4});head(g,440,y0,0,C.G,.8);}for(i=0;i<8;i++){g.line(130+i*30,Y-26,142+i*30,Y+26,{c:C.O,w:4});}g.txt(240,265,s===1?'鉄の芯：μ が大きい':'空気：μ₀',{c:s===1?C.R:C.B});return;}
 var th=s===3?70*(.5-.5*Math.cos(g.t*.9)):0,c=Math.cos(g.rad(th));for(i=0;i<9;i++){var y=54+i*24,in_=Math.abs(y-Y)<78*c;g.line(40,y,440,y,{c:in_?C.G:'#b9dcc0',w:in_?3:2});head(g,420,y,0,in_?C.G:'#b9dcc0',.9);}g.at(240,Y,g.rad(th),function(){g.poly([[-16,-90],[16,-66],[16,90],[-16,66]],{f:'rgba(255,190,80,.6)',w:2.4});});var n=0;for(i=0;i<9;i++)if(Math.abs(54+i*24-Y)<78*c)n++;g.txt(240,24,'面 S',{c:C.O});g.pop(380,272,'通る本数：'+n+' 本',g.k(s,s===2?2:1),{c:C.G});if(s===3)g.txt(110,272,'かたむき θ ＝ '+Math.round(th)+'°',{});}});
/* 斜めから見た図：B上向き、導線、力 */
A('B6',{t:'フレミング左手の法則　電・磁・力',sc:[
 '磁石の間に、導線を置いて、|電流を流すと、|導線が、動きました。力を、受けたのです。',
 '向きは、左手で、わかります。|中指が、電流。|人差し指が、磁場。',
 '親指が、力の向き。|中指から順に、|電、磁、力、と覚えましょう。',
 ['大きさは、|電流、かける、磁束密度、かける、長さ。','$F=IB\\ell$'],
 '電流を、反対にすると、|力も、反対に。|磁石を、ひっくり返しても、やはり反対になります。'],
draw:function(g){var C=g.C,s=g.s;if(s===1||s===2){var O=[180,190];g.circ(O[0]-10,O[1]+26,46,{f:'#ffe0c2',w:2.6});function fin(dx,dy,w){g.line(O[0],O[1],O[0]+dx,O[1]+dy,{w:w+5});g.line(O[0],O[1],O[0]+dx,O[1]+dy,{w:w,c:'#ffe0c2'});}fin(0,-88,22);fin(92,-34,20);fin(66,56,20);var k1=s===1?g.k(1,1):1,k2=s===1?g.k(1,2):1,k3=s===2?g.k(2,0):0;g.arr(O[0]+66,O[1]+56,46,39,C.O,k1,'',{w:6});g.txt(350,276,'電（中指）',{c:C.O,z:18,k:k1});g.arr(O[0]+92,O[1]-34,86,-32,C.G,k2,'',{w:7});g.txt(406,112,'磁（人差し指）',{c:C.G,z:18,k:k2});g.arr(O[0],O[1]-88,0,-76,C.P,k3,'',{w:7});g.txt(250,40,'力（親指）',{c:C.P,z:18,k:k3});g.txt(70,60,'左手',{z:22});if(s===2)g.pop(400,190,'電 → 磁 → 力',g.k(2,1),{c:C.R,z:18});return;}
 /* 横から：上N下S、導線は紙面に垂直 */
 var rev=s===4?(g.k(4,1)>0?1:0):0,X=240,Y=150,mv=s===0?70*(.5-.5*Math.cos(Math.max(0,g.since(0,1))*1.4)):0;if(s===4)mv=(rev?-1:1)*70*(.5-.5*Math.cos(g.since(4,rev?1:0)*1.4));g.rect(130,20,220,44,{f:'#ef8a8f'});g.txt(240,42,'N',{z:22});g.rect(130,236,220,44,{f:'#8fb4e6'});g.txt(240,258,'S',{z:22});for(var i=0;i<7;i++){g.arr(150+i*30,68,0,160,'#8ccb9a',1,'',{w:2.4});}var on=s===0?g.k(0,1)>0:1;if(on)g.dotx(X+mv,Y,rev?0:1,16,C.O);else g.circ(X,Y,16,{f:'#ddd'});/* 電流手前(＋z)・B下 → F= I×B: z×(-y)= x */
 if(on)g.arr(X+mv+(rev?-18:18)*1,Y,(rev?-70:70),0,C.P,s===3?1:1,'F',{w:7});g.txt(60,150,'磁場 B↓',{c:C.G});g.txt(420,220,rev?'電流：おくへ':'電流：手前へ',{c:C.O,z:15});if(s===3)g.pop(410,60,'I × B × ℓ',g.k(3,1),{c:C.P,z:18});if(s===4)g.pop(410,60,rev?'反対に 動く！':'',rev?1:0,{c:C.R});}});
A('B7',{t:'ななめの磁場　垂直な分だけ',sc:[
 '電流と、磁場が、ななめのとき。|どう考えましょう？',
 '磁場を、2つに分けます。|電流と、平行な分と、|垂直な分です。',
 ['平行な分からは、|力を、受けません。|はたらくのは、垂直な分だけ。','$B\\sin\\theta$'],
 ['だから、力は、こうなります。','$F=IB\\ell\\sin\\theta$'],
 '角度を、変えてみましょう。|90度のとき、最大。|0度なら、力は0ですね。'],
draw:function(g){var C=g.C,s=g.s,X=110,Y=220,th=g.rad(s===4?90*(.5+.5*Math.cos(g.t*.9)):40),B=150,c=Math.cos(th),n=Math.sin(th);g.line(40,Y,400,Y,{w:9,c:'#b97'});for(var i=0;i<6;i++)head(g,50+((g.T*50+i*60)%340),Y,0,C.O,.9);g.txt(420,Y,'I',{c:C.O,z:22});g.arr(X,Y,B*c,-B*n,C.G,1,'B',{w:6});g.ang(X,Y,44,0,th*180/Math.PI,'θ',{});if(s>=1){var k=s===1?g.k(1,1):1,k2=s===1?g.k(1,2):1;g.arr(X,Y,B*c,0,C.S,s>=2?.45*k:k,'',{w:5});g.arr(X,Y,0,-B*n,C.R,k2,s===1?'':'B sinθ',{w:6,lx:-64});g.line(X+B*c,Y-B*n,X+B*c,Y,{dash:1,c:C.S,k:k});g.line(X+B*c,Y-B*n,X,Y-B*n,{dash:1,c:C.S,k:k2});}if(s===2){g.txt(X+B*c/2+20,Y+24,'平行：力なし',{z:14,c:C.S,k:g.k(2,0)});g.pop(370,80,'垂直な分だけ！',g.k(2,2),{c:C.R});}if(s>=3){g.rect(415,50,34,130,{f:'#fff'});g.rect(415,180-125*n,34,125*n,{f:C.P,c:0});g.txt(432,34,'F',{c:C.P});g.dotx(270,Y-40,1,6+10*n,C.P);g.txt(300,Y-62,'力は 手前向き',{z:13,c:C.P});}if(s===4)g.txt(250,40,'θ ＝ '+Math.round(th*180/Math.PI)+'°',{z:20});}});
A('B8',{t:'つるした導線　3つの力のつりあい',sc:[
 '糸で、つるした導線に、|電流を流すと、|かたむいて、止まりました。',
 '横から見て、力を、かきましょう。|重力は、下向き。',
 ['磁場からの力は、|左手の法則で、横向き。','$F=IB\\ell$'],
 'もう1つ、糸が引く力。|この3つが、|つりあっています。',
 ['三角形を、つくると、|タンジェントで、|すぐに、出せますよ。','$\\tan\\theta=\\dfrac{IB\\ell}{mg}$']],
draw:function(g){var C=g.C,s=g.s,X=170,Y0=30,L=150,m=34*(s===0?g.k(0,1,1.6)*(1+.12*Math.sin(g.t*4)*Math.exp(-Math.max(0,g.since(0,1))*.7)):1),t=g.rad(m),x=X+L*Math.sin(t),y=Y0+L*Math.cos(t);for(var i=0;i<6;i++)g.arr(40+i*52,285,0,-262,'#bfe3c7',1,'',{w:2.2});g.txt(22,60,'B',{c:C.G});g.ceil(90,260,Y0);g.line(X,Y0,X,Y0+L,{dash:1,c:C.S});g.line(X,Y0,x,y,{w:2.4});g.ang(X,Y0,50,-90,-90+m,'θ',{k:m>5?1:0});if(s>=1)g.arr(x,y,0,74,C.P,s===1?g.k(1,1):1,'mg');if(s>=2)g.arr(x,y,74*Math.tan(t),0,C.R,s===2?g.k(2,1):1,'IBℓ',{w:6});if(s>=3){var T=74/Math.cos(t);g.arr(x,y,-T*Math.sin(t),-T*Math.cos(t),C.B,s===3?g.k(3,0):1,'S',{lx:-26});}g.dotx(x,y,0,13,C.O);if(s===4){var a=[370,90],k=g.k(4,0);g.arr(a[0],a[1],0,110,C.P,k,'mg',{lx:-38,ly:-50});g.arr(a[0],a[1]+110,110*Math.tan(t),0,C.R,k,'IBℓ',{ly:18,lx:-40});g.line(a[0],a[1],a[0]+110*Math.tan(t),a[1]+110,{c:C.B,w:4,k:k});g.ang(a[0],a[1],34,-90,-90+m,'θ',{k:g.k(4,1)});}if(s===3)g.pop(385,110,'3つの力が つりあう',g.k(3,2),{c:C.G,z:14});}});
A('B9',{t:'平行な電流どうしの力',sc:[
 '2本の、平行な導線。|両方に、電流を流すと、|力が、はたらきます。',
 '左の電流が、つくる磁場の中に、|右の導線がある、と考えましょう。',
 ['その磁場から、|右の導線は、|力を、受けます。','$F=I_2B_1\\ell=\\dfrac{\\mu_0I_1I_2\\ell}{2\\pi r}$'],
 '同じ向きの電流なら、|引きあいます。',
 '反対向きなら、|しりぞけあいます。|電荷とは、反対なので、気をつけましょうね。'],
draw:function(g){var C=g.C,s=g.s,op=s===4,d=s===3?-8*(.5-.5*Math.cos(Math.max(0,g.since(3,1))*1.6)):s===4?26*(.5-.5*Math.cos(Math.max(0,g.since(4,1))*1.6)):0,a=160-d,b=300+d;if(s===1||s===2){a=160;b=300;var Y=150;[70,105,140].forEach(function(r){g.circ(a,Y,r,{c:C.G,w:2,al:1});for(var i=0;i<3;i++){var t=-g.T*.5*70/r+i*P2/3;head(g,a+r*Math.cos(t),Y+r*Math.sin(t),t-Math.PI/2);}});g.dotx(a,Y,1,14,C.O);g.txt(a,Y+30,'I₁',{c:C.O});g.dotx(b,Y,1,14,C.O);g.txt(b,Y+32,'I₂',{c:C.O});g.arr(b,Y-14,0,-60,C.G,s===1?g.k(1,1):1,'B₁',{w:6});if(s===2)g.arr(b-16,Y,-72,0,C.P,g.k(2,2),'F',{w:7,ly:-18,lx:16});g.txt(420,275,'上から見た図',{z:14,c:C.S});return;}
 function wire(x,up){g.line(x,20,x,280,{w:9,c:'#b97'});for(var i=0;i<5;i++){var y=(g.T*50+i*52)%260;g.at(x,up?280-y:20+y,up?-Math.PI/2:Math.PI/2,function(){g.poly([[7,0],[-5,-6],[-5,6]],{f:C.O,c:0});});}}wire(a,1);wire(b,!op);g.txt(a-24,40,'I₁',{c:C.O});g.txt(b+24,op?260:40,'I₂',{c:C.O});var k=s===0?g.k(0,2):s===3?g.k(3,1):g.k(4,1),sg=op?-1:1;g.arr(a+sg*8,150,sg*48,0,C.P,k,'F',{w:7,ly:-18,lx:sg>0?-14:14});g.arr(b-sg*8,150,-sg*48,0,C.P,k,'F',{w:7,ly:-18,lx:sg>0?14:-14});if(s===3)g.pop(415,150,'引きあう',k,{c:C.R});if(s===4)g.pop(415,60,'しりぞけあう',k,{c:C.B});}});
A('B10',{t:'3本の導線　力をベクトルで足す',sc:[
 '導線が、3本に、なりました。|でも、考え方は、同じです。|2本ずつ、順番に。',
 'まず、AとC。|同じ向きなら、引きあうので、|Aのほうへ、矢印です。',
 '次に、BとC。|こちらも、|引きあいます。',
 '最後に、|平行四辺形で、|2つを、合わせましょう。',
 '電流の向きが、1本だけ、反対なら、|その矢印だけ、逆にします。|あとは、同じ手順ですよ。'],
draw:function(g){var C=g.C,s=g.s,A0=[130,230],B0=[310,230],P=[220,80],F=80,n=Math.hypot(90,150),u=[-90/n,150/n],w=[90/n,150/n],op=s===4;if(op)w=[-w[0],-w[1]];g.line(A0[0],A0[1],P[0],P[1],{dash:1,c:C.L});g.line(B0[0],B0[1],P[0],P[1],{dash:1,c:C.L});g.line(A0[0],A0[1],B0[0],B0[1],{dash:1,c:C.L});g.alpha(s===2?.3:1,function(){g.dotx(A0[0],A0[1],1,15,C.O);});g.alpha(s===1?.3:1,function(){g.dotx(B0[0],B0[1],op?0:1,15,C.O);});g.txt(A0[0],A0[1]+30,'A',{});g.txt(B0[0],B0[1]+30,'B',{});g.txt(P[0],P[1]-32,'C',{});if(s>=1)g.arr(P[0],P[1],u[0]*F,u[1]*F,C.B,s===1?g.k(1,2):1,'Aから',{z:14,lx:-66});if(s>=2)g.arr(P[0],P[1],w[0]*F,w[1]*F,C.G,s===2?g.k(2,1):1,'Bから',{z:14,lx:op?-72:10,ly:op?26:0});if(s>=3){var k=s===3?g.k(3,1):g.k(4,2),t=[P[0]+(u[0]+w[0])*F,P[1]+(u[1]+w[1])*F];g.line(P[0]+u[0]*F,P[1]+u[1]*F,t[0],t[1],{dash:1,c:C.S,k:k});g.line(P[0]+w[0]*F,P[1]+w[1]*F,t[0],t[1],{dash:1,c:C.S,k:k});g.arr(P[0],P[1],t[0]-P[0],t[1]-P[1],C.R,s===3?g.k(3,2):k,'合力',{w:7,lx:op?-54:8,ly:op?-14:6});}g.dotx(P[0],P[1],1,15,C.O);if(s===4)g.pop(395,120,'Bだけ 逆向き',g.k(4,1),{c:C.G});}});
A('B11',{t:'電流の横にある、四角いコイル',sc:[
 'まっすぐな電流の、となりに、|四角いコイルが、あります。|4つの辺に、分けて、考えましょう。',
 '近い辺は、|電流の向きが、同じなので、|引きあいます。',
 '遠い辺は、反対向きなので、|しりぞけあいます。|でも、遠いので、弱い力です。',
 '上と下の辺は、|同じ大きさで、反対向き。|打ち消しあって、0になります。',
 ['だから、残るのは、|近い辺と、遠い辺の、差。|コイルは、導線に、引きよせられるのです。','$F=F_{\\text{近}}-F_{\\text{遠}}$']],
draw:function(g){var C=g.C,s=g.s,mv=s===4?-24*(.5-.5*Math.cos(Math.max(0,g.since(4,2))*1.6)):0,x1=170+mv,x2=330+mv,y1=80,y2=220;g.line(80,15,80,285,{w:9,c:'#b97'});for(var i=0;i<5;i++){var y=280-(g.T*50+i*52)%260;g.at(80,y,-Math.PI/2,function(){g.poly([[7,0],[-5,-6],[-5,6]],{f:C.O,c:0});});}g.txt(52,40,'I₁',{c:C.O});g.rect(x1,y1,x2-x1,y2-y1,{c:'#b97',w:7});g.flow([[x1,y2],[x1,y1],[x2,y1],[x2,y2],[x1,y2]],g.T*50,{tri:1,n:9,c:C.O});g.txt((x1+x2)/2,150,'I₂',{c:C.O});for(i=0;i<3;i++){g.dotx(120+0,60+i*90,0,8,'#8ccb9a');}if(s>=1&&s!==3||s===3){var a=s===3?.25:1;g.alpha(a,function(){g.arr(x1-6,150,-62,0,C.P,s===1?g.k(1,2):1,'F近',{w:8,ly:-20,lx:20});});}if(s>=2)g.alpha(s===3?.25:1,function(){g.arr(x2+6,150,32,0,C.B,s===2?g.k(2,1):1,'F遠',{w:6,ly:-20,lx:-4});});if(s===3){g.arr((x1+x2)/2,y1-6,0,-44,C.G,g.k(3,1),'',{w:6});g.arr((x1+x2)/2,y2+6,0,44,C.G,g.k(3,1),'',{w:6});g.pop(410,60,'打ち消しあう',g.k(3,2),{c:C.G});}if(s===4)g.pop(405,60,'引きよせられる',g.k(4,2),{c:C.R});if(s===1)g.pop(405,60,'同じ向き → 引きあう',g.k(1,1),{c:C.P,z:14});if(s===2)g.pop(405,60,'遠い → 弱い',g.k(2,2),{c:C.B});}});
A('B12',{t:'ローレンツ力　動く電荷が受ける力',sc:[
 '導線が受ける力の、正体は、|中を動く、電子が、受ける力です。',
 ['動く電荷は、磁場の中で、|力を、受けます。|これが、ローレンツ力です。','$f=qvB$'],
 '向きは、プラスの電荷なら、|動く向きを、電流と思って、|左手の法則を使います。',
 'マイナスの電荷なら、|動く向きと、反対が、電流。|だから、力も、反対になります。',
 '止まっている電荷は、|力を、受けません。|動いているときだけ、なんですね。'],
draw:function(g){var C=g.C,s=g.s,i;g.bf(30,30,420,230,0,{d:46,k:1});/* B奥向き */if(s===0){g.rect(60,115,360,70,{f:'#f7efe2',w:3});for(i=0;i<9;i++){var x=410-((g.T*45+i*40)%340),y=132+(i*17)%38;g.chg(x,y,-1,8);g.arr(x,y-8,0,-26,C.P,g.k(0,2),'',{w:4});}g.arr(90,90,80,0,C.O,1,'電流 I',{ly:-14,lx:-30});return;}
 var u=(g.t%3)/3,pos=s!==3;if(s===4){g.chg(150,150,1,17);g.txt(150,195,'止まっている：力 0',{z:15,k:g.k(4,1)});var x4=280+110*u;g.chg(x4,170,1,17);g.arr(x4+18,170,44,0,C.B,1,'v');g.arr(x4,152,0,-56,C.P,1,'f',{w:7});return;}/* q=+ v右, Bおく(-z): v×B = x×(-z)= +y（上） */x=110+170*u;var Y=160;g.chg(x,Y,pos?1:-1,18);g.arr(x+20,Y,64,0,C.B,1,'v',{w:6});g.arr(x,Y+(pos?-20:20),0,pos?-72:72,C.P,s===1?g.k(1,1):s===3?g.k(3,2):g.k(2,2),'f',{w:7});if(s===2)g.pop(380,265,'動く向き ＝ 電流の向き',g.k(2,1),{c:C.O,z:14});if(s===3){g.arr(x-20,Y,-64,0,C.O,g.k(3,1),'電流',{w:5,ly:-16,z:14});g.pop(380,40,'力も 反対向き',g.k(3,2),{c:C.R});}if(s===1)g.pop(380,265,'q × v × B',g.k(1,2),{c:C.P,z:18});}});
A('B13',{t:'磁場の中で、くるくる回る',sc:[
 'ローレンツ力は、いつも、|動く向きに、垂直です。|だから、速さは変わらず、向きだけが、変わっていきます。',
 '力が、いつも、中心を向く。|これは、|等速円運動ですね。',
 ['円運動の式に、入れましょう。|向心力が、|ローレンツ力です。','$m\\dfrac{v^2}{r}=qvB$'],
 ['半径は、こうなります。|速いほど、大きな円。|磁場が強いほど、小さな円です。','$r=\\dfrac{mv}{qB}$'],
 ['おもしろいのは、1周の時間。|速くても、おそくても、|同じなのです。','$T=\\dfrac{2\\pi m}{qB}$']],
draw:function(g){var C=g.C,s=g.s,i;g.bf(24,20,432,260,0,{d:44,k:.8});function orb(cx,cy,r,w,c){g.circ(cx,cy,r,{c:C.L,w:2,dash:1});var t=-w*g.t+1.2,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t),p=[];for(var j=0;j<=20;j++){var q=t+Math.min(w*g.t,2.2)*j/20;p.push([cx+r*Math.cos(q),cy+r*Math.sin(q)]);}g.poly(p,{close:false,c:c||C.B,w:3});return[x,y,t];}
 if(s<=2){var o=orb(220,150,95,1.2),x=o[0],y=o[1],t=o[2];g.arr(x,y,70*Math.sin(t),-70*Math.cos(t),C.B,1,'v',{w:6});g.arr(x,y,-62*Math.cos(t),-62*Math.sin(t),C.P,s===0?g.k(0,0):1,'f',{w:7});g.chg(x,y,1,15);if(s>=1)g.circ(220,150,4,{f:C.K});if(s===1)g.pop(400,40,'等速円運動！',g.k(1,2),{c:C.R});if(s===2)g.pop(400,40,'向心力 ＝ ローレンツ力',g.k(2,1),{c:C.P,z:14});return;}
 if(s===3){[[110,42,'おそい'],[240,72,'速い'],[395,32,'B 強い']].forEach(function(q,i){var k=i===0?1:g.k(3,i);g.alpha(k,function(){var o=orb(q[0],140,q[1],i===2?2.4:1.4,[C.B,C.R,C.G][i]);g.chg(o[0],o[1],1,11);g.txt(q[0],250,q[2],{c:[C.B,C.R,C.G][i]});});});return;}
 [[115,40,'おそい'],[310,95,'速い']].forEach(function(q,i){var o=orb(q[0],140,q[1],1.5,[C.B,C.R][i]);g.line(q[0],140,o[0],o[1],{dash:1,c:C.S});g.chg(o[0],o[1],1,12);g.txt(q[0],258,q[2]+'：'+Math.floor(g.t*1.5/P2)+' 周',{c:[C.B,C.R][i]});});g.pop(120,40,'1周の時間は 同じ',g.k(4,2),{c:C.G});}});
A('B14',{t:'電場と磁場　まっすぐ進む速さ',sc:[
 '電場と、磁場の、両方がある所へ、|電荷を、打ちこみます。',
 '電場からの力は、下向き。|磁場からの力は、上向き。|反対に、なるようにしました。',
 ['ちょうど、つりあう速さなら、|まっすぐ、進みます。','$qE=qvB\\;\\to\\;v=\\dfrac EB$'],
 '速すぎると、磁場の力が勝って、上に。|おそいと、電場の力が勝って、下に、曲がります。',
 'つまり、決まった速さの電荷だけを、|選び出せるのです。|これを、速度選別器といいます。'],
draw:function(g){var C=g.C,s=g.s,Y=150,X1=90,X2=330;g.rect(X1,50,X2-X1,12,{f:'#ffd9d0'});g.rect(X1,238,X2-X1,12,{f:'#d3e5f7'});for(var i=0;i<8;i++){g.txt(X1+16+i*30,56,'＋',{z:13,c:C.R});g.txt(X1+16+i*30,244,'－',{z:13,c:C.B});g.line(X1+16+i*30,66,X1+16+i*30,232,{c:'#c9d9ee',w:2});head(g,X1+16+i*30,190,Math.PI/2,'#c9d9ee');}g.bf(X1+10,80,X2-X1-20,150,0,{d:40,k:.8});g.rect(420,20,12,Y-36,{f:'#99a'});g.rect(420,Y+16,12,270-Y,{f:'#99a'});
 function part(v,c,u,F){var x=40+u*440,q=v===1?0:v>1?-1:1,z=x<X1?0:q*(x-X1)*(x-X1)*.0018;var y=Y+z;if(x>420&&q)x=420;var hit=(y<74||y>228);if(hit)y=g.clamp(y,74,228);var p=[];for(var xx=40;xx<=Math.min(x,418+(q?0:60));xx+=6){var zz=xx<X1?0:q*(xx-X1)*(xx-X1)*.0018;p.push([xx,g.clamp(Y+zz,74,228)]);}g.poly(p,{close:false,c:c,w:3});g.chg(x,y,1,13);if(F&&x>X1&&x<X2){g.arr(x,y+14,0,40,C.R,s===1?g.k(1,0):1,'qE',{w:6});g.arr(x,y-14,0,-40*v,C.P,s===1?g.k(1,1):1,'qvB',{w:6});}}
 var u=(g.t%4.4)/4;if(s===0)part(1,C.B,Math.min(.4,u),0);else if(s===1)part(1,C.B,.42,1);else if(s===2)part(1,C.G,Math.min(1,u),1);else{part(1.5,C.R,Math.min(1,u*1.2),0);part(.6,C.B,Math.min(1,u*.85),0);if(s===4)part(1,C.G,Math.min(1,u),0);}if(s===3){g.txt(384,60,'速い',{c:C.R,k:g.k(3,0)});g.txt(384,250,'おそい',{c:C.B,k:g.k(3,1)});}if(s===4)g.pop(385,280,'この速さだけ 通る',g.k(4,1),{c:C.G,z:14});if(s===2)g.pop(240,280,'つりあい → 直進',g.k(2,1),{c:C.G});}});
A('B15',{t:'ななめに入ると、らせん運動',sc:[
 '磁場に、ななめに、飛びこむと、|どんな動きに、なるでしょう？',
 '速度を、2つに分けます。|磁場に、垂直な分と、|平行な分です。',
 ['垂直な分は、|円運動を、します。','$r=\\dfrac{mv\\sin\\theta}{qB}$'],
 ['平行な分は、力を受けないので、|まっすぐ、|同じ速さで進みます。','$v\\cos\\theta$'],
 '2つを、合わせると、|らせんに、なりました。|オーロラの粒も、こうして、地球に飛んできます。'],
draw:function(g){var C=g.C,s=g.s,Y=150;[-80,-40,0,40,80].forEach(function(d){g.line(20,Y+d,460,Y+d,{c:'#a9d9b4',w:2});head(g,440,Y+d,0,'#7cc48c');});g.txt(462,Y-98,'B',{c:C.G});if(s===1){var th=g.rad(40),v=130,O=[130,200];g.arr(O[0],O[1],v*Math.cos(th),-v*Math.sin(th),C.B,1,'v',{w:6});g.arr(O[0],O[1],0,-v*Math.sin(th),C.R,g.k(1,1),'v sinθ',{lx:-76,ly:0});g.arr(O[0],O[1],v*Math.cos(th),0,C.O,g.k(1,2),'v cosθ',{ly:20,lx:-30});g.ang(O[0],O[1],38,0,40,'θ');g.chg(O[0],O[1],1,13);return;}
 var w=2.4,r=52,vx=s===2?0:s===3?48:48,T=g.t%8.4,cx=s===2?230:60;function P(t){return s===3?[cx+vx*t,Y]:[cx+vx*t+r*(s===2?.34:.16)*Math.sin(w*t),Y-r*Math.cos(w*t)];}var p=[];for(var t=Math.max(0,s===2?T-2.4:0);t<=T;t+=.04)p.push(P(t));if(p.length>1)g.poly(p,{close:false,c:C.B,w:3});var q=P(T);if(s===2){ell(g,cx,Y,r*.34,r,{c:C.L,dash:1});}g.chg(q[0],q[1],1,12);if(s===2)g.pop(380,40,'垂直な分 → 円運動',g.k(2,1),{c:C.R,z:14});if(s===3)g.pop(240,40,'平行な分 → 等速でまっすぐ',g.k(3,1),{c:C.O,z:14});if(s===4)g.pop(240,40,'円運動 ＋ まっすぐ ＝ らせん',g.k(4,1),{c:C.B,z:14});}});
A('B16',{t:'ホール効果　横に電圧ができる',sc:[
 '磁場の中の、金属の板に、|電流を、流します。',
 '電子は、ローレンツ力を受けて、|片側に、よっていきます。',
 'すると、こちらは、マイナス。|反対側は、プラス。|板の中に、横向きの、電場ができました。',
 ['やがて、電場の力と、|ローレンツ力が、|つりあいます。','$eE=evB$'],
 ['このとき、できた電圧を、|ホール電圧といいます。|磁場の強さを、はかるセンサーにも、使われています。','$V_H=vBw$']],
draw:function(g){var C=g.C,s=g.s,X=70,W=310,y1=75,y2=225,k=s===0?0:s===1?g.k(1,1,4):1;g.rect(X,y1,W,y2-y1,{f:'#f7efe2',w:3});g.bf(X+20,y1+20,W-40,y2-y1-30,0,{d:46,k:.8});/* 電子は左へ動く（電流右）。Bおく：電子 F = -e v×B = -e(-x × -z)= -e( x×z)= -e(-y)=+y 上 */for(var i=0;i<14;i++){var x=X+W-8-((g.T*(s===0||s>=1?42:0)+i*47)%(W-16)),y0=y1+16+(i*41%118),up=i%2===0,y=up?y0+(y1+13-y0)*k:y0;g.chg(x,y,-1,8);if(s===1&&!up||s===3&&!up&&i%4===1){g.arr(x,y-8,0,-28,C.P,s===1?g.k(1,0):g.k(3,1),'',{w:4});if(s===3)g.arr(x,y+8,0,28,C.R,g.k(3,0),'',{w:4});}}if(k>.5)for(i=0;i<7;i++)g.chg(X+30+i*42,y2-12,1,8);g.arr(X+W+12,150,56,0,C.O,1,'I',{});if(s>=2){for(i=0;i<5;i++)g.arr(X+50+i*52,y2-24,0,-(y2-y1-50),'#9dbfe3',s===2?g.k(2,2):1,'',{w:3});g.txt(X+W/2,y1-18,'－（電位が低い）',{z:15,c:C.B,k:s===2?g.k(2,0):1});g.txt(X+W/2,y2+20,'＋（電位が高い）',{z:15,c:C.R,k:s===2?g.k(2,1):1});}if(s===3)g.pop(420,40,'つりあう',g.k(3,2),{c:C.G});if(s===4){g.dim(X-18,y1,X-18,y2,'w',1,{lx:-12});g.pop(420,230,'V_H',g.k(4,1),{c:C.R,z:18});}if(s===1)g.pop(420,40,'上に よる',g.k(1,1),{c:C.P});}});
})();
