/* 万有引力 G */
(function(){var A=VXP.add,MEM={},KC='#9fd0f5',UC='#ffd08a';
function earth(g,x,y,r,o){o=o||{};g.circ(x,y,r,{f:o.f||'#8cc4ee'});if(!o.pl){var c=g.c;c.save();c.beginPath();c.arc(x,y,r-1,0,7);c.clip();c.fillStyle='#9fd3a0';[[-.35,-.3,.42,.28,.5],[.35,.15,.36,.5,-.3],[-.2,.65,.4,.2,0]].forEach(function(q){c.beginPath();c.ellipse(x+q[0]*r,y+q[1]*r,q[2]*r,q[3]*r,q[4],0,7);c.fill();});c.restore();g.circ(x,y,r,{});}if(o.lab)g.txt(x,y,o.lab,{z:o.z||14});}
function sun(g,x,y,r){g.circ(x,y,r+5,{f:'#fff0b8',c:0});g.circ(x,y,r,{f:'#ffc53d'});}
function sat(g,x,y,a){g.at(x,y,a||0,function(){g.rect(-17,-4,11,8,{f:'#7aa7d9',w:1.3});g.rect(6,-4,11,8,{f:'#7aa7d9',w:1.3});g.rect(-6,-6,12,12,{f:'#f2e2b0',w:1.5});});}
/* 平均近点角 M → 位置（焦点が原点、近点が +x 側） */
function kep(a,e,M){var E=M;for(var i=0;i<9;i++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return [a*(Math.cos(E)-e),a*Math.sqrt(1-e*e)*Math.sin(E),a*(1-e*Math.cos(E))];}
function ell(g,X,Y,a,e,o){var c=g.c;c.save();c.strokeStyle=o&&o.c||'#8a94a6';c.lineWidth=o&&o.w||1.6;if(!o||o.dash!==0)c.setLineDash([5,4]);c.beginPath();c.ellipse(X-a*e,Y,a,a*Math.sqrt(1-e*e),0,0,7);c.stroke();c.restore();}
A('G1',{t:'ケプラーの法則　惑星の動きの3つのルール',sc:[
 '1つ目。|惑星は、太陽を焦点とする、|だ円の上を回ります。',
 '太陽に近いときは、速く、|遠いときは、おそく動いていますね。',
 '2つ目。|太陽と惑星を結ぶ線が、同じ時間に通る面積は、|いつも同じです。',
 ['近日点と遠日点では、|距離かける速さが、等しくなります。','$r_1v_1=r_2v_2$'],
 ['3つ目。|大きな軌道の惑星ほど、ゆっくり。|周期の2乗は、長半径の3乗に比例します。','$T^2=ka^3$']],
draw:function(g){var C=g.C,s=g.s;if(s===4){var X=200,Y=150;sun(g,X,Y,13);[[55,3.2,'#ffd08a'],[90,3.2*Math.pow(55/90,1.5),'#8cc4ee'],[135,3.2*Math.pow(55/135,1.5),'#e7a08a']].forEach(function(q,i){g.circ(X,Y,q[0],{c:C.S,dash:1,w:1.4});var a=q[1]*g.t;g.ball(X+q[0]*Math.cos(a),Y-q[0]*Math.sin(a),9,{f:q[2]});});g.pop(405,80,'大きい軌道ほど\nゆっくり',g.k(4,1),{c:C.B});g.pop(405,150,'T²／a³ が みな同じ',g.k(4,2),{c:C.R});return;}
 var X=310,Y=145,a=165,e=.55,w=1.05;ell(g,X,Y,a,e);sun(g,X,Y,14);if(s===0){g.txt(X,Y+30,'太陽（焦点）',{z:14,k:g.k(0,1)});}
 if(s===2){var dM=.62;[[-.31,'#ffd9a0'],[g.PI-.31,'#b9e3b0'],[1.35,'#bfe0ff']].forEach(function(q,i){var p=[[X,Y]];for(var j=0;j<=14;j++){var k=kep(a,e,q[0]+dM*j/14);p.push([X+k[0],Y-k[1]]);}g.alpha(g.k(2,1+i*.0)*.9,function(){g.poly(p,{f:q[1],w:1.4});});});g.pop(110,40,'どれも 同じ時間・同じ面積',g.k(2,2),{c:C.O});}
 if(s===3){var r1=a*(1-e),r2=a*(1+e);g.line(X,Y,X+r1,Y,{c:C.O,w:3});g.line(X,Y,X-r2,Y,{c:C.O,w:3});g.txt(X+r1/2,Y-14,'r₁',{c:C.O});g.txt(X-r2/2,Y-14,'r₂',{c:C.O});g.arr(X+r1,Y,0,-100,C.B,1,'v₁');g.arr(X-r2,Y,0,29,C.B,1,'v₂',{a:'r',lx:-10});g.ball(X+r1,Y,10);g.ball(X-r2,Y,10);g.txt(X+r1-10,Y+34,'近日点',{z:13});g.txt(X-r2+30,Y-34,'遠日点',{z:13});g.pop(200,275,'r₁ × v₁ ＝ r₂ × v₂',g.k(3,1),{c:C.R});return;}
 var k=kep(a,e,w*g.T);if(s===1){var q=kep(a,e,w*g.T+.02),v=[(q[0]-k[0])/.02,(q[1]-k[1])/.02];g.line(X,Y,X+k[0],Y-k[1],{c:C.L});g.arr(X+k[0],Y-k[1],v[0]*.27,-v[1]*.27,C.B,1,'v');g.pop(120,275,k[2]<a*.8?'近い → 速い':k[2]>a*1.2?'遠い → おそい':'…',k[2]>=a*.8&&k[2]<=a*1.2?0:g.k(1,1),{c:C.B});}g.ball(X+k[0],Y-k[1],10);}});
A('G2',{t:'第三法則を、比で使う',sc:[
 '地球が太陽を1周するのは、1年。太陽との距離を、1とします。',
 ['第三法則は、|どの惑星でも、[T²÷a³=>ティーにじょう割るエーさんじょう]が同じ、|ということです。','$\\dfrac{T_1^2}{a_1^3}=\\dfrac{T_2^2}{a_2^3}$'],
 'では、距離が4倍の惑星の、周期は？|4の3乗は、64。',
 ['Tの2乗が、64なので、|Tは8。|1周に、8年かかります。','$T^2=4^3=64\\;\\to\\;T=8$'],
 '地球を回る人工衛星どうしでも、|同じ式が使えます。|中心の天体が、同じならいいのです。'],
draw:function(g){var C=g.C,s=g.s,X=175,Y=150,sc=s===4;if(sc)earth(g,X,Y,20);else sun(g,X,Y,12);var w=4;[[32,w,sc?'':'#8cc4ee'],[128,w/8,'#e7a08a']].forEach(function(q,i){g.circ(X,Y,q[0],{c:C.S,dash:1,w:1.4});if(i===0&&s===0||s>0){var a=q[1]*g.t,x=X+q[0]*Math.cos(a),y=Y-q[0]*Math.sin(a);if(sc)sat(g,x,y,-a);else g.ball(x,y,i?10:8,{f:q[2]});}});if(s===2||s===3)g.dim(X,Y,X-128,Y,'4',1,{ly:-12,c:C.O});
 if(s===2)g.pop(400,90,'4×4×4＝64',g.k(2,1),{c:C.O,z:18});if(s===3){g.pop(400,90,'8×8＝64 → 8年',g.k(3,1),{c:C.R,z:17});g.txt(400,150,'地球：'+Math.floor(w*g.t/(2*g.PI))+' 周',{});g.txt(400,175,'惑星：'+(w*g.t/(16*g.PI)).toFixed(1)+' 周',{});}if(s===1)g.pop(400,90,'T²÷a³ が 同じ',g.k(1,1),{c:C.R});if(s===0)g.txt(400,90,'地球：1年で1周',{});if(s===4)g.pop(400,90,'衛星どうしでも OK',g.k(4,1),{c:C.B});}});
A('G3',{t:'万有引力　すべての物は、引きあっている',sc:[
 '2つの物体は、いつも、|おたがいに、引きあっています。|これが、万有引力です。',
 ['力の大きさは、|2つの質量のかけ算に比例し、|距離の2乗に、反比例します。','$F=G\\dfrac{m_1m_2}{r^2}$'],
 '質量を2倍にすると、|力も2倍になります。',
 '距離を2倍にすると、|力は、なんと4分の1。|3倍なら、9分の1です。',
 'Gは、とても小さな数。|だから、人と人の間の引力は、感じません。|でも、地球は重いので、しっかり引いてくれます。'],
draw:function(g){var C=g.C,s=g.s,Y=140;if(s===4){earth(g,240,330,150);g.man(240,181,56,{});g.arr(240,150,0,70,C.P,g.k(4,2),'重力');g.man(120,215,50,{});g.pop(110,60,'G＝6.67×10⁻¹¹',g.k(4,0),{});g.pop(370,60,'人どうしは とても弱い',g.k(4,1),{c:C.S});return;}
 var r=s===3?(g.k(3,2)>0?g.lerp(200,300,g.k(3,2,1)):g.lerp(100,200,g.k(3,0,1.2))):s===2?170:170+20*Math.sin(g.t),m=s===2?1+g.k(2,0,1):1,F=s===3?120*Math.pow(100/r,2):s===2?34*m:46,xa=s===3?90:150,xb=xa+r,R=s===2?20+7*(m-1):s===3?16:22;g.arr(xa,Y,F,0,C.P,s===0?g.k(0,1):1,'',{w:5});g.arr(xb,Y,-F,0,C.P,s===0?g.k(0,1):1,'',{w:5});g.alpha(.75,function(){g.ball(xa,Y,R,{lab:s===2?(m>1.5?'2m':'m'):'m₁',z:13});g.ball(xb,Y,s===3?16:20,{f:'#ffd08a',lab:'m₂',z:13});});g.dim(xa,Y+50,xb,Y+50,s===3?(r<120?'r':r<230?'2r':'3r'):'r',s>0?1:0,{ly:14});
 if(s===0)g.pop(240,50,'同じ大きさで 引きあう',g.k(0,1),{});if(s===2)g.pop(240,50,'力も 2倍',g.k(2,1),{c:C.O});if(s===3)g.pop(330,50,r<120?'':r<230?'力は 1/4':'力は 1/9',g.k(3,1),{c:C.R,z:18});if(s===1)g.pop(240,50,'距離の2乗に 反比例',g.k(1,2),{c:C.R});}});
A('G4',{t:'重力の正体　gRの2乗＝GM',sc:[
 '地球の上の物体にはたらく重力。|その正体は、地球からの、万有引力です。',
 ['だから、|2つを、イコールで結べます。','$mg=G\\dfrac{Mm}{R^2}$'],
 '距離は、|地球の表面からではなく、|中心から測ります。つまり、地球の半径Rです。',
 ['mを消して、整理すると、|とても便利な式になります。','$GM=gR^2$'],
 'GやMの値がわからなくても、|この式で、|gとRに、おきかえられるのです。'],
draw:function(g){var C=g.C,s=g.s,X=170,Y=170,R=95;earth(g,X,Y,R);var y=Y-R-12;g.box(X,Y-R,30,24,'m');g.arr(X,y,0,62,C.P,s===0?g.k(0,1):1,s===0&&g.k(0,2)>0?'万有引力':'mg',{lx:4});if(s===2){g.circ(X,Y,4,{f:C.K});g.dim(X-20,Y,X-20,Y-R,'R',g.k(2,2),{lx:-14,c:C.R});g.line(X,Y,X-24,Y,{c:C.R});g.pop(380,90,'中心から測る！',g.k(2,2),{c:C.R,tx:X,ty:Y});}
 if(s===0)g.pop(380,90,'重力＝地球の引力',g.k(0,2),{});if(s===1)g.pop(380,90,'mg ＝ 万有引力',g.k(1,1),{});if(s>=3){g.pop(380,90,'GM ＝ gR²',s===3?g.k(3,1):1,{c:C.R,z:22});if(s===4){g.txt(380,150,'GM が出てきたら',{k:g.k(4,1)});g.txt(380,175,'↓',{k:g.k(4,2)});g.txt(380,200,'gR² におきかえ',{k:g.k(4,2),c:C.B});}}}});
A('G5',{t:'高い所では、重力が弱くなる',sc:[
 '物体を、高い所へ持っていくと、|重力は、どうなるでしょう？',
 ['高さhの所では、|中心からの距離は、R足すhです。','$g\'=\\dfrac{GM}{(R+h)^2}$'],
 '高さが、地球の半径と同じRになると、|中心からの距離は、2倍。|重力は、4分の1になります。',
 ['比で考えると、|計算が、楽になります。','$g\'=g\\left(\\dfrac{R}{r}\\right)^2$'],
 'でも、山の上くらいでは、|地球の半径に比べて、とても低いので、|gは、ほとんど変わりません。'],
draw:function(g){var C=g.C,s=g.s,X=110,Y=170,R=80,h=s===0?150*(.5-.5*Math.cos(g.t*.9)):s===1?70:s===2?R*g.k(2,0,1.2):s===4?3:s===3?200*(.5-.5*Math.cos(g.t*.8)):0,x=X+R+h,F=80*Math.pow(R/(R+h),2);earth(g,X,Y,R);g.circ(X,Y,3.5,{f:C.K});g.line(X,Y,x,Y,{dash:1,c:C.S});g.ball(x+8,Y,9);g.arr(x+8,Y,-F,0,C.P,1,'',{w:5});if(s===1||s===2){g.dim(X,Y+34,X+R,Y+34,'R',1,{ly:14});if(h>8)g.dim(X+R,Y+34,x,Y+34,s===2?'R':'h',1,{ly:14,c:C.O});g.dim(X,Y-100,x,Y-100,s===2?'2R':'R＋h',s===1?g.k(1,1):g.k(2,1),{ly:-14,c:C.R});}
 if(s===2)g.pop(380,70,'重力は 1/4',g.k(2,2),{c:C.R,z:18});if(s===0)g.pop(380,70,'遠いほど 弱い',g.k(0,1),{});if(s===3){var x0=290;g.axes(x0-10,110,170,90,'r','g′');g.fn(function(q){return 110-80*Math.pow(80/(80+(q-x0)*1.3),2);},x0,x0+145,{c:C.P,w:3});g.circ(x0+h/1.3,110-F,5,{f:C.P});}if(s===4){g.poly([[X+R-6,Y+14],[X+R+9,Y+2],[X+R-4,Y-12]],{f:'#a98'});g.pop(380,70,'山の上：ほぼ g のまま',g.k(4,2),{c:C.B});}}});
function orbit(g,X,Y,r,a,o){var C=g.C;o=o||{};g.circ(X,Y,r,{c:C.S,dash:1,w:1.5});var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);if(o.F)g.arr(x,y,-o.F*Math.cos(a),o.F*Math.sin(a),C.P,o.kF===undefined?1:o.kF,o.lF||'',{w:4});if(o.v)g.arr(x,y,-o.v*Math.sin(a),-o.v*Math.cos(a),C.B,1,'v');sat(g,x,y,-a);return [x,y];}
A('G6',{t:'人工衛星　引力が向心力になる',sc:[
 '地球のまわりを、人工衛星が回っています。エンジンは、止まっているのに、なぜ落ちないのでしょう？',
 '実は、引力で、|ずっと、地球に向かって、落ち続けているのです。|でも、横に速く進むので、ぶつかりません。',
 ['引力が、向心力。|円運動の式を立てましょう。','$m\\dfrac{v^2}{r}=G\\dfrac{Mm}{r^2}$'],
 ['mが消えて、|速さが出ます。|衛星の重さには、よりません。','$v=\\sqrt{\\dfrac{GM}{r}}$'],
 '大きな軌道ほど、|引力が弱いので、|ゆっくり回ります。'],
draw:function(g){var C=g.C,s=g.s,X=180,Y=150;earth(g,X,Y,s===4?28:48);if(s===4){[[55,2.4],[125,2.4*Math.pow(55/125,1.5)]].forEach(function(q){orbit(g,X,Y,q[0],q[1]*g.t,{v:q[1]*q[0]*.42});});g.pop(400,90,'遠い → ゆっくり',g.k(4,2),{c:C.B});return;}
 var r=110,a=1.1*g.t+.3;if(s===1){a=.0+1.1*(g.t%3.4)*.35+.9;var a0=.9,x0=X+r*Math.cos(a0),y0=Y-r*Math.sin(a0),d=(a-a0)*r;g.line(x0,y0,x0-170*Math.sin(a0),y0-170*Math.cos(a0),{dash:1,c:C.B});var hx=x0-d*Math.sin(a0),hy=y0-d*Math.cos(a0),p=[X+r*Math.cos(a),Y-r*Math.sin(a)];if(d>25)g.arr(hx,hy,p[0]-hx,p[1]-hy,C.O,1,'落ちた分',{w:3});g.pop(400,90,'落ちながら 前へ進む',g.k(1,2),{c:C.O});}
 orbit(g,X,Y,r,a,{v:s===1?0:52,F:s>=2||s===0?(s===0?0:46):0,lF:s===2?'引力':''});if(s===2)g.pop(400,90,'引力＝向心力',g.k(2,0),{});if(s===3)g.pop(400,90,'衛星の質量に よらない',g.k(3,2),{c:C.B});if(s===0)g.pop(400,90,'なぜ 落ちない？',1,{c:C.R});}});
A('G7',{t:'月を見て、地球の重さをはかる',sc:[
 '月は、地球のまわりを、約27日で回っています。',
 ['円運動の式に、|速さのかわりに、周期Tを入れてみます。','$mr\\left(\\dfrac{2\\pi}{T}\\right)^2=G\\dfrac{Mm}{r^2}$'],
 ['整理すると、|ケプラーの第三法則が、あらわれます。','$T^2=\\dfrac{4\\pi^2}{GM}r^3$'],
 ['Mについて解けば、|なんと、地球の質量が、わかってしまいます。','$M=\\dfrac{4\\pi^2r^3}{GT^2}$'],
 '月の質量は、式から消えています。|回っているものの、半径と周期だけで、|中心の天体の重さが、はかれるのです。'],
draw:function(g){var C=g.C,s=g.s,X=175,Y=150,r=115,a=.9*g.T;g.circ(X,Y,r,{c:C.S,dash:1});var x=X+r*Math.cos(a),y=Y-r*Math.sin(a);earth(g,X,Y,32,{lab:s>=3?'M＝？':''});if(s>=1)g.arr(x,y,-50*Math.cos(a),50*Math.sin(a),C.P,1,'');g.line(X,Y,x,y,{c:C.L});g.ball(x,y,12,{f:'#e8e3c8'});g.txt(X+r*.62*Math.cos(a)-0,Y-r*.62*Math.sin(a)-12,'r',{c:C.O});g.txt(400,60,(27.3*((.9*g.t/(2*g.PI))%1)).toFixed(0)+' 日',{z:20});
 if(s===2)g.pop(400,130,'T² ∝ r³',g.k(2,1),{c:C.R,z:18});if(s===3)g.pop(400,130,'約 6×10²⁴ kg！',g.k(3,1),{c:C.R,z:17});if(s===4)g.pop(400,130,'r と T だけで M がわかる',g.k(4,2),{c:C.B});}});
A('G8',{t:'静止衛星　止まって見えるひみつ',sc:[
 '赤道の上を回る、人工衛星です。|地球の自転と、同じ向きに、同じ周期で回っています。',
 '地上から見ると、|いつも、真上にあります。|止まって見えるので、静止衛星といいます。',
 ['周期は、|地球の自転と同じ、約1日。|秒に直しましょう。','$T\\fallingdotseq8.6\\times10^4\\,\\mathrm{s}$'],
 ['周期がわかれば、|第三法則から、|軌道の半径が、決まります。','$r^3=\\dfrac{GMT^2}{4\\pi^2}$'],
 '答えは、地球の中心から、およそ4万2千キロメートル。|高さを聞かれたら、|地球の半径を、引くのを忘れずに。'],
draw:function(g){var C=g.C,s=g.s,X=180,Y=150,R=34,r=118,a=.8*g.T;g.at(X,Y,-a,function(){earth(g,0,0,R);g.line(R,0,R+12,0,{c:C.R,w:3});g.circ(R+14,0,3.5,{f:C.R});});g.line(X+(R+16)*Math.cos(a),Y-(R+16)*Math.sin(a),X+(r-12)*Math.cos(a),Y-(r-12)*Math.sin(a),{dash:1,c:'#e6a800'});orbit(g,X,Y,r,a,{});
 if(s===0)g.pop(400,90,'自転と同じ周期',g.k(0,1),{c:C.B});if(s===1)g.pop(400,90,'いつも 真上！',g.k(1,1),{c:C.R});if(s===2)g.pop(400,90,'24×60×60 ≒ 8.6×10⁴ 秒',g.k(2,2),{});if(s===3)g.pop(400,90,'T → r が決まる',g.k(3,2),{c:C.O});if(s===4){g.dim(X,Y+R+0,X,Y+r,'',0);var b=a+0;g.dim(X,Y,X,Y+r,'r',g.k(4,0),{lx:-12});g.dim(X+16,Y+R,X+16,Y+r,'高さ r－R',g.k(4,1),{lx:44,c:C.R});}}});
A('G9',{t:'第一宇宙速度　投げたボールが地球を1周',sc:[
 '高い所から、ボールを、横に投げます。|ふつうは、すぐに落ちますね。',
 'もっと速く投げると、|もっと遠くへ。|地球は丸いので、地面も、下がっていきます。',
 'ある速さになると、|落ちても、落ちても、地面にとどかず、|1周して、もどってきます。',
 ['これが、第一宇宙速度。|重力が、そのまま向心力です。','$m\\dfrac{v^2}{R}=mg\\;\\to\\;v=\\sqrt{gR}$'],
 '計算すると、秒速およそ7.9キロメートル。|1時間半ほどで、|地球を1周する速さです。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=172,R=82,r0=R+32;earth(g,X,Y,R);g.rect(X-3,Y-r0,6,32,{f:'#a77'});/* 位置を数値で：v は円軌道の速さに対する比 */
 function tr(f){var k='g9'+f,m=MEM[k];if(m)return m;m=[];var K=900000,x=0,y=r0,v=Math.sqrt(K/r0)*f,vx=v,vy=0,dt=.004;for(var i=0;i<2600;i++){var d=Math.hypot(x,y);if(d<R+2)break;m.push([x,y]);vx-=K*x/d/d/d*dt;vy-=K*y/d/d/d*dt;x+=vx*dt;y+=vy*dt;}return MEM[k]=m;}
 var fs=s===0?[.35]:s===1?[.35,.62,.82]:[1];fs.forEach(function(f,i){var m=tr(f),st=s===1?i*1.2:0,t=(g.t-st);if(s===0)t=g.t%2.4;if(t<0)return;var n=Math.floor(t*(s<2?150:260));if(s>=2)n=n%Math.round(2*Math.PI*Math.sqrt(r0*r0*r0/900000)/.004);n=Math.min(n,m.length-1);var p=[];for(var j=0;j<=n;j+=6)p.push([X+m[j][0],Y-m[j][1]]);if(p.length>1)g.path(p,{c:C.O,w:1.8,dash:1});var z=m[n];g.ball(X+z[0],Y-z[1],7);if(s>=3){var q=m[Math.min(m.length-1,n+4)],L=Math.hypot(q[0]-z[0],q[1]-z[1])||1;g.arr(X+z[0],Y-z[1],(q[0]-z[0])/L*48,-(q[1]-z[1])/L*48,C.B,1,'v');var D=Math.hypot(z[0],z[1]);g.arr(X+z[0],Y-z[1],-z[0]/D*42,z[1]/D*42,C.P,1,'mg');}});
 if(s===1)g.pop(400,80,'地面も 丸く下がる',g.k(1,2),{c:C.B});if(s===2)g.pop(400,80,'1周して もどる！',g.k(2,2),{c:C.R});if(s===3)g.pop(400,80,'重力＝向心力',g.k(3,1),{});if(s===4)g.pop(400,80,'秒速 7.9 km',g.k(4,0),{c:C.R,z:19});}});
A('G10',{t:'引力の位置エネルギー　なぜマイナス？',sc:[
 '遠くはなれた所では、|引力は、ほとんど0。|そこを、位置エネルギーの基準、0とします。',
 '地球に近づくのは、|坂を、下りるのと同じ。|だから、エネルギーは、0より小さくなります。',
 ['式は、こうなります。|分母は、2乗ではなく、|ただのrです。力の式と、まちがえないでね。','$U=-G\\dfrac{Mm}{r}$'],
 '引力の穴の底に、|地球がいる、と想像してみましょう。|近いほど、深い所にいます。',
 ['地表では、GMを、gRの2乗におきかえて、|[－mgR=>マイナスエムジーアール]です。','$U=-mgR$']],
draw:function(g){var C=g.C,s=g.s,X=60,Y=70,W=390;g.arr(X,Y,W,0,C.K,1,'r',{w:1.6});g.arr(X,270,0,-250,C.K,1,'U',{w:1.6});g.txt(X-16,Y,'0',{});function f(x){return Y+7200/(x-X);}var R=X+42;earth(g,X,276,30);g.fn(f,R,X+W-10,{c:C.B,w:3.6,k:s===0?.0:s===1?g.k(1,0,2):1});
 if(s===0){g.arr(400,Y-26,-6,0,C.P,1,'引力 ≒ 0',{a:'m',ly:-14});g.ball(400,Y,10);g.pop(300,150,'無限に遠い所を U＝0',g.k(0,2),{c:C.R});return;}var x=s===1?g.lerp(420,R+8,g.k(1,1,2.6)):s===3?R+20+130*(1+Math.cos(g.t*1.1)):s===4?R:R+80;g.line(R,Y,R,f(R),{dash:1,c:C.S});g.txt(R,Y-14,'R',{});g.ball(x,f(x)-9,9);if(s===2||s===3)g.dim(x,Y,x,f(x)-14,'',1,{c:C.R});if(s===1)g.pop(330,190,'坂を下りる → マイナス',g.k(1,2),{c:C.R});if(s===2)g.pop(330,190,'r の1乗！（2乗ではない）',g.k(2,1),{c:C.R});if(s===3)g.pop(330,200,'近いほど 深い',g.k(3,2),{c:C.B});if(s===4)g.pop(330,190,'地表：U＝－mgR',g.k(4,1),{c:C.R,tx:R+4,ty:f(R)-8});}});
A('G11',{t:'第二宇宙速度　地球からぬけ出す',sc:[
 '真上に、打ち上げてみましょう。|速さが足りないと、|引力で、もどってきます。',
 'では、もどってこないためには、|どれだけの速さが、必要でしょう？',
 ['無限の遠くまで行って、|ちょうど止まる。|これが、ぎりぎりです。','$\\frac12mv^2-G\\dfrac{Mm}{R}=0$'],
 ['これを解いて、|第二宇宙速度は、|[√2gR=>ルート2ジーアール]です。','$v=\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{2gR}$'],
 '秒速およそ11.2キロメートル。|第一宇宙速度の、|ルート2倍です。'],
draw:function(g){var C=g.C,s=g.s,X=60,Y=165,R=46;earth(g,X,Y,R);/* v＝f×脱出速度 */function run(f){var k='g11'+f,m=MEM[k];if(m)return m;m=[];var K=260000,r=R,v=f*Math.sqrt(2*K/R),dt=.005;for(var i=0;i<1800;i++){m.push([r,v]);v-=K/r/r*dt;r+=v*dt;if(r<R){r=R;v=0;}}return MEM[k]=m;}
 var fs=s===0?[.82]:s===1?[.75,.88]:s===4?[.7072,1]:[1];fs.forEach(function(f,i){var m=run(f),n=Math.min(m.length-1,Math.floor((g.t%(s===0?5.4:5))*((s===0||s===1)?150:75))),z=m[n],y=Y+(i?46:0)-(fs.length>1?23:0);if(s===4&&i===0){g.circ(X,Y,R+8,{c:C.S,dash:1});var a=1.5*g.t;g.ball(X+(R+8)*Math.cos(a),Y-(R+8)*Math.sin(a),6);return;}if(s===4)y=Y;var x=X+z[0]+8;g.line(X+R,y,Math.min(470,x),y,{dash:1,c:C.L});if(x<480){g.ball(x,y,8);if(Math.abs(z[1])>8)g.arr(x,y,z[1]*.5,0,C.B,1,'');}});
 if(s===0)g.pop(330,80,'引力で もどってくる',g.k(0,2),{});if(s===2){g.pop(330,80,'無限遠で v＝0 → ぎりぎり',g.k(2,1),{c:C.R});g.txt(440,Y+30,'∞',{z:26,k:g.k(2,0)});}if(s===3)g.pop(330,80,'v＝√(2gR)',g.k(3,1),{c:C.R,z:20});if(s===4)g.pop(330,80,'第二：11.2 km/s（√2倍）',g.k(4,0),{c:C.R});if(s===4)g.txt(100,265,'第一：7.9 km/s',{z:14,c:C.S});}});
A('G12',{t:'高く打ち上げる　mghは使えない',sc:[
 '物体を、真上に、とても高く打ち上げます。',
 '高い所では、重力が弱くなるので、|mghは、使えません。|gが、一定ではないからです。',
 ['かわりに、|引力の位置エネルギーで、|エネルギー保存の式を立てます。','$\\frac12mv_0^2-G\\dfrac{Mm}{R}=\\frac12mv^2-G\\dfrac{Mm}{r}$'],
 ['いちばん高い所では、|vが0。|あとは、GMを、gRの2乗に直して、解きましょう。','$\\frac12v_0^2=gR\\left(1-\\dfrac{R}{r}\\right)$'],
 '最後に、注意。|rは、中心からの距離です。|高さを聞かれたら、Rを引きましょう。'],
draw:function(g){var C=g.C,s=g.s,X=130,Y=330,R=120,H=130,k=s>=3?1:Math.sin(Math.min(g.PI,(g.t%4.2)*.8)),h=H*k,y=Y-R-h-9;earth(g,X,Y,R);g.line(X,Y-R,X,Y-R-H-9,{dash:1,c:C.S});g.ball(X,y,9);if(s!==3&&s!==4){var F=54*Math.pow(R/(R+h),2);g.arr(X,y,0,F,C.P,1,'');}if(s===1){g.pop(340,80,'× mgh（g が変わる）',g.k(1,1),{c:C.R});}
 if(s===2){var U0=130,q=R/(R+h),U=U0*q,K=U0*(1-R/(R+H))-U0*(1-q);g.line(300,120,440,120);g.txt(284,120,'0',{});g.bar(340,120,34,-U,UC,'U');g.bar(400,120,34,Math.max(.1,K),KC,'');g.txt(400,136,'K',{});g.pop(370,40,'K＋U は一定',g.k(2,1),{c:C.R});}
 if(s===3)g.pop(340,80,'最高点：v＝0',g.k(3,1),{c:C.B,tx:X+8,ty:y});if(s===4){g.dim(X+40,300,X+40,y,'r（中心から）',g.k(4,1),{lx:60});g.dim(X-40,Y-R,X-40,y,'高さ r－R',g.k(4,2),{lx:-44,c:C.R});}}});
A('G13',{t:'円軌道のエネルギー　KとUの関係',sc:[
 ['円軌道の衛星の、|運動エネルギーを、求めてみましょう。|円運動の式から、すぐに出ます。','$K=\\frac12mv^2=\\dfrac{GMm}{2r}$'],
 ['位置エネルギーは、|その2倍の大きさで、マイナスです。','$U=-\\dfrac{GMm}{r}$'],
 ['足すと、|全体のエネルギーは、マイナス。|これは、引力につかまっている、という意味です。','$E=-\\dfrac{GMm}{2r}$'],
 '大きな軌道に移るには、|エネルギーを、足す必要があります。',
 'でも、ふしぎなことに、|大きな軌道のほうが、|速さは、おそくなるのです。'],
draw:function(g){var C=g.C,s=g.s,X=150,Y=150,r=s===3||s===4?g.lerp(70,125,.5-.5*Math.cos(Math.min(g.PI,g.t*.8))):85;earth(g,X,Y,34);if(!MEM.g13)MEM.g13=1;var a;if(s>=3){a=0;for(var i=0,n=Math.floor(g.t/.02);i<n;i++){var q=g.lerp(70,125,.5-.5*Math.cos(Math.min(g.PI,i*.02*.8)));a+=1.8*Math.pow(70/q,1.5)*.02;}}else a=1.35*g.t;orbit(g,X,Y,r,a,{v:56*Math.sqrt(70/r)});
 var K=60*70/r,x=330;g.line(310,130,465,130);g.txt(300,130,'0',{});g.bar(340,130,30,K,KC,'K');if(s>=1){var k=s===1?g.k(1,1,1):1;g.bar(390,130,30,-2*K*k,UC,'U');}if(s>=2)g.bar(440,130,30,-K*(s===2?g.k(2,1,1):1),'#b9e3b0','E');if(s===3)g.pop(390,30,'E を 0 に近づける',g.k(3,1),{c:C.G});if(s===4)g.pop(390,30,'大きい軌道 → おそい',g.k(4,2),{c:C.B});if(s===2)g.pop(390,30,'E＜0：つかまっている',g.k(2,2),{c:C.G});}});
A('G14',{t:'だ円軌道の衛星　2本の式で解く',sc:[
 'だ円の軌道を回る、人工衛星です。近い所では速く、遠い所では、おそくなっています。',
 ['式の1本目は、|面積速度一定。','$r_1v_1=r_2v_2$'],
 ['2本目は、|エネルギー保存です。','$\\frac12mv_1^2-\\dfrac{GMm}{r_1}=\\frac12mv_2^2-\\dfrac{GMm}{r_2}$'],
 'わからない速さが2つでも、|式が2本あれば、|解けますね。',
 ['周期は、|だ円の長半径aを使って、|第三法則で求めます。','$a=\\dfrac{r_1+r_2}{2}$']],
draw:function(g){var C=g.C,s=g.s,X=300,Y=140,a=150,e=.5;ell(g,X,Y,a,e);earth(g,X,Y,24);var r1=a*(1-e),r2=a*(1+e),k=kep(a,e,1.1*g.T),st=s===1||s===3||s===4;if(!st){var q=kep(a,e,1.1*g.T+.02),v=[(q[0]-k[0])/.02,(q[1]-k[1])/.02],L=Math.hypot(v[0],v[1]);g.arr(X+k[0],Y-k[1],v[0]*.28,-v[1]*.28,C.B,1,'v');sat(g,X+k[0],Y-k[1],0);}
 if(st&&s!==4){g.arr(X+r1,Y,0,-93,C.B,1,'v₁');g.arr(X-r2,Y,0,31,C.B,1,'v₂',{a:'r'});sat(g,X+r1,Y,0);sat(g,X-r2,Y,0);g.dim(X,Y+14,X+r1,Y+14,'r₁',1,{ly:14,c:C.O});g.dim(X,Y+14,X-r2,Y+14,'r₂',1,{ly:14,c:C.O});if(s===3)g.pop(240,270,'式2本 → v₁ と v₂',g.k(3,1),{c:C.R});else g.pop(240,270,'① 面積速度一定',g.k(1,1),{c:C.O});}
 if(s===2){var K=Math.max(4,70*(2*a/k[2]-1)/(2/(1-e)-1)),U=70*2*a/k[2]/(2/(1-e)-1);var y=205;g.txt(240,272,'② K＋U はいつも同じ',{c:C.R,k:g.k(2,1)});g.line(400,150,475,150);g.bar(420,150,24,K,KC,'K');g.bar(456,150,24,-U,UC,'U');}
 if(s===4){g.dim(X+r1,Y+a*.87+12,X-r2,Y+a*.87+12,'r₁＋r₂＝2a',g.k(4,1),{ly:0,c:C.R});g.line(X-r2,Y,X+r1,Y,{c:C.S});g.dim(X-a*e,Y,X+r1,Y,'a',g.k(4,1),{ly:-14,c:C.B});}}});
A('G15',{t:'自転の遠心力　赤道では、少し軽くなる',sc:[
 '地球は、自転しています。|いっしょに回っている私たちには、|遠心力も、はたらいています。',
 '遠心力は、|地軸から、遠ざかる向き。|赤道で、いちばん大きくなります。',
 '北極や南極では、|回る半径が0なので、|遠心力も、0です。',
 '重力は、|引力と、遠心力を、足した矢印。|だから、赤道で、いちばん小さくなります。',
 'といっても、遠心力は、引力の約0.3パーセント。|ふつうは、|重力は、万有引力と同じ、と考えて大丈夫です。'],
draw:function(g){var C=g.C,s=g.s,X=190,Y=155,R=95;earth(g,X,Y,R);g.line(X,Y-R-34,X,Y+R+24,{dash:1,c:C.K});g.c.save();g.c.beginPath();g.c.ellipse(X,Y-R-20,18,6,0,.5,5.9);g.c.strokeStyle='#223';g.c.lineWidth=2;g.c.stroke();g.c.restore();var lam=s===1?g.rad(65-65*(.5-.5*Math.cos(g.t*1.0))):s===2?g.rad(90*g.k(2,0,1.4)):s===0?.6:s===3?g.rad(40):0;/* 自転 */[0,1,2].forEach(function(i){var u=Math.sin(g.T*.9+i*2.1);if(Math.cos(g.T*.9+i*2.1)>0){g.c.save();g.c.globalAlpha=.4;g.c.beginPath();g.c.ellipse(X,Y,Math.abs(R*u),R,0,u>0?-g.PI/2:g.PI/2,u>0?g.PI/2:3*g.PI/2);g.c.strokeStyle='#fff';g.c.lineWidth=2;g.c.stroke();g.c.restore();}});
 var x=X+R*Math.cos(lam),y=Y-R*Math.sin(lam),F=46*Math.cos(lam);g.line(X,y,x,y,{dash:1,c:C.S});g.ball(x,y,7,{f:'#f66'});if(F>2)g.arr(x,y,F,0,C.G,s===0?g.k(0,2):1,'遠心力');if(s>=3){g.arr(x,y,-70*Math.cos(lam),70*Math.sin(lam),C.B,1,s===3?'引力':'',{a:'m',ly:16});g.arr(x,y,-70*Math.cos(lam)+F,70*Math.sin(lam),C.P,g.k(s,1),'重力',{w:5,ly:16});}
 if(s===1)g.pop(400,60,'赤道で 最大',g.k(1,2),{c:C.G});if(s===2)g.pop(400,60,'極では 0',g.k(2,2),{c:C.G});if(s===3)g.pop(400,60,'重力＝引力＋遠心力',g.k(3,1),{});if(s===4)g.pop(400,60,'差は 約0.3％\n（図は大げさ）',g.k(4,0),{c:C.B});}});
A('G16',{t:'地球をつらぬくトンネル　落とすとどうなる？',sc:[
 '地球の中心を通る、トンネルを、想像してください。|そこに、ボールを落とすと…？',
 '地球の中では、|自分より内側の部分だけが、引いてくれます。|外側の部分の引力は、打ち消しあうのです。',
 ['内側の質量は、|半径の3乗に比例。|計算すると、引力は、中心からの距離rに、比例します。','$F=\\dfrac{mg}{R}r$'],
 ['距離に比例して、中心向き。|これは、復元力ですね。|ボールは、単振動します。','$K=\\dfrac{mg}{R}$'],
 ['周期は、およそ84分。|地表すれすれを回る、人工衛星と、|ぴったり同じ周期になります。','$T=2\\pi\\sqrt{\\dfrac{R}{g}}$']],
draw:function(g){var C=g.C,s=g.s,X=180,Y=150,R=118,w=1.4,y=s===1||s===2?(s===2?R*(.55+.4*Math.cos(g.t*1.4)):R*.6):R*Math.cos(w*(s===0?Math.max(0,g.since(0,1)):g.t));g.circ(X,Y,R,{f:'#cfe3c4'});if(s===1||s===2){g.circ(X,Y,Math.abs(y),{f:'#f3c98b',al:1});}g.rect(X-9,Y-R,18,2*R,{f:'#fff',w:1.4});g.circ(X,Y,3.5,{f:C.R});g.ball(X,Y-y,8);if(Math.abs(y)>6&&(s>0))g.arr(X,Y-y,0,y*.6,C.P,1,s===2?'F':'',{w:4.5});
 if(s===1)g.pop(400,80,'引くのは 内側だけ',g.k(1,1),{c:C.O,tx:X+40,ty:Y});if(s===2){g.dim(X-26,Y,X-26,Y-y,'r',1,{lx:-12});g.pop(400,80,'F は r に比例',g.k(2,2),{c:C.P});}if(s===3)g.pop(400,80,'単振動する！',g.k(3,2),{c:C.R});if(s===4){sat(g,X+(R+14)*Math.sin(w*g.t),Y-(R+14)*Math.cos(w*g.t),w*g.t);g.pop(400,80,'衛星と 同じ周期！',g.k(4,2),{c:C.R});}if(s===0)g.pop(400,80,'どう動く？',g.k(0,1),{c:C.B});}});
})();
