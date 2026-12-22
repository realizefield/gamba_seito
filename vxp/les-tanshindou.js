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
