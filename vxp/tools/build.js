/* les-<単元>.js の字幕から、めたんの音声 <単元>/<コード>-<番号>.mp3 と時刻表 <単元>/t.js を作る。
   使い方：VOICEVOXエンジンを localhost:50021 で起動 → node vxp/tools/build.js nami oto …（文が変わった所だけ作り直す）
   板書の $…$ は KaTeX の HTML にしておく（要 npm i katex）。 --yomi を付けると読みだけ表示する。 */
const fs=require('fs'),path=require('path'),crypto=require('crypto'),{execFile}=require('child_process');
const say=require('./say.js'),R=path.join(__dirname,'..'),API='http://localhost:50021',SPK=2;
let katex;try{katex=require('katex');}catch(e){katex=require(process.env.KATEX||'/home/user/kt/node_modules/katex');}
const args=process.argv.slice(2),yomi=args.includes('--yomi'),units=args.filter(a=>a[0]!=='-');
const run=(c,a)=>new Promise((k,n)=>execFile(c,a,e=>e?n(e):k()));
const post=async(u,b)=>{for(let i=0;;i++){try{const r=await fetch(API+u,{method:'POST',headers:{'Content-Type':'application/json'},body:b});if(!r.ok)throw Error(r.status+' '+u);return r;}catch(e){if(i>4)throw e;await new Promise(k=>setTimeout(k,1500));}}};
const sec=q=>{let t=q.prePhonemeLength;q.accent_phrases.forEach(p=>{p.moras.forEach(m=>t+=(m.consonant_length||0)+m.vowel_length);if(p.pause_mora)t+=p.pause_mora.vowel_length;});return t/q.speedScale;};
const nm=q=>q.accent_phrases.reduce((a,p)=>a+p.moras.length,0);
const at=(q,n)=>{let t=q.prePhonemeLength,i=0;for(const p of q.accent_phrases){for(const m of p.moras){if(i++>=n)return t/q.speedScale;t+=(m.consonant_length||0)+m.vowel_length;}if(p.pause_mora)t+=p.pause_mora.vowel_length;}return t/q.speedScale;};
const board=s=>s.replace(/\$([^$]+)\$/g,(m,t)=>katex.renderToString(t,{throwOnError:true,output:'html',displayMode:false}).replace('katex"','katex"'));
(async()=>{for(const u of units){
  const sb={};new Function('window',fs.readFileSync(R+'/engine.js','utf8')+';var VXP=window.VXP;'+fs.readFileSync(`${R}/les-${u}.js`,'utf8')).call(sb,sb);
  const V=sb.VXP,dir=`${R}/${u}`;fs.mkdirSync(dir,{recursive:true});
  const mf=dir+'/m.json',old=fs.existsSync(mf)?JSON.parse(fs.readFileSync(mf)):{},neu={},TM={},jobs=[];
  for(const code in V.L)V.L[code].forEach((les,i)=>{const key=code+(i?'_'+i:''),T=TM[key]={C:[],B:[],D:[],Q:[],H:[]};
    les.sc.forEach((x,j)=>{const [c,b]=Array.isArray(x)?x:[x];T.C[j]=c.replace(/\|/g,'').replace(/\[([^\]]*?)=>[^\]]*?\]/g,'$1');T.B[j]=b?board(b.replace(/\\frac/g,'\\dfrac')):'';jobs.push([key,j,c]);});});
  if(yomi){jobs.forEach(([k,j,c])=>console.log(k+'-'+j,c.split('|').map(say).join(' | ')));continue;}
  const all=jobs.length;let n=0,made=0;
  const work=async()=>{while(jobs.length){const [key,j,c]=jobs.shift(),id=key+'-'+j,f=`${dir}/${id}.mp3`,T=TM[key],full=say(c.replace(/\|/g,'')),sig=crypto.createHash('md5').update(full+'#'+c.split('|').map(say).join('|')).digest('hex').slice(0,8);
    if(old[id]&&old[id][0]===sig&&fs.existsSync(f))neu[id]=old[id];
    else{const q=await (await post(`/audio_query?speaker=${SPK}&text=${encodeURIComponent(full)}`)).json();
      q.speedScale=1.0;q.prePhonemeLength=.05;q.postPhonemeLength=.1;
      const seg=c.split('|'),cues=[];let tot=nm(q),acc=0;const ns=[];for(const s of seg){const t=say(s);ns.push(t?nm(await (await post(`/audio_query?speaker=${SPK}&text=${encodeURIComponent(t)}`)).json()):0);}
      const sum=ns.reduce((a,b)=>a+b,0)||1;for(let k=0;k<seg.length-1;k++){acc+=ns[k];cues.push(+Math.max(0,at(q,Math.round(acc*tot/sum))-.05).toFixed(2));}
      if(!old[id]||old[id][4]!==full||!fs.existsSync(f)){const w=Buffer.from(await (await post(`/synthesis?speaker=${SPK}`,JSON.stringify(q))).arrayBuffer()),tmp=`/tmp/vxp_${process.pid}_${u}_${id}.wav`;fs.writeFileSync(tmp,w);
        await run('ffmpeg',['-y','-loglevel','error','-i',tmp,'-ac','1','-ar','24000','-b:a','40k',f]);fs.unlinkSync(tmp);made++;}
      neu[id]=[sig,+(sec(q)+.1).toFixed(2),cues,q.kana||'',full];}
    T.D[j]=neu[id][1];T.Q[j]=neu[id][2];T.H[j]=neu[id][0];if(++n%50===0)console.log(u,n,'/',all);}};
  await Promise.all([work(),work()]);
  for(const f of fs.readdirSync(dir))if(f.endsWith('.mp3')&&!neu[f.slice(0,-4)])fs.unlinkSync(dir+'/'+f);
  const so={};Object.keys(neu).sort().forEach(k=>so[k]=neu[k]);
  fs.writeFileSync(mf,JSON.stringify(so));fs.writeFileSync(dir+'/t.js',`VXP.TM[${JSON.stringify(u)}]=${JSON.stringify(TM)};\nVXP.mount(${JSON.stringify(u)});\n`);
  console.log(u,'字幕',all,'新しい音声',made,'合計',(Object.values(neu).reduce((a,b)=>a+b[1],0)/60).toFixed(1)+'分');
}})();
