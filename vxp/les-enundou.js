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
