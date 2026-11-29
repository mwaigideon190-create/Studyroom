const $=s=>document.querySelector(s),v=i=>$("#"+i).value.trim(),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
let T=null;try{T=localStorage.getItem("sr_t")}catch(e){}
let DV="";try{DV=localStorage.getItem("sr_d")||"";if(!DV){DV=(self.crypto&&crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());localStorage.setItem("sr_d",DV)}}catch(e){DV=DV||String(Math.random()).slice(2)}
let X={role:"stu"},S={tab:"home",cat:"All",q:""},P=LS("sr_p",{}),ME,CT={units:[]},FL=[],HT,AH=[],Q,C,dbt;
const SP=()=>{try{localStorage.setItem("sr_p",JSON.stringify(P))}catch(e){}},day=()=>new Date().toISOString().slice(0,10);
const IC={Notes:"📘","Past papers":"📄",CATs:"📝",Exams:"🎓",Quizzes:"✅"},TC={Notes:"--a4","Past papers":"--a2",CATs:"--a3",Exams:"--pr",Quizzes:"--a1"};
const uc=c=>["--a1","--a4","--a2","--a3"][[...c].reduce((a,x)=>a+x.charCodeAt(0),0)%4],UNIS=["Egerton University","University of Nairobi","Kenyatta University","JKUAT","Moi University","Other"];
const shuf=a=>[...a].sort(()=>Math.random()-.5),nz=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
async function api(p,b){const r=await fetch("/api/"+p,{method:b===undefined?"GET":"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+(T||"")},body:b===undefined?undefined:JSON.stringify(b)});
const d=await r.json().catch(()=>({}));if(r.status==401&&T){out(1);throw new Error("Please log in again.")}if(!r.ok)throw new Error(d.error||"Something went wrong.");return d}
const er=m=>{const e=$("#er");if(e)e.textContent=m||""};
async function run(f,b){er();if(b)b.disabled=true;try{await f()}catch(e){er(e.message);if(b)b.disabled=false}}
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),1800)}
function theme(m){try{localStorage.setItem("th",m)}catch(e){}m=="auto"?document.documentElement.removeAttribute("data-theme"):document.documentElement.dataset.theme=m}
let TH="light";try{TH=localStorage.getItem("th")||"light"}catch(e){}theme(TH);
const TABS={stu:[["home","🏠","Home"],["dl","⬇️","Downloads"],["search","🔍","Search"],["course","🎓","My course"],["me","👤","Profile"]],aff:[["home","🏠","Home"],["help","💬","Help"],["me","👤","Profile"]]};
function R(x,m){clearInterval(HT);$("#app").innerHTML=`<div class="wrap${m?" pn":""}"><div class="page${m?"":" pad"}">${x}</div></div>`;scrollTo(0,0);const n=$("#nav");n.hidden=!m;if(m)n.innerHTML=TABS[m].map(t=>`<button class="${S.tab==t[0]?"on":""}" data-t="${t[0]}"><span>${t[1]}</span>${t[2]}</button>`).join("");$("#fab").hidden=m!="stu";
document.querySelectorAll("video").forEach(x=>{x.muted=true;matchMedia("(prefers-reduced-motion:reduce)").matches?x.pause():x.play().catch(()=>{})});
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)})(t0)});
const cd=$("#cd");if(cd)HT=setInterval(()=>{let s=Math.max(0,Math.floor((ME.next-Date.now())/1e3));cd.textContent=`${Math.floor(s/86400)}d ${Math.floor(s%86400/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`},1e3)}
const back=f=>`<p style="margin:0 0 10px"><a href="#" onclick="${f};return false" style="color:var(--mu);text-decoration:none">‹ Back</a></p>`;
function out(skip){if(T&&!skip)api("logout",{}).catch(()=>{});try{localStorage.removeItem("sr_t")}catch(e){}T=null;ME=null;X={role:"stu"};S.tab="home";splash()}
const LOGO=`<svg width="74" height="74" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="color:var(--pr)"><path d="M12 2a5.5 5.5 0 0 0-5.5 5.5c0 3.6 5.5 8.5 5.5 8.5s5.5-4.9 5.5-8.5A5.5 5.5 0 0 0 12 2z"/><path d="M12 5.5v4M10 7.5h4"/><path d="M3 15c3 0 6 .5 9 3 3-2.5 6-3 9-3v5c-3 0-6 .5-9 3-3-2.5-6-3-9-3z"/></svg>`;
function splash(){R(`<div class="splash">${LOGO}<h1 style="font-size:40px">Studyroom</h1><p>Past papers, notes and quizzes for first years</p></div><button class="pb" onclick="signup()">Create Account</button><button class="pb o" onclick="login()">Log In</button>`)}
const seg=f=>`<div class="seg"><button id="b1" class="${X.role=="stu"?"on":""}" onclick="${f}('stu')">Reading account</button><button id="b2" class="${X.role=="aff"?"on":""}" onclick="${f}('aff')">Affiliate account</button></div>`;
function setRole(r){X.role=r;$("#b1").classList.toggle("on",r=="stu");$("#b2").classList.toggle("on",r=="aff");const w=$("#rfw");if(w)w.style.display=r=="stu"?"":"none"}
function signup(){R(`${back(ME?"boot()":"splash()")}<h2>Create Account</h2>${seg("setRole")}${ME&&X.role=="aff"?`<div class="note">Use a different email from your reading account.</div>`:""}<div class="f"><label>Mobile number (M-Pesa)</label><input id="ph" type="tel" placeholder="07XX XXX XXX"></div>
<div class="f"><label>Email</label><input id="em" type="email" placeholder="Enter your email"></div><div class="f"><label>Password</label><input id="pw" type="password" placeholder="Create a password (6+ characters)"></div>
<div class="f" id="rfw" ${X.role=="aff"?'style="display:none"':""}><label>Referral code (optional)</label><input id="rf" placeholder="1STUI00001"></div><p id="er" class="er"></p>
<button class="pb" onclick="run(doSignup,this)">Sign Up</button><button class="pb o" onclick="login()">I already have an account</button>`)}
async function doSignup(){const d=await api("signup",{dev:DV,role:X.role,phone:v("ph"),email:v("em"),password:v("pw"),ref:X.role=="stu"?v("rf"):""});T=d.token;try{localStorage.setItem("sr_t",T)}catch(e){}boot()}
function login(){R(`${back("splash()")}<h2>Log In</h2>${seg("setRole")}<div class="f"><label>Email</label><input id="em" type="email" placeholder="Enter your email"></div><div class="f"><label>Password</label><input id="pw" type="password" placeholder="Your password"></div>
<p id="er" class="er"></p><button class="pb" onclick="run(doLogin,this)">Log In</button><button class="pb o" onclick="signup()">Create Account</button>`)}
async function doLogin(){const d=await api("login",{dev:DV,role:X.role,email:v("em"),password:v("pw")});T=d.token;try{localStorage.setItem("sr_t",T)}catch(e){}boot()}
// ---- data helpers
const streak=()=>{let n=0,d=new Date();const ds=P.days||[];while(ds.includes(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1)}return n},mins=()=>Math.round((P.mins||{})[day()]||0);
function track(){P.days=P.days||[];if(!P.days.includes(day()))P.days=[...P.days,day()].slice(-60);SP()}
setInterval(()=>{if(document.visibilityState=="visible"&&T&&ME&&ME.role=="stu"){P.mins=P.mins||{};P.mins[day()]=(P.mins[day()]||0)+.25;SP()}},15000);
async function loadCT(){try{CT=await api("content")}catch(e){CT={}}CT.units=CT.units||[];mergeCU();FL=(CT.files||[]).map((f,i)=>({i,id:String(f.id),u:f.unit,t:f.type,n:f.title,p:f.pages||0,d:f.description||"",f:f.id}))}
const sv=f=>(P.sv||[]).includes(f.id),pc=u=>{const fs=FL.filter(f=>f.u==u.code);return fs.length?Math.round(fs.filter(f=>(P.op||[]).includes(f.id)).length/fs.length*100):0};
const GR=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"};
function nextEv(){const n=new Date();n.setHours(0,0,0,0);return(CT.events||[]).map(e=>({title:e.title,date:e.date,d:Math.round((new Date(e.date)-n)/864e5)})).filter(e=>e.d>=0).sort((a,b)=>a.d-b.d)}
const LM=[["m1","💡","Study techniques"],["m2","➗","Formula sheets"],["m3","🗓️","Exam timetables"],["m4","🧾","Marking guides"],["m5","🎥","Video lessons"],["m6","💼","Career guides"]];
const MP={m1:"Teach me 5 effective study techniques for university exams. Keep it short.",m2:"Give me a quick formula and key-points sheet for my units.",m5:"Suggest good free video lessons or YouTube channels for my units.",m6:"Give me practical career guidance for my course."};
const EARN=`<div class="earn" data-act="earn"><span class="coin" style="left:8%">🪙</span><span class="coin" style="left:30%;animation-delay:1.1s">💰</span><span class="coin" style="left:70%;animation-delay:.6s">🪙</span><span class="coin" style="left:90%;animation-delay:1.8s">💵</span><div style="position:relative"><div style="font-size:13px;opacity:.9">Become an affiliate</div><div class="big">Earn money by affiliating</div><div style="margin:4px 0 12px">KES <b data-n="35">0</b> for every student who joins with your code. Paid every Saturday.</div><span class="earnbtn">Start earning →</span></div></div>`;
const stat=(n,l)=>`<div><b data-n="${n}">0</b>${l}</div>`,EMPTY=(i,t,d)=>`<div class="card" style="text-align:center"><div style="font-size:40px">${i}</div><b>${t}</b><p class="mu">${d}</p></div>`;
const HERO=(sub,st)=>`<div class="hero2"><video class="vbg" src="hero.mp4" poster="hero.jpg" autoplay muted loop playsinline preload="auto" disablepictureinpicture></video><div class="hd"><div><div class="mu">${GR()}${sub?" · "+esc(sub):""}</div><h1>Studyroom</h1></div><div class="av" data-t="me">${esc((ME.email||"?")[0].toUpperCase())}</div></div><div class="stats">${st}</div></div>`;
// ---- search
function lev(a,b){const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]==b[j-1]?0:1));p=t}}return m[b.length]}
function score(f,q){const n=nz(q);if(!n)return 0;const hay=f.n+" "+f.u+" "+f.t+" "+(f.d||""),h=nz(hay),words=hay.toLowerCase().match(/[a-z]+|\d+/g)||[];
if(/^\d+$/.test(n))return words.some(w=>/^\d+$/.test(w)&&w.startsWith(n))?3:0;if(h.includes(n))return 3;const t=q.toLowerCase().split(/\s+/).filter(Boolean);if(t.every(x=>h.includes(nz(x))))return 2;
return t.every(x=>{const y=nz(x);return y.length>3&&words.some(w=>lev(w,y)<=1)})?1:0}
function hl(s,q){try{const re=new RegExp(q.trim().split(/\s+/).filter(Boolean).map(x=>x.replace(/[^a-z0-9]/gi,"").split("").join("\\s*")).filter(Boolean).join("|"),"i");return esc(s).replace(re,m=>`<mark>${m}</mark>`)}catch(e){return esc(s)}}
const fileRow=(f,q,d)=>`<div class="row" data-open="${f.i}" style="animation-delay:${d*40}ms;cursor:pointer"><span class="ic">${IC[f.t]||"📄"}</span><div class="t"><b>${q?hl(f.n,q):esc(f.n)}</b><span class="tag" style="--c:var(${TC[f.t]||"--pr"})">${esc(f.t)}</span><span class="mu">${esc(f.u)}${f.p?" · "+f.p+" pages":""}</span>${f.d?`<span class="mu" style="display:block">${esc(f.d)}</span>`:""}</div><button class="dl ${sv(f)?"on":""}" data-i="${f.i}">${sv(f)?"✓ Saved":"⬇ Save"}</button></div>`;
function res(){const q=S.q.trim(),el=$("#res");if(!el)return;if(!q){el.innerHTML=`<p class="mu">Spacing, capital letters and small typos don’t matter. Type a unit code or just its number.</p>`;return}
const r=FL.map(f=>[score(f,q),f]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
el.innerHTML=`<p class="mu">${r.length} result${r.length==1?"":"s"} for “${esc(q)}”</p>`+(r.map((f,i)=>fileRow(f,q,i)).join("")||EMPTY("🔎","No match","Try fewer letters or ask the study assistant."))}
// ---- files
async function getFile(n){let r;try{r=await(await caches.open("sr")).match("/offline/"+n)}catch(e){}if(!r){r=await fetch("/api/file/"+encodeURIComponent(n),{headers:{Authorization:"Bearer "+T}});if(!r.ok)throw new Error("Could not open this file.")}return r.blob()}
async function openF(i){const f=FL[i];if(!f||!f.f)return toast("This file is not available yet.");try{const u=URL.createObjectURL(await getFile(f.f));if(!window.open(u,"_blank")){const a=document.createElement("a");a.href=u;a.download=f.n+".pdf";a.click()}P.op=P.op||[];if(!P.op.includes(f.id)){P.op.push(f.id);SP()}}catch(e){toast(e.message)}}
async function saveF(i){const f=FL[i];P.sv=P.sv||[];if(!f||!f.f)return toast("This file is not available yet.");if(sv(f)){P.sv=P.sv.filter(x=>x!=f.id);try{await(await caches.open("sr")).delete("/offline/"+f.f)}catch(e){}SP();return toast("Removed from downloads")}
try{const r=await fetch("/api/file/"+encodeURIComponent(f.f),{headers:{Authorization:"Bearer "+T}});if(!r.ok)throw 0;await(await caches.open("sr")).put("/offline/"+f.f,r);P.sv.push(f.id);SP();toast("Saved for offline")}catch(e){toast("Could not save this file.")}}
// ---- student views
const CIR={fc:'<span class="mf"></span>',quiz:'<span class="zap">⚡</span>',mm:'<span class="mm"><i></i><i></i><i></i><i></i></span>',rc:'<span class="rc"></span><span style="font-size:14px">🏁</span>'};
const tile=(i,t,d,a,c)=>`<div class="gm" data-act="${a}"><span class="ic">${i}</span><div><b>${t}</b><span class="mu">${d}</span></div><span class="cir">${CIR[c||a]}</span></div>`;
const unitRow=u=>`<div class="card" data-s="${esc(u.code)}" style="cursor:pointer"><div style="display:flex;justify-content:space-between"><b>${esc(u.code)}</b><span class="mu">${pc(u)}%</span></div><div class="mu">${esc(u.name)}</div><div class="bar"><i style="--w:${pc(u)}%;--c:var(${uc(u.code)})"></i></div></div>`;
const VS={
home(){const MY=P.my||[],my=CT.units.filter(u=>MY.includes(u.code)),oth=CT.units.filter(u=>!MY.includes(u.code)),cats=["All",...Object.keys(IC)],list=FL.filter(f=>S.cat=="All"||f.t==S.cat).slice(-6).reverse(),ev=nextEv()[0];
return HERO(P.uni||"",stat(streak(),"day streak")+stat((P.sv||[]).length,"saved files")+stat(mins(),"min today"))+`<button class="sb" data-t="search">🔍 Search notes, CATs, exams…</button>
${ev?`<div class="banner ar"><div><div class="mu">Next: ${esc(ev.title)}</div><b>${ev.d?ev.d+" day"+(ev.d==1?"":"s"):"Today"}</b></div><div style="font-size:34px">⏳</div></div>`:""}
${my.length?`<h3>My units <span class="lnk" data-act="units">Edit</span></h3><div class="cards am">${my.map((u,i)=>`<div class="k" data-s="${esc(u.code)}" style="--c:var(${uc(u.code)});animation-delay:${i*60}ms"><div class="th">📘</div><b>${esc(u.code)}</b><span class="mu">${esc(u.name)}</span><div class="bar"><i style="--w:${pc(u)}%;--c:var(${uc(u.code)})"></i></div></div>`).join("")}</div>`
:`<div class="card bx al"><b>Which units do you take?</b><p class="mu">Pick them to get CATs made from your topics. You can still browse everything.</p><button class="dl" data-act="units" style="background:var(--pr);color:var(--on);padding:12px 20px">${CT.units.length?"Pick my units":"Write my units"}</button></div>`}
<h3>Practice CAT for you</h3><div class="card" data-act="quiz" style="display:flex;gap:12px;align-items:center;cursor:pointer"><div class="orb" style="width:46px;height:46px"></div><div style="flex:1"><b>AI practice CAT</b><div class="mu">${my.length?"Made from "+my.map(u=>esc(u.code)).join(", "):"Pick units for a personal CAT"}</div></div><span class="dl">Start</span></div>
<h3>Learn &amp; play</h3>${tile("🃏","Flashcards","Key terms, tap to flip","fc")}${tile("⚡","CAT quiz","5 questions, instant marks","quiz")}${tile("🧩","Memory match","Match terms to meanings · Soon","soon","mm")}${tile("🏁","Formula race","Beat the clock · Soon","soon","rc")}
<h3>Categories</h3><div class="chips">${cats.map(c=>`<span class="chip ${S.cat==c?"on":""}" data-c="${c}">${c}</span>`).join("")}</div>
<h3>${S.cat=="All"?"Recently added":S.cat}</h3>${list.map((f,i)=>fileRow(f,"",i)).join("")||EMPTY("📚","No files yet","New material is added regularly.")}
<h3>Learning materials</h3><div class="chips">${LM.map((m,i)=>`<div class="lm" data-act="${m[0]}" style="--c:var(--a${i%4+1})"><span>${m[1]}</span><b>${m[2]}</b></div>`).join("")}</div>
${oth.length&&my.length?`<h3>Other units</h3>${oth.map(u=>`<div class="gm" data-s="${esc(u.code)}"><span class="ic">📗</span><div><b>${esc(u.code)}</b><span class="mu">${esc(u.name)}</span></div><span class="mu">›</span></div>`).join("")}`:""}`},
dl(){const l=FL.filter(sv);return`<h2>Downloads</h2><p class="mu">Saved files open without internet. ${l.length} saved.</p>${l.map((f,i)=>fileRow(f,"",i)).join("")||EMPTY("📭","Nothing saved yet","Tap Save on any file to read it offline.")}`},
search(){const sg=[...CT.units.slice(0,3).map(u=>u.code.replace(/\s/g,"")),"cat","exam"].filter((x,i,r)=>r.indexOf(x)==i);return`<h2>Search</h2><input class="sb" id="q" placeholder="Search a unit code, number or title" autocomplete="off" oninput="clearTimeout(dbt);dbt=setTimeout(()=>{S.q=this.value;res()},120)"><div class="chips" style="padding-top:2px">${sg.map(x=>`<span class="chip" data-q="${esc(x)}">${esc(x)}</span>`).join("")}</div><div id="res"></div>`},
course(){const MY=P.my||[],my=CT.units.filter(u=>MY.includes(u.code)),avg=my.length?Math.round(my.reduce((a,u)=>a+pc(u),0)/my.length):0,ev=nextEv();
return`<h2>My course</h2><div class="card bx an" data-act="course" style="display:flex;gap:14px;align-items:center;cursor:pointer"><div class="ring" style="--p:${avg}"><b>${avg}%</b></div><div><b>${esc(P.course||"Add your course")}</b><div class="mu">${esc(P.uni||"")}</div><div class="mu">${my.length} unit${my.length==1?"":"s"} picked · <span style="color:var(--pr);font-weight:700">Edit</span></div></div></div>
<h3>Units</h3>${my.map(unitRow).join("")||EMPTY("🎓","No units picked","Pick the units you take, or write your own with Edit.")}
${ev.length?`<h3>Key dates</h3><div class="card">${ev.map(e=>`<div class="sw"><span>${esc(e.title)}</span><b>${e.d?"in "+e.d+" day"+(e.d==1?"":"s"):"today"}</b></div>`).join("")}</div>`:""}`}};
function me(){const t=(()=>{try{return localStorage.getItem("th")||"light"}catch(e){return"light"}})();return`<h2>Profile</h2><div class="card"><b>${esc(ME.email)}</b><div class="mu">${esc(ME.phone)}${P.uni?" · "+esc(P.uni):""}</div></div>
${ME.role=="stu"?EARN:""}<h3>Appearance</h3><div class="seg">${["light","dark","auto"].map(m=>`<button class="${t==m?"on":""}" data-th="${m}">${m[0].toUpperCase()+m.slice(1)}</button>`).join("")}</div>
<h3>Sound</h3><div class="seg"><button class="${snd()?"on":""}" data-snd="1">On</button><button class="${snd()?"":"on"}" data-snd="0">Off</button></div>
${ME.role=="stu"?`<h3>Study</h3><div class="card" data-act="units" style="cursor:pointer"><b>My units</b><div class="mu">Change the units you take</div></div>`:""}<button class="pb o" onclick="out()">Log out</button>`}
VS.me=me;
// ---- affiliate views
const VA={home(){const d=ME;if(!d.approved)return HERO("Affiliate",stat(0,"students")+stat(d.bal,"KES waiting"))+`<div class="card bx"><b>Waiting for your affiliate code</b><p class="mu">Your request has reached the admin. Log in again later to see your code.</p></div>`;
return HERO("Affiliate",stat(d.refs.length,"students")+stat(d.bal,"KES waiting"))+`<div class="card bx al"><span class="mu">Your referral code</span><div class="big">${esc(d.code)}</div></div>
<div class="card"><span class="mu">Payout waiting</span><div class="big">KES ${d.bal}</div><p class="mu">Sent to ${esc(d.phone)} every Saturday at 6:00 AM. Time left: <b id="cd"></b></p></div>
<h3>Students you referred (${d.refs.length})</h3>${d.refs.map(r=>`<div class="row"><span style="flex:1">****${esc(r.p)}</span><b>+KES 35</b></div>`).join("")||`<p class="mu">None yet.</p>`}`},
help(){return`<h2>Help</h2><div class="f"><label>What is this about?</label><select id="ty"><option>Complaint about account affiliation</option><option>Complaint about affiliator account</option></select></div>
<div class="f"><label>Describe the problem</label><textarea id="ms" rows="4"></textarea></div><p id="er" class="er"></p><button class="pb" onclick="run(doHelp,this)">Send to admin</button>
${(ME.cl||[]).map(c=>`<div class="card"><b>${esc(c.type)}</b><p class="mu">${esc(c.msg)}</p><b>${esc(c.status)}</b></div>`).join("")}`},me};
async function doHelp(){await api("complaints",{type:v("ty"),msg:v("ms")});ME.cl=await api("complaints");view();toast("Sent. The admin has been told.")}
const VW={stu:VS,aff:VA};
async function go(t){S.tab=t;if(t=="help"&&ME.role=="aff"){try{ME.cl=await api("complaints")}catch(e){ME.cl=[]}}view()}
function view(){const m=ME.role;if(!VW[m][S.tab])S.tab="home";R(VW[m][S.tab](),m);if(S.tab=="search"&&m=="stu"){const i=$("#q");i.value=S.q;res();if(!S.q)i.focus()}}
// ---- payment
function pay(){R(`<div class="hero2" style="min-height:0"><div class="mu">Study Room access</div><div class="big">KES 150</div><p class="mu" style="margin:6px 0 0">Unlock everything for your course</p></div>
<h3>What you get</h3><div class="chips"><span class="chip">📘 Notes</span><span class="chip">📄 Past papers</span><span class="chip">📝 CATs</span><span class="chip">✅ Quizzes</span></div>
<p class="mu">You will get an M-Pesa prompt on ${esc(ME.phone)}. Enter your PIN to finish.</p><p id="er" class="er"></p><button class="pb" onclick="run(doPay,this)">Pay KES 150 with M-Pesa</button><button class="pb o" onclick="out()">Log out</button>`)}
async function doPay(){await api("pay",{});er("Check your phone and enter your M-Pesa PIN…");let n=0;const id=setInterval(async()=>{n++;try{const d=await api("me");if(d.paid){clearInterval(id);ME=d;await loadCT();confirmed()}}catch(e){}if(n>40){clearInterval(id);er("No payment received yet. Tap Pay to try again.");const b=$(".pb");if(b)b.disabled=false}},3e3)}
function confirmed(){R(`<div class="okc">✓</div><h2 style="text-align:center">Access Confirmed!</h2><p class="mu" style="text-align:center">Your Study Room is unlocked.</p><div class="card bx"><b>Summary</b><div class="row"><span>Plan</span><b>Study Room access</b></div><div class="row"><span>Date</span><b>${new Date().toLocaleDateString()}</b></div><div class="row"><span>Phone</span><b>${esc(ME.phone)}</b></div><div class="row"><span>Total paid</span><b>KES 150 · Paid</b></div></div><button class="pb" onclick="boot()">Done</button>`)}
async function boot(){if(!T)return splash();try{ME=await api("me");if(ME.role=="stu"){if(!ME.paid)return pay();await loadCT()}track();view();if(ME.role=="stu"&&!P.asked&&CT.units.length){P.asked=1;SP();setTimeout(openUnits,700)}}catch(e){if(!ME)splash()}}
// ---- sheets: units, quiz, flashcards
function mergeCU(){const have=new Set((CT.units||[]).filter(u=>!u.own).map(u=>u.code));CT.units=[...(CT.units||[]).filter(u=>!u.own),...(P.cu||[]).filter(u=>!have.has(u.code)).map(u=>({...u,own:1}))]}
function editCourse(){sheet(`${OH("My course","Write your course and units")}<div style="padding:16px"><div class="f"><label>Your course</label><input id="cn" value="${esc(P.course||"")}" placeholder="e.g. Bachelor of Commerce"></div>
<div class="f"><label>Your university</label><select id="un">${UNIS.map(u=>`<option${u==P.uni?" selected":""}>${u}</option>`).join("")}</select></div>
<h3 style="padding:0">Write a unit you take</h3><div class="f"><label>Unit code</label><input id="cuc" placeholder="e.g. BACS 122"></div><div class="f"><label>Unit name</label><input id="cun" placeholder="e.g. Elements of Risk and Insurance"></div>
<button class="pb o" onclick="addUnit()">Add unit</button>${(P.cu||[]).map(u=>`<div class="row"><span style="flex:1"><b>${esc(u.code)}</b> ${esc(u.name)}</span><button class="dl" onclick="delUnit('${esc(u.code)}')">Remove</button></div>`).join("")}
<button class="pb" onclick="closeOv()">Save</button></div>`)}
function addUnit(){const c=($("#cuc").value||"").trim().toUpperCase().slice(0,20),n=($("#cun").value||"").trim().slice(0,100);if(!c||!n)return toast("Write the unit code and name.");const k=$("#cn");if(k)P.course=k.value.trim();P.cu=(P.cu||[]).filter(u=>u.code!=c);P.cu.push({code:c,name:n});P.my=[...new Set([...(P.my||[]),c])];SP();mergeCU();editCourse()}
function delUnit(c){P.cu=(P.cu||[]).filter(u=>u.code!=c);P.my=(P.my||[]).filter(k=>k!=c);SP();mergeCU();editCourse()}
function sheet(h){$("#ovp").innerHTML=h;$("#ov").classList.add("open")}
function closeOv(){const u=$("#un"),cn=$("#cn");if(cn)P.course=cn.value.trim();if(u){P.uni=u.value}SP();$("#ov").classList.remove("open");if(ME)view()}
$("#ov").onclick=e=>{if(e.target.id=="ov")closeOv()};
const OH=(t,d)=>`<div class="ph"><div class="orb"></div><div><b>${t}</b><div class="mu">${d}</div></div><button class="dl" onclick="closeOv()">Close</button></div>`;
function act(a){a=="course"?editCourse():a=="earn"?(X.role="aff",signup()):a=="units"?(CT.units.length?openUnits():editCourse()):a=="quiz"?startQuiz():a=="fc"?startFC():MP[a]?openAI(MP[a]):a=="m3"?go("course"):a=="m4"?(S.cat="Exams",go("home")):0}
function openAI(q){$("#sheet").classList.add("open");if(!$("#msgs").children.length)say("Hi, I’m your study assistant. Ask me about a unit, a topic or how to revise.","a");q?ask(q):$("#ai").focus()}
function openUnits(){sheet(`${OH("Which units do you take?","Pick now or change later")}<div style="padding:16px"><div class="f"><label>Your university</label><select id="un">${UNIS.map(u=>`<option${u==P.uni?" selected":""}>${u}</option>`).join("")}</select></div><p class="mu">Your CATs and flashcards are made from these topics. You can still read every other unit.</p>
<div class="chips" style="flex-wrap:wrap">${CT.units.map(u=>`<span class="chip ${(P.my||[]).includes(u.code)?"on":""}" data-u="${esc(u.code)}">${esc(u.code)} · ${esc(u.name)}</span>`).join("")||`<span class="mu">Units will appear once they are added.</span>`}</div>
<button class="pb" onclick="closeOv()">Done</button><button class="pb o" onclick="P.my=[];SP();closeOv()">Skip for now</button></div>`)}
async function startQuiz(){const MY=P.my||[],us=CT.units.filter(u=>!MY.length||MY.includes(u.code));sheet(`${OH("AI practice CAT","Writing your questions…")}<div style="padding:30px;text-align:center"><div class="orb" style="margin:auto"></div><p class="mu">Preparing a CAT from ${esc(us.map(u=>u.code).join(", ")||"your topics")}…</p></div>`);
let items=[];try{items=(await api("ai",{mode:"cat",units:us.slice(0,6).map(u=>u.code+" "+u.name)})).quiz||[]}catch(e){}
items=shuf(items).slice(0,5).map(q=>({u:q.u||"",q:q.q,a:q.a,o:shuf([q.a,...q.o])}));
if(!items.length)return sheet(`${OH("AI practice CAT","")}<div style="padding:24px"><p class="mu">The question writer isn’t switched on yet and no questions have been added. Check back soon.</p></div>`);
Q={items,i:0,s:0,m:new Set()};qz()}
function qz(){const it=Q.items[Q.i];if(!it)return qEnd();sheet(`${OH("AI practice CAT",`${esc(it.u)} · question ${Q.i+1} of ${Q.items.length}`)}<div style="padding:16px"><div class="bar"><i style="--w:${Q.i/Q.items.length*100}%"></i></div><h3 style="margin-top:18px">${esc(it.q)}</h3>${it.o.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`)}
$("#ovp").onclick=e=>{const b=e.target.closest(".opt");if(!b||!Q||b.disabled)return;const it=Q.items[Q.i],ok=b.dataset.o==it.a;document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.dataset.o==it.a)x.classList.add("ok")});if(!ok){b.classList.add("no");Q.m.add(it.u)}else Q.s++;setTimeout(()=>{Q.i++;qz()},ok?700:1200)};
function qEnd(){const n=Q.items.length,p=Math.round(Q.s/n*100);sheet(`${OH("Your result","AI practice CAT")}<div style="padding:16px;text-align:center"><div class="ring" style="--p:${p};margin:18px auto"><b>${Q.s}/${n}</b></div><h3>${p>=80?"Excellent work!":p>=50?"Good effort":"Keep practising"}</h3><p class="mu">${[...Q.m].filter(Boolean).length?"Revise next: "+[...Q.m].filter(Boolean).map(esc).join(", "):"No weak spots found in this set."}</p><button class="pb" onclick="startQuiz()">Try another CAT</button></div>`)}
async function startFC(){const MY=P.my||[],us=CT.units.filter(u=>!MY.length||MY.includes(u.code));sheet(`${OH("Flashcards","Writing your cards…")}<div style="padding:30px;text-align:center"><div class="orb" style="margin:auto"></div><p class="mu">Preparing flashcards from ${esc(us.map(u=>u.code).join(", ")||"your topics")}…</p></div>`);
let l=[];try{l=(await api("ai",{mode:"cards",units:us.slice(0,6).map(u=>u.code+" "+u.name)})).cards||[]}catch(e){}
if(!l.length)return sheet(`${OH("Flashcards","")}<div style="padding:24px"><p class="mu">Flashcards aren’t ready yet. Check back soon.</p></div>`);C={i:0,l:shuf(l)};fcv()}
function fcv(){const c=C.l[C.i];sheet(`${OH("Flashcards",`${esc(c.u||"")} · ${C.i+1} of ${C.l.length}`)}<div style="padding:16px"><div class="mu">Tap the card to flip it</div><div class="fc"><div class="fci" onclick="this.classList.toggle('f')"><div class="fcf">${esc(c.term)}</div><div class="fcb">${esc(c.def)}</div></div></div><div style="display:flex;gap:10px"><button class="dl" style="flex:1;padding:14px" onclick="C.i=(C.i+C.l.length-1)%C.l.length;fcv()">Back</button><button class="dl" style="flex:1;padding:14px;background:var(--pr);color:var(--on)" onclick="C.i=(C.i+1)%C.l.length;fcv()">Next</button></div></div>`)}
// ---- study assistant
function say(t,c){const b=document.createElement("div");b.className="b "+c;b.textContent=t;$("#msgs").append(b);$("#msgs").scrollTop=1e9;return b}
async function ask(q){q=q.trim();if(!q)return;say(q,"u");AH.push({role:"user",content:q});$("#ai").value="";const t=say("","a typ");t.innerHTML="<i></i><i></i><i></i>";
try{const MY=P.my||[],d=await api("ai",{messages:AH.slice(-8),units:CT.units.filter(u=>MY.includes(u.code)).map(u=>u.code+" "+u.name)});t.remove();say(d.reply,"a");AH.push({role:"assistant",content:d.reply})}catch(e){t.remove();say(e.message,"a");AH.pop()}}
$("#fab").onclick=()=>openAI();
$("#x").onclick=()=>$("#sheet").classList.remove("open");$("#sheet").onclick=e=>{if(e.target.id=="sheet")$("#sheet").classList.remove("open")};
$("#qp").innerHTML=["Explain this topic simply","Plan my CAT revision","Quiz me"].map(x=>`<span class="chip">${x}</span>`).join("");$("#qp").onclick=e=>{if(e.target.classList.contains("chip"))ask(e.target.textContent)};
$("#send").onclick=()=>ask($("#ai").value);$("#ai").onkeydown=e=>{if(e.key=="Enter")ask(e.target.value)};
// ---- clicks
document.addEventListener("click",async e=>{const g=s=>e.target.closest(s);let x;
if(x=g("[data-th]")){theme(x.dataset.th);view()}
else if(x=g("[data-snd]")){try{localStorage.setItem("sr_snd",x.dataset.snd)}catch(e){}view()}
else if(x=g("[data-u]")){const c=x.dataset.u;P.my=P.my||[];P.my=P.my.includes(c)?P.my.filter(k=>k!=c):[...P.my,c];SP();x.classList.toggle("on")}
else if(x=g("[data-i]")){const i=+x.dataset.i;await saveF(i);const f=FL[i];x.classList.toggle("on",sv(f));x.textContent=sv(f)?"✓ Saved":"⬇ Save";if(S.tab=="dl")setTimeout(view,250)}
else if(x=g("[data-open]"))openF(+x.dataset.open);
else if(x=g("[data-c]")){S.cat=x.dataset.c;view()}
else if(x=g("[data-q]")){S.q=x.dataset.q;$("#q").value=S.q;res()}
else if(x=g("[data-s]")){S.q=x.dataset.s;go("search")}
else if(x=g("[data-act]"))act(x.dataset.act);
else if(x=g("[data-t]"))go(x.dataset.t)});
const snd=()=>{try{return localStorage.getItem("sr_snd")!=="0"}catch(e){return true}};
function rev(A){const n=A.currentTime,g=A.createGain();g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.16,n+.25);g.gain.setValueAtTime(.16,n+1.2);g.gain.linearRampToValueAtTime(0,n+2);
const f=A.createBiquadFilter();f.type="lowpass";f.frequency.setValueAtTime(500,n+.3);f.frequency.exponentialRampToValueAtTime(2200,n+1.3);f.frequency.exponentialRampToValueAtTime(700,n+2);f.connect(g);g.connect(A.destination);
[1,1.5].forEach((m,i)=>{const o=A.createOscillator();o.type=i?"square":"sawtooth";o.frequency.setValueAtTime(50*m,n+.3);o.frequency.exponentialRampToValueAtTime(190*m,n+1.3);o.frequency.exponentialRampToValueAtTime(90*m,n+2);o.connect(f);o.start(n+.3);o.stop(n+2.05)});
const b=A.createBuffer(1,Math.floor(A.sampleRate*1.5),A.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;const bp=A.createBiquadFilter();bp.type="bandpass";bp.frequency.setValueAtTime(400,n+.5);bp.frequency.exponentialRampToValueAtTime(2500,n+1.4);const w=A.createGain();w.gain.setValueAtTime(0,n+.5);w.gain.linearRampToValueAtTime(.08,n+1.1);w.gain.linearRampToValueAtTime(0,n+1.8);s.connect(bp);bp.connect(w);w.connect(A.destination);s.start(n+.5);
[[659.25,1.9],[987.77,2.05]].forEach(([fr,t])=>{const o=A.createOscillator(),c=A.createGain();o.type="sine";o.frequency.value=fr;c.gain.setValueAtTime(0,n+t);c.gain.linearRampToValueAtTime(.12,n+t+.02);c.gain.exponentialRampToValueAtTime(.001,n+t+.7);o.connect(c);c.connect(A.destination);o.start(n+t);o.stop(n+t+.75)})}
(function(){const o=$("#open");if(!o)return;try{if(sessionStorage.getItem("sr_o")){o.remove();return}sessionStorage.setItem("sr_o","1")}catch(e){}
let played=0,A;const close=()=>{o.classList.add("out");setTimeout(()=>o.remove(),600)},hint=$("#osnd");
function play(){if(played||!snd())return;try{A=A||new(window.AudioContext||window.webkitAudioContext)();A.resume().then(()=>{if(A.state!="running"||played)return;played=1;hint.hidden=true;rev(A)}).catch(()=>{})}catch(e){}}
play();setTimeout(()=>{if(!played&&snd())hint.hidden=false},400);
["pointerdown","touchstart","keydown"].forEach(e=>addEventListener(e,play,{passive:true}));o.addEventListener("click",close);setTimeout(close,2900)})();
boot();
