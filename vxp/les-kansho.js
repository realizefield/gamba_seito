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
