/* 図の見た目の確認用：node vxp/tools/shot.js <単元> <出力フォルダ> [コード…]  各字幕の終わりごろの絵を1枚に並べる */
const fs=require('fs'),path=require('path');const {chromium}=require(process.env.PW||'/opt/node22/lib/node_modules/playwright');
(async()=>{const [u,out,...cs]=process.argv.slice(2),R=path.join(__dirname,'..');fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.setContent('<html><head></head><body></body></html>');
 for(const f of ['engine.js',`les-${u}.js`,`${u}/t.js`])await p.addScriptTag({content:fs.readFileSync(R+'/'+f,'utf8')});
 const keys=await p.evaluate(u=>Object.keys(VXP.TM[u]),u);
 for(const k of keys.filter(k=>!cs.length||cs.includes(k))){
  const r=await p.evaluate(([u,k,cs])=>{const [c,i]=k.split('_'),les=VXP.L[c][+i||0],d=VXP.TM[u][k],tm=VXP.times(d),n=d.D.length,fr=cs?[.5,.97]:[.97],N=n*fr.length,col=cs?4:4,sc=.8,cv=document.createElement('canvas'),w=480*sc,h=300*sc;cv.width=col*w;cv.height=Math.ceil(N/col)*h;const x=cv.getContext('2d'),er=[];
   // 全部の時刻で例外や NaN が出ないか確かめる
   const t0=document.createElement('canvas');t0.width=480;t0.height=300;const tx=t0.getContext('2d');for(let s=0;s<n;s++)for(let t=0;t<d.D[s]+(s===n-1?6:.6);t+=.25){try{VXP.frame(tx,les,tm,s,t);}catch(e){er.push(k+' '+s+' '+t.toFixed(1)+' '+e.message);break;}}
   let j=0;for(let s=0;s<n;s++)for(const f of fr){const o=document.createElement('canvas');o.width=w*1;o.height=h*1;const c=o.getContext('2d');c.scale(sc,sc);try{VXP.frame(c,les,tm,s,d.D[s]*f);}catch(e){}x.drawImage(o,(j%col)*w,Math.floor(j/col)*h);x.strokeStyle='#f0f';x.strokeRect((j%col)*w,Math.floor(j/col)*h,w,h);j++;}
   return [cv.toDataURL('image/png'),er];},[u,k,cs.length>0]);
  fs.writeFileSync(`${out}/${k}.png`,Buffer.from(r[0].split(',')[1],'base64'));r[1].forEach(e=>console.log('ERR',e));}
 errs.forEach(e=>console.log('PAGE',e));console.log(u,keys.length,'done');await b.close();})();
