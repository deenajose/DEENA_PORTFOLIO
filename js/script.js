const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover)').matches;

/* ---------- data ---------- */
/* ---------- links: edit here ---------- */
const GH='https://github.com/deenajose';
const PORTFOLIO=location.origin.startsWith('http')?location.origin+location.pathname:'#home'; // replace with your live site URL if you like
const PROJ = {
  "python-flask-intern": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Experience%20Certificate(Deena)%20CRUDOPS.pdf",
  "flutter-developer-intern": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Certificate%20of%20Internship%20Pacelab.pdf"
};
const REPO = "https://github.com/repos";      // exact repo URLs, e.g. REPO["AskMyDocs"]="https://github.com/deenajose/AskMyDocs"
const CERT_URL = {
  "deloitte-data-analytics": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Deloitte%20Data%20Analytics.pdf",
  "tata-data-visualisation": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Tata_Data_Visualization.pdf",
  "kaggle-python": "https://github.com/deenajose/CERTIFICATIONS/blob/main/KAGGLE-Python.png",
  "claude-code-in-action": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Claude%20code%20in%20action%20badge.jpeg",
  "one-million-prompters": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Certificate%20of%20completion%20dubai%20ai.pdf",
  "infosys-ml-foundation": "https://github.com/deenajose/CERTIFICATIONS/blob/main/INFOSYS%20CERTIFICATE%20OF%20ACHIEVEMENT.pdf",
  "mibiz-cyber-forensics": "https://github.com/deenajose/CERTIFICATIONS/blob/main/DEENA%20JOSE%20MIBIZ.pdf",
  "tathva-full-stack-development": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Tathva%20full%20stack%20development.pdf",
  "infosys-ml-python": "https://github.com/deenajose/CERTIFICATIONS/blob/main/Deena%20Jose%20Springboard%20Course%20Completion.pdf",
};  // online certificate links, e.g.  // online certificate links, e.g. CERT_URL["deloitte-data-analytics"]="https://..."
const KW=["forecast","copilot","askmydocs","scam","intrusion","echo","spare","loan","flight","olist","rice","campus"];
const repo=(t,i)=>REPO[t]||`${GH}?tab=repositories&q=${KW[i]}`;

const SK=[["Py","Python",0],["Sq","SQL",0],["Jv","Java",0],["C","C",0],["Pd","Pandas",4],["Np","NumPy",4],["Sk","Scikit-learn",1],["Xg","XGBoost",1],["Tf","TensorFlow",1],["Ke","Keras",1],["Fa","FastAPI",2],["Fl","Flask",2],["St","Streamlit",2],["Re","REST APIs",2],["Rg","RAG",3],["Ch","ChromaDB",3],["Gm","Gemini API",3],["Em","Sentence Transformers",3],["Pb","Power BI",4],["Tb","Tableau",4],["Xl","Excel",4],["Mp","Matplotlib",4],["Sb","Seaborn",4],["Gi","Git & GitHub",5],["Wb","HTML CSS JS",5],["Fu","Flutter",5],["Ju","Jupyter",5],["Vs","VS Code",5]];
const PR=[["AI Demand Forecasting","XGBoost · FastAPI · Streamlit","12.44% MAPE","XGBoost model trained on 913,000 records with lag, rolling-average and calendar features on a time-based split, served through a FastAPI REST API and a Streamlit dashboard."],
["Customer Support Copilot","NLP · RAG · Classification","Tickets + RAG","Classifies support tickets and drafts answers from a knowledge base using retrieval-augmented generation, built as an end-to-end AI assistant."],
["AskMyDocs","RAG · ChromaDB","PDF Q&A","PDF question answering with retrieval-augmented generation, vector search and source citations."],
["AI Scam & Fraud Detector","NLP · Gemini","98.35%","TF-IDF and Logistic Regression classifier combined with URL analysis, custom risk scoring and Gemini-based analysis to flag scams."],
["Intrusion Detection","Random Forest · Cybersecurity","99.5%","Random Forest detector trained on CIC-IDS2017, with 99.5% accuracy on unseen test data."],
["EchoCare Voice Cloning","Zero-shot TTS · ECAPA-TDNN","No retraining","Zero-shot voice cloning for speech-impaired patients using speaker embeddings, emotion detection and speech synthesis."],
["Spare Parts Forecasting","Pandas · Scikit-learn","28,500 records","DataMites project for NewX Services: cleaned about 28,500 vehicle service records and compared forecasting models for just-in-time spare parts inventory."],
["Home Loan Default","EDA · Classification","ROC-AUC","Home Credit analysis finding default-risk drivers through EDA and feature engineering, handling class imbalance and missing values."],
["Flight Price Prediction","Regression · Scikit-learn","Best model","Analysed flight fare data and compared regression models to choose the best price predictor for production."],
["Olist Delivery Analytics","SQL · Python · Power BI","Dashboard","E-commerce delivery and customer review analytics on the Olist dataset, from SQL to Python analysis and a Power BI dashboard."],
["Rice Leaf Disease Detection","CNN · TensorFlow","Transfer learning","Deep learning-based rice leaf disease detection using CNN, transfer learning and image augmentation."],
["Campus Navigation","HTML · CSS · JavaScript","Web app","Web app for finding departments, blocks, staff cabins and routes around campus."]];
const D='assets/certificates/',CE=[["Claude Code in Action","Anthropic · Nov 2026","claude-code-in-action"],["One Million Prompters","Dubai Future Foundation · Dec 2026","one-million-prompters"],["Data Analytics Job Simulation","Deloitte · Forage · Dec 2026","deloitte-data-analytics"],["Data Visualisation","Tata · Forage · Dec 2026","tata-data-visualisation"],["Python","Kaggle · Dec 2026","kaggle-python"],["Explore Machine Learning using Python","Infosys Springboard · Jun 2025","infosys-ml-python"],["Machine Learning Foundation","Infosys Springboard · Jun 2025","infosys-ml-foundation"],,["Full Stack Web Development","NIT","nit-full-stack"],["Cyber Forensics","MIBIZ Cyber Forensics Laboratory · Feb 2024","mibiz-cyber-forensics"],["Get Started with Data Analytics","Microsoft Learn","microsoft-data-analytics"],["Internet of Things (IoT)","Crinnolabs","crinnolabs-iot"]];
const n2=i=>String(i+1).padStart(2,'0');
$('#pr').innerHTML=PR.map(([t,g,m,d],i)=>`<div class="pr"><div class="prh"><button class="ph" aria-expanded="false"><em class="n">${n2(i)}</em><h3>${t}</h3><span class="tg">${g}</span><u>+</u></button><a class="gl" href="${repo(t,i)}" target="_blank" rel="noopener" aria-label="Open ${t} on GitHub">↗</a></div><div class="pb"><div><div><p>${d}</p><a href="${repo(t,i)}" target="_blank" rel="noopener">View on GitHub ↗</a></div><strong class="gt">${m}</strong></div></div></div>`).join('');
$('#ce').innerHTML=CE.map(([t,s,f],i)=>`<a href="${CERT_URL[f]||D+f+'.pdf'}" target="_blank" rel="noopener"><em>${n2(i)}</em><b>${t}</b><span>${s}</span><u>↗</u></a>`).join('');
const toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)};
$$('#ce a').forEach(a=>{if(location.protocol==='file:'||new URL(a.href).origin!==location.origin)return;
  fetch(a.href,{method:'HEAD'}).then(r=>{if(!r.ok)throw 0}).catch(()=>{console.warn('Missing certificate file:',a.getAttribute('href'));a.addEventListener('click',e=>{e.preventDefault();toast('Certificate file not added yet')})})});
$('#t1').innerHTML=[..."DATA SCIENCE|MACHINE LEARNING|GENERATIVE AI|RAG|FASTAPI|FORECASTING|NLP|DEEP LEARNING".split('|'),..."DATA SCIENCE|MACHINE LEARNING|GENERATIVE AI|RAG|FASTAPI|FORECASTING|NLP|DEEP LEARNING".split('|')].map(t=>`<span>${t.toLowerCase()}</span><i>✦</i>`).join('');
$$('.pr').forEach(p=>$('.ph',p).addEventListener('click',()=>{const o=!p.classList.contains('open');$$('.pr').forEach(x=>{x.classList.remove('open');$('.ph',x).setAttribute('aria-expanded','false')});if(o){p.classList.add('open');$('.ph',p).setAttribute('aria-expanded','true')}}));

/* ---------- loader: name is sketched, then painted ---------- */
(function(){const ld=$('#ld'),pc=$('#pc');
  ['s1','s2'].forEach(k=>{const s=document.createElement('div');s.className='strips '+k;s.innerHTML=Array.from({length:9},(_,n)=>`<i style="--k:${n}"></i>`).join('');ld.prepend(s)});
  $$('.sk tspan').forEach((t,i)=>t.style.setProperty('--i',i));
  const done=()=>{ld.classList.add('done');setTimeout(()=>document.body.classList.remove('ld'),550);setTimeout(()=>ld.remove(),2600)};
  if(rm)return done();
  const go=()=>{ld.classList.add('go');let n=0;const t=setInterval(()=>{n+=Math.ceil(Math.random()*3);if(n>=100){n=100;clearInterval(t);setTimeout(()=>blast(done),350)}pc.textContent=n;ld.style.setProperty('--w',n+'%')},50)};
  Promise.race([document.fonts.load('170px Anton'),new Promise(r=>setTimeout(r,1500))]).then(go);
})();

/* ---------- reveal, counters ---------- */
['.lb','.sec h2','.stmt','.glob','.pr','.tl-i','.ce a','.term','.fit','.ab > *','.row','form'].forEach(s=>$$(s).forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%6)*.07+'s'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,end=+el.dataset.count,t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});$$('[data-count]').forEach(el=>cio.observe(el));

/* ---------- typing role ---------- */
const roles=['Data Scientist','AI Engineer','ML Engineer','Backend Developer','RAG Builder'],rE=$('#role');let ri=0,ci=0,dl=false;
(function ty(){const w=roles[ri];rE.textContent=w.slice(0,ci);if(!dl&&ci===w.length){dl=true;return setTimeout(ty,1400)}if(dl&&ci===0){dl=false;ri=(ri+1)%roles.length}ci+=dl?-1:1;setTimeout(ty,dl?40:80)})();

/* ---------- statement words ---------- */
const stmt=$('#stmt');(function sp(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);const s=document.createElement('span');s.className='w';s.textContent=w;f.append(s)});c.replaceWith(f)}else sp(c)})})(stmt);
const words=$$('.w',stmt),bar=$('#bar'),tl=$('#tl');
function onScroll(){const h=document.documentElement,y=scrollY;bar.style.width=y/(h.scrollHeight-innerHeight)*100+'%';
  const r=stmt.getBoundingClientRect(),p=rm?1:Math.min(Math.max((innerHeight*.8-r.top)/r.height,0),1);words.forEach((w,i)=>w.classList.toggle('on',i<p*words.length));
  const t=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.min(Math.max((innerHeight*.7-t.top)/t.height,0),1))}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- menu, copy, form ---------- */
const ov=$('#ov'),mb=$('#mb');mb.onclick=()=>{const o=ov.classList.toggle('open');mb.textContent=o?'Close':'Menu'};
$$('a',ov).forEach(a=>a.onclick=()=>{ov.classList.remove('open');mb.textContent='Menu'});
$$('[data-copy]').forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);toast('Copied!')});
$('#f').addEventListener('submit',e=>{e.preventDefault();const f=e.target;location.href=`mailto:deenajoseph28@gmail.com?subject=${encodeURIComponent('Portfolio message from '+f.n.value)}&body=${encodeURIComponent(f.m.value+'\n\n'+f.n.value+' ('+f.e.value+')')}`});
$$('.dark').forEach(el=>el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--sx',e.clientX-r.left+'px');el.style.setProperty('--sy',e.clientY-r.top+'px')}));

/* ---------- desktop effects ---------- */
if(!rm){
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
  const scr=el=>{const t=el.dataset.t||(el.dataset.t=el.textContent);let i=0;clearInterval(el._i);el._i=setInterval(()=>{el.textContent=[...t].map((c,k)=>c===' '||k<i?c:chars[Math.random()*chars.length|0]).join('');if(i++>=t.length){clearInterval(el._i);el.textContent=t}},28)};
  $$('.links a,.ov a,.ph h3,.ce b').forEach(el=>el.addEventListener('mouseenter',()=>scr(el)));
}
if(!rm&&fine){
  const cur=$('#cur'),ring=$('#ring');let mx=0,my=0,cx=0,cy=0,rx=0,ry=0;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  (function l(){cx+=(mx-cx)*.25;cy+=(my-cy)*.25;rx+=(mx-rx)*.09;ry+=(my-ry)*.09;cur.style.transform=`translate(${cx}px,${cy}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(l)})();
  $$('a,button,input,textarea').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
  $$('.pr .ph').forEach(el=>{el.addEventListener('mouseenter',()=>{cur.classList.add('view');cur.textContent='OPEN'});el.addEventListener('mouseleave',()=>{cur.classList.remove('view');cur.textContent=''})});
  addEventListener('click',e=>{const d=document.createElement('div');d.className='rip';d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';document.body.append(d);setTimeout(()=>d.remove(),700)});
  const hero=$('#home'),me=$('#fig'),gi=$('.giant'),chips=$$('.chip');const dp=[30,-24,18,-34];
  hero.addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;me.style.translate=`${nx*-18}px ${ny*-8}px`;gi.style.translate=`${nx*40}px ${ny*20}px`;chips.forEach((c,i)=>c.style.translate=`${nx*dp[i]}px ${ny*dp[i]}px`)});
  $$('.mag,.menu,.logo').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.3}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener('mouseleave',()=>b.style.translate='')});
}

/* ---------- live code editor ---------- */
(function(){
  const TXT=`class Deena:
    role   = ["Data Scientist", "AI Engineer"]
    stack  = ["Python", "SQL", "FastAPI", "RAG"]
    based  = "Kannur, Kerala"
    speaks = ["English", "Malayalam", "Hindi", "Korean"]

    def build(self, idea):
        data  = clean(idea)
        model = train(data)
        return deploy(model)

me = Deena()
me.build("something great")  # hire me?`;
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const hl=s=>esc(s).replace(/("[^"]*")|(#.*)|\b(class|def|return|self)\b|\b(Deena|build|clean|train|deploy)\b/g,(m,a,b,c,d)=>a?`<span class="s">${m}</span>`:b?`<span class="c">${m}</span>`:c?`<span class="k">${m}</span>`:`<span class="f">${m}</span>`);
  const el=$('#code'),term=$('.term');let i=0,started=false;
  const run=()=>{i+=rm?TXT.length:1;el.innerHTML=hl(TXT.slice(0,i))+(i<TXT.length?'<i class="caret"></i>':'');if(i<TXT.length)setTimeout(run,TXT[i]==='\n'?160:22)};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!started){started=true;run();o.disconnect()}},{threshold:.3}).observe(term);
  if(!rm&&fine){term.addEventListener('mousemove',e=>{const r=term.getBoundingClientRect();term.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg)`});term.addEventListener('mouseleave',()=>term.style.transform='')}
})();

/* ---------- 3D skill globe ---------- */
(function(){
  const g=$('#sk'),N=SK.length;
  const P=SK.map((s,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.399963,e=document.createElement('span');e.className='gw c'+s[2];e.textContent=s[1];g.append(e);return{x:Math.cos(t)*r,y,z:Math.sin(t)*r,e}});
  let tx=0,ty=0,hov=false,vis=true;
  g.addEventListener('mousemove',e=>{const r=g.getBoundingClientRect();ty=((e.clientX-r.left)/r.width-.5)*.03;tx=((e.clientY-r.top)/r.height-.5)*.03});
  g.addEventListener('mouseleave',()=>{tx=ty=0});
  g.addEventListener('mouseover',e=>hov=e.target.classList.contains('gw'));g.addEventListener('mouseout',()=>hov=false);
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(g);
  function draw(){const R=g.offsetWidth*.4;P.forEach(p=>{const s=(p.z+2.2)/3.2;p.e.style.transform=`translate(-50%,-50%) translate3d(${p.x*R}px,${p.y*R*.9}px,0) scale(${s})`;p.e.style.opacity=.25+.75*(p.z+1)/2;p.e.style.zIndex=Math.round(p.z*100)+100})}
  (function f(){if(!rm)requestAnimationFrame(f);if(!vis||hov)return;const ay=.004+ty,ax=tx,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax);
    P.forEach(p=>{let x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy,y=p.y*cx-z*sx;z=p.y*sx+z*cx;const l=Math.hypot(x,y,z);p.x=x/l;p.y=y/l;p.z=z/l});draw()})();
})();

/* ---------- training card ---------- */
(function(){const f=$('.fit'),ep=$('#ep'),ac=$('#ac');
  new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const t0=performance.now();
    (function s(t){const p=Math.min((t-t0)/2400,1),q=1-Math.pow(1-p,3);ep.textContent=Math.round(50*p);ac.textContent=(98.35*q).toFixed(2);if(p<1)requestAnimationFrame(s)})(t0)},{threshold:.6}).observe(f)})();

/* ---------- connect bubble ---------- */
(function(){const b=$('#bub'),btn=$('.bb',b);let t;
  $('#pf').href=PORTFOLIO;$('#pf').target='_blank';$('#pf').rel='noopener';
  const set=o=>{b.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
  btn.onclick=()=>set(!b.classList.contains('open'));
  if(fine){b.addEventListener('mouseenter',()=>{clearTimeout(t);set(true)});b.addEventListener('mouseleave',()=>{t=setTimeout(()=>set(false),250)})}
  document.addEventListener('click',e=>{if(!b.contains(e.target))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();

/* ---------- DJ greeting ---------- */
(function(){const lg=$('.logo'),hi=$('#hi');let t;
  const say=()=>{hi.classList.add('show');lg.classList.remove('wave');void lg.offsetWidth;lg.classList.add('wave');clearTimeout(t);t=setTimeout(()=>hi.classList.remove('show'),3200)};
  lg.addEventListener('click',say);lg.addEventListener('mouseenter',say);lg.addEventListener('touchstart',say,{passive:true});
})();

/* ---------- new effects ---------- */
$$('.dark').forEach(el=>{el.classList.add('cp');io.observe(el)});   /* dark sections open like a curtain */
if(!rm){
  /* ticker speeds up, skews and reverses with scroll velocity */
  const tk=$('.tk'),an=$('.tk div').getAnimations()[0];let ly=scrollY,v=0;
  (function f(){const d=scrollY-ly;ly=scrollY;v+=(d-v)*.08;if(an)an.playbackRate=1+Math.max(-6,Math.min(6,v*.35));tk.style.transform=`rotate(-1.2deg) skewX(${Math.max(-8,Math.min(8,-v*.25))}deg)`;requestAnimationFrame(f)})();
  /* flashlight: burgundy fill appears under the cursor inside the giant name */
  if(fine){const gi=$('.giant');$('#home').addEventListener('mousemove',e=>{const r=gi.getBoundingClientRect();gi.style.setProperty('--mx',e.clientX-r.left+'px');gi.style.setProperty('--my',e.clientY-r.top+'px')})}
}

/* name -> purple glow network blast */
function blast(done){
  const ld=$('#ld'),cv=document.createElement('canvas');cv.id='bl';ld.append(cv);
  let fired=false;const fire=()=>{if(!fired){fired=true;done()}};
  setTimeout(()=>{cv.remove();fire()},3000);          /* safety: never stay stuck */
  try{
    const W=cv.width=innerWidth,H=cv.height=innerHeight,g=cv.getContext('2d'),r=$('.sk').getBoundingClientRect(),s=r.width/1000;
    g.font=`400 ${170*s}px Anton`;g.textAlign='center';g.fillStyle='#000';
    if('letterSpacing' in g)g.letterSpacing=`${.03*170*s}px`;
    g.fillText('DEENA JOSE',r.left+r.width/2,r.top+180*s);           /* sample the real letter pixels */
    const px=g.getImageData(0,0,W,H).data,step=Math.max(4,Math.round(5*s)),cx=r.left+r.width/2,cy=r.top+r.height/2,P=[];
    for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step)if(px[(y*W+x)*4+3]>128){
      const a=Math.atan2(y-cy,x-cx)+(Math.random()-.5),v=1.5+Math.random()*6;
      P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v})}
    g.clearRect(0,0,W,H);ld.classList.add('bl');
    const gap=Math.max(1,Math.ceil(P.length/240)),nodes=P.filter((_,i)=>i%gap===0);   /* about 240 glowing nodes */
    const sp=document.createElement('canvas');sp.width=sp.height=32;const sg=sp.getContext('2d'),gr=sg.createRadialGradient(16,16,0,16,16,16);
    gr.addColorStop(0,'#fff');gr.addColorStop(.25,'#ffb8af');gr.addColorStop(.6,'#f7555577');gr.addColorStop(1,'#a855f700');
    sg.fillStyle=gr;sg.fillRect(0,0,32,32);                           /* pre-drawn glow, no slow blur */
    const t0=performance.now();let last=t0;
    (function f(now){
      const e=now-t0,dt=Math.min((now-last)/16.7,3),al=Math.max(0,1-e/1500),fr=Math.pow(.965,dt);last=now;
      g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
      g.globalAlpha=al*.9;g.fillStyle='#ff7878';
      P.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=fr;p.vy*=fr;g.fillRect(p.x,p.y,2.5,2.5)});
      g.lineWidth=1;g.strokeStyle='#ff6464';
      for(let i=0;i<nodes.length;i++){const a=nodes[i];
        for(let j=i+1;j<nodes.length;j++){const b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;
          if(d2<4900){g.globalAlpha=al*(1-d2/4900)*.6;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}}
      g.globalAlpha=al;nodes.forEach(a=>g.drawImage(sp,a.x-8,a.y-8,16,16));
      if(e>800)fire();                         /* page strips start opening while particles fade */
      if(e<1500)requestAnimationFrame(f);else cv.remove();
    })(t0);
  }catch(err){console.warn(err);cv.remove();fire()}
}
/* hero photo: blurry pixels -> sharp reveal, then left shadow + scan (self-contained) */
(function(){
  const im=$('.me');if(!im)return;
  const f=$('#fig'),host=im.offsetParent||im.parentElement,steps=[56,38,26,17,11,7,4,2];
  const cv=$('#pix')||document.createElement('canvas');cv.id='pix';host.append(cv);
  im.style.opacity='0';im.style.animation='none';im.style.transition='opacity .7s ease';
  cv.style.cssText='position:absolute;z-index:3;pointer-events:none;transition:opacity .6s;-webkit-mask-image:linear-gradient(#000 85%,transparent);mask-image:linear-gradient(#000 85%,transparent)';
  const t=document.createElement('canvas'),tg=t.getContext('2d'),g=cv.getContext('2d');
  let W,H,dw,dh,dx,dy,shown=false;
  const size=()=>{W=cv.width=im.offsetWidth;H=cv.height=im.offsetHeight;const s=Math.min(W/im.naturalWidth,H/im.naturalHeight);
    dw=im.naturalWidth*s;dh=im.naturalHeight*s;dx=(W-dw)/2;dy=H-dh;
    cv.style.left=im.offsetLeft+'px';cv.style.top=im.offsetTop+'px';cv.style.width=W+'px';cv.style.height=H+'px'};
  const draw=p=>{t.width=Math.max(1,Math.round(dw/p));t.height=Math.max(1,Math.round(dh/p));tg.drawImage(im,0,0,t.width,t.height);
    g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,t.width,t.height,dx,dy,dw,dh)};
  const reveal=()=>{if(shown)return;shown=true;im.style.opacity='1';cv.style.opacity='0';f&&f.classList.add('ready');setTimeout(()=>cv.remove(),800)};
const DUR=1000;   /* total time of the pixel stage in milliseconds */
const play=()=>{size();if(rm)return reveal();const t0=performance.now();let last=0;
  (function s(now){const k=Math.min((now-t0)/DUR,1),p=Math.max(2,Math.round(2+62*Math.pow(1-k,2.2)));
    if(p!==last){last=p;draw(p)}
    if(k<1)requestAnimationFrame(s);else reveal()})(t0)};
  const ready=()=>{size();draw(56);const w=setInterval(()=>{if(!document.body.classList.contains('ld')){clearInterval(w);play()}},80)};
  im.complete&&im.naturalWidth?ready():im.addEventListener('load',ready);
  setTimeout(reveal,12000);   /* safety: photo always appears */
})();