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
