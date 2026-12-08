// Fuji English - state, views, challenge, flashcards, dictionary, hardcoded beta AI, voice, shadowing
const $=s=>document.querySelector(s),shuf=a=>[...a].sort(()=>Math.random()-.5);
let S=JSON.parse(localStorage.fuji||'{"prog":{},"streak":0,"last":"","dark":0,"mode":"bi"}');
const save=()=>localStorage.fuji=JSON.stringify(S);
const V=VOCAB.map(a=>({w:a[0],p:a[1],c:a[2],d:a[3],ja:a[4],ex:a[5],exja:a[6]}));
const CATS=[...new Set(V.map(v=>v.c))];
const say=(t,r=1)=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=r;speechSynthesis.speak(u)};
const sy=(t,r=1)=>say(decodeURIComponent(t),r),enc=encodeURIComponent;
const beep=ok=>{try{const a=new(window.AudioContext||webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=ok?740:220;g.gain.value=.08;o.start();o.stop(a.currentTime+.18)}catch(e){}};
const theme=()=>{S.dark^=1;save();document.documentElement.classList.toggle('dark',!!S.dark);go(cur)};
document.documentElement.classList.toggle('dark',!!S.dark);
let cur='home',ch,fc={cat:'All'},vf={cat:'All',st:'All'},msgs=[],rec,stream;
const BTN='rounded-2xl bg-white dark:bg-[#1c2544] shadow-sm active:scale-95 transition';
const H=t=>{$('#app').innerHTML=`<div class="max-w-md mx-auto min-h-screen px-4 pb-10" style="padding-top:max(env(safe-area-inset-top),18px)">${t}</div>`};
const back=t=>`<div class="flex items-center gap-3 mb-5"><button aria-label="Back" onclick="go('home')" class="${BTN} w-10 h-10 text-xl">‹</button><h1 class="text-xl font-bold">${t}</h1></div>`;
const chipCls=on=>`px-3 py-1.5 rounded-full text-sm whitespace-nowrap ${on?'bg-[#243b6b] text-white':'bg-white dark:bg-[#1c2544]'}`;
function stopLive(){if(rec){const r=rec;rec=null;r.stop()}if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function go(v){cur=v;speechSynthesis.cancel();stopLive();window[v+'View']()}

// ---------- Home ----------
const F=[['flash','🗂️','Flashcards','フラッシュカード'],['vocab','📚','Vocabulary Bank','単語帳'],['dict','🔍','Dictionary','辞書'],['chat','💬','AI Tutor','AIチャット'],['live','🎙️','Live Voice & Vision','ライブ英会話'],['shadow','🎧','Shadowing & Grammar','シャドーイング・文法']];
function homeView(){const done=Object.values(S.prog).filter(x=>x=='learned').length,pct=Math.round(done/V.length*100);
H(`<div class="flex justify-between items-center mb-4"><div class="font-bold text-lg">🔥 ${S.streak} day${S.streak==1?'':'s'}</div><button aria-label="Toggle dark mode" onclick="theme()" class="${BTN} w-10 h-10">${S.dark?'☀️':'🌙'}</button></div>
<div class="h-2 rounded-full bg-white dark:bg-[#1c2544]"><div class="h-2 rounded-full bg-[#ff6b57]" style="width:${pct}%"></div></div><div class="text-xs opacity-60 mt-1 mb-5">${done} of ${V.length} words mastered</div>
<button onclick="startCh()" class="w-full text-left rounded-[2rem] p-6 mb-5 text-white shadow-lg overflow-hidden relative active:scale-95 transition" style="background:linear-gradient(180deg,#ff8a6b,#ff6b57 45%,#243b6b 46%)">
<svg class="absolute right-0 bottom-0 opacity-90" width="190" height="100" viewBox="0 0 190 100"><circle cx="140" cy="30" r="16" fill="#fff3e6"/><path d="M10 100 95 18 180 100z" fill="#1b2d57"/><path d="M72 46 95 18 118 46 106 41 95 52 84 41z" fill="#fff"/></svg>
<div class="hd text-2xl font-bold relative">Daily Challenge</div><div class="relative opacity-90 mb-8">今日の10問</div><div class="relative font-semibold">Start now ▶</div></button>
<div class="grid grid-cols-2 gap-3">${F.map(f=>`<button onclick="go('${f[0]}')" class="${BTN} p-4 text-left"><div class="text-3xl">${f[1]}</div><div class="font-semibold mt-2 leading-tight">${f[2]}</div><div class="text-xs opacity-60">${f[3]}</div></button>`).join('')}</div>`)}

// ---------- Daily challenge (tap-to-build) ----------
function bump(){const t=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString();if(S.last!=t){S.streak=S.last==y?S.streak+1:1;S.last=t;save()}}
function startCh(){ch={q:shuf(SENT).slice(0,10),i:0,s:0};nextQ()}
function nextQ(){const q=ch.q[ch.i];ch.bank=shuf([...q[1].split(' '),...q[2].split(' ')]).map((w,i)=>({w,i}));ch.ans=[];ch.done=0;drawCh()}
function drawCh(msg=''){cur='ch';const q=ch.q[ch.i],chip=b=>`<button onclick="tg(${b.i})" class="px-3 py-2 rounded-xl bg-white dark:bg-[#1c2544] shadow-sm border border-slate-200 dark:border-slate-600 active:scale-95 transition">${b.w}</button>`;
H(`<div class="flex items-center gap-3 mb-6"><button aria-label="Quit" onclick="go('home')" class="${BTN} w-10 h-10">✕</button><div class="flex-1 h-3 rounded-full bg-white dark:bg-[#1c2544]"><div class="h-3 rounded-full bg-green-500 transition-all" style="width:${ch.i/ch.q.length*100}%"></div></div></div>
<h1 class="text-2xl font-bold mb-5">${q[0]}</h1>
<div class="min-h-[100px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 p-2 flex flex-wrap gap-2 mb-5">${ch.ans.map(chip).join('')}</div>
<div class="flex flex-wrap gap-2 mb-6">${ch.bank.filter(b=>!ch.ans.includes(b)).map(chip).join('')}</div>${msg}
<button onclick="${ch.done?'adv()':'chk()'}" class="w-full py-4 rounded-2xl font-bold text-white ${ch.done?'bg-[#243b6b]':'bg-[#ff6b57]'}">${ch.done?'Continue':'Check answer'}</button>`)}
function tg(i){if(ch.done)return;const b=ch.bank.find(x=>x.i==i),k=ch.ans.indexOf(b);k<0?ch.ans.push(b):ch.ans.splice(k,1);drawCh()}
function chk(){const q=ch.q[ch.i],ok=ch.ans.map(b=>b.w).join(' ')==q[1];beep(ok);if(ok)ch.s++;ch.done=1;
drawCh(ok?`<div class="mb-4 p-3 rounded-2xl bg-green-100 text-green-800 font-semibold">Correct!</div>`:`<div class="mb-4 p-3 rounded-2xl bg-rose-100 text-rose-800">Natural English: <b>${q[1]}</b><div class="text-sm mt-1">${q[3]}</div></div>`);say(q[1])}
function adv(){ch.i++;if(ch.i<ch.q.length)return nextQ();bump();H(`<div class="text-center pt-20"><div class="text-6xl mb-4">${ch.s>=8?'🗻':'🌸'}</div><h1 class="text-3xl font-bold mb-2">${ch.s} / ${ch.q.length}</h1><p class="opacity-70 mb-8">Streak: ${S.streak} day${S.streak==1?'':'s'}</p><button onclick="startCh()" class="w-full py-4 rounded-2xl font-bold text-white bg-[#ff6b57] mb-3">Play again</button><button onclick="go('home')" class="w-full py-4 rounded-2xl ${BTN}">Home</button></div>`)}

// ---------- Flashcards ----------
function buildQ(){fc.q=shuf(V.filter(v=>(fc.cat=='All'||v.c==fc.cat)&&S.prog[v.w]!='learned'));fc.flip=0}
function flashView(){buildQ();drawF()}
function drawF(){const v=fc.q[0],sel=`<select onchange="fc.cat=this.value;buildQ();drawF()" class="${BTN} px-3 py-2 mb-4 w-full">${['All',...CATS].map(c=>`<option ${c==fc.cat?'selected':''}>${c}</option>`).join('')}</select>`;
if(!v)return H(back('Flashcards')+sel+`<div class="text-center pt-16"><div class="text-5xl mb-3">🎉</div><p class="mb-6">No cards left in this deck.</p><button onclick="resetDeck()" class="${BTN} px-6 py-3">リセット Reset deck</button></div>`);
const front=`<div class="text-xs opacity-60">${v.c}</div><div class="hd text-4xl font-bold my-4">${v.w}</div><div class="opacity-70">${v.p}</div><div class="mt-6 flex gap-2"><button onclick="event.stopPropagation();sy('${enc(v.w)}')" class="${chipCls(0)}">🔊 Normal</button><button onclick="event.stopPropagation();sy('${enc(v.w)}',.75)" class="${chipCls(0)}">🐢 0.75x</button></div>`,
bk=`<div class="font-semibold mb-2">${v.d}</div><div class="text-2xl font-bold mb-3">${v.ja}</div><div class="italic">${v.ex}</div><div class="opacity-70 text-sm">${v.exja}</div>`;
H(back('Flashcards')+sel+`<div onclick="fc.flip^=1;drawF()" class="rounded-[2rem] bg-white dark:bg-[#1c2544] shadow-md min-h-[280px] p-6 flex flex-col items-center justify-center text-center cursor-pointer mb-5">${fc.flip?bk:front}<div class="text-xs opacity-40 mt-5">${fc.q.length} left · tap to flip</div></div>
<div class="grid grid-cols-2 gap-3"><button onclick="mark('learned')" class="py-3 rounded-2xl bg-green-500 text-white font-semibold">覚えた Learned</button><button onclick="mark('unknown')" class="py-3 rounded-2xl bg-[#ff6b57] text-white font-semibold">まだ Unknown</button><button onclick="mark('review')" class="py-3 rounded-2xl bg-[#243b6b] text-white font-semibold">復習 Review</button><button onclick="resetDeck()" class="py-3 rounded-2xl ${BTN}">リセット Reset</button></div>`)}
function mark(s){const v=fc.q.shift();S.prog[v.w]=s;save();if(s=='unknown')fc.q.splice(Math.min(3,fc.q.length),0,v);fc.flip=0;drawF()}
function resetDeck(){if(!confirm('Reset progress for '+(fc.cat=='All'?'the whole deck':fc.cat)+'?'))return;V.filter(v=>fc.cat=='All'||v.c==fc.cat).forEach(v=>delete S.prog[v.w]);save();buildQ();drawF()}

// ---------- Vocabulary bank ----------
function vocabView(){const list=V.filter(v=>(vf.cat=='All'||v.c==vf.cat)&&(vf.st=='All'||S.prog[v.w]==vf.st.toLowerCase()));
H(back('Vocabulary 単語帳')+`<div class="flex gap-2 overflow-x-auto mb-3">${['All','Learned','Unknown','Review'].map(s=>`<button onclick="vf.st='${s}';vocabView()" class="${chipCls(vf.st==s)}">${s}</button>`).join('')}</div>
<select onchange="vf.cat=this.value;vocabView()" class="${BTN} px-3 py-2 mb-4 w-full">${['All',...CATS].map(c=>`<option ${c==vf.cat?'selected':''}>${c}</option>`).join('')}</select>
${list.length?list.map(v=>`<div class="${BTN} p-3 mb-2 flex items-center gap-3"><div class="flex-1"><b>${v.w}</b> <span class="opacity-60 text-sm">${v.p}</span><div class="text-sm">${v.ja} · ${v.d}</div></div><button aria-label="Play ${v.w}" onclick="sy('${enc(v.w)}')" class="w-10 h-10 rounded-full bg-[#eef3f8] dark:bg-[#10162b]">🔊</button></div>`).join(''):'<p class="text-center opacity-60 pt-10">Nothing here yet. Mark cards as you study.</p>'}`)}

// ---------- Dictionary (local first, Free Dictionary API as online fallback) ----------
function dictView(){H(back('Dictionary 辞書')+`<input id="q" oninput="dsearch(this.value)" placeholder="Search English or 日本語" class="${BTN} w-full px-4 py-3 mb-4"><div id="res"></div>`);$('#q').focus()}
let dt;async function dsearch(q){q=q.trim().toLowerCase();const r=$('#res');if(!q){r.innerHTML='';return}
const loc=V.filter(v=>v.w.toLowerCase().includes(q)||v.ja.includes(q)||v.d.includes(q));
r.innerHTML=loc.map(v=>`<div class="${BTN} p-3 mb-2"><b>${v.w}</b> ${v.p} <button onclick="sy('${enc(v.w)}')">🔊</button><div>${v.ja}</div><div class="text-sm opacity-70">${v.d}</div></div>`).join('')+'<div id="net"></div>';
clearTimeout(dt);if(!/^[a-z' -]+$/.test(q))return;dt=setTimeout(async()=>{try{const j=await(await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(q))).json();if(!Array.isArray(j)||!$('#net'))return;$('#net').innerHTML=j[0].meanings.slice(0,3).map(m=>`<div class="${BTN} p-3 mb-2"><b>${j[0].word}</b> <i class="opacity-60">${m.partOfSpeech}</i><div class="text-sm">${m.definitions[0].definition}</div></div>`).join('')}catch(e){if($('#net'))$('#net').innerHTML='<p class="text-sm opacity-60">Offline: showing saved words only.</p>'}},400)}

// ---------- Hardcoded beta tutor (swap AI() for a real model call later) ----------
const KB=[['gonna|wanna','"Gonna" and "wanna" are casual spoken forms of "going to" and "want to". Great for talking, avoid in formal writing.','「gonna」「wanna」は「going to」「want to」のくだけた話し言葉です。フォーマルな文章では避けましょう。'],['hello|\\bhi\\b','Hello! What would you like to practice today?','こんにちは！今日は何を練習しますか？'],['thank','You\'re welcome! Keep it up.','どういたしまして！その調子です。'],['mean|translate','Send me the phrase and I will explain its meaning and nuance.','フレーズを送ってください。意味とニュアンスを説明します。']];
const AI=q=>{const k=KB.find(x=>new RegExp(x[0],'i').test(q))||[0,'Nice sentence! Try adding when or where it happened. (Beta: smarter replies are coming.)','いい文です！いつ・どこでを足してみましょう。（ベータ版：より賢い返信は今後追加）'];return{en:k[1],ja:k[2]}};
const fmt=r=>S.mode=='en'?r.en:S.mode=='ja'?r.ja:r.en+'<br><span class="opacity-70 text-sm">'+r.ja+'</span>';
function chatView(){H(back('AI Tutor AIチャット')+`<div class="flex gap-2 mb-3">${[['ja','やさしい日本語'],['en','English only'],['bi','英語+日本語']].map(m=>`<button onclick="S.mode='${m[0]}';save();chatView()" class="${chipCls(S.mode==m[0])}">${m[1]}</button>`).join('')}</div>
<div id="log" class="space-y-2 mb-4 min-h-[300px]">${msgs.map(m=>`<div class="${m.me?'ml-10 bg-[#243b6b] text-white':'mr-10 '+BTN} rounded-2xl p-3">${m.t}</div>`).join('')||'<p class="opacity-60 text-center pt-10">Ask anything, or send a photo of a sign or menu.</p>'}</div>
<div class="flex gap-2"><label class="${BTN} w-12 h-12 flex items-center justify-center cursor-pointer">📷<input type="file" accept="image/*" capture="environment" class="hidden" onchange="chatImg(this)"></label><input id="ci" onkeydown="if(event.key=='Enter')chatSend()" placeholder="Type in English or 日本語" class="${BTN} flex-1 px-4"><button onclick="chatSend()" class="w-12 h-12 rounded-2xl bg-[#ff6b57] text-white">▶</button></div>`)}
function reply(r){setTimeout(()=>{msgs.push({t:fmt(r)});if(cur=='chat')chatView()},500)}
function chatSend(){const v=$('#ci').value.trim();if(!v)return;msgs.push({me:1,t:v.replace(/</g,'&lt;')});reply(AI(v));chatView()}
function chatImg(i){if(!i.files[0])return;msgs.push({me:1,t:'📷 Photo sent'});reply({en:'Beta preview: I cannot read photos yet. Once a live model is connected I will translate signs, menus and book pages and explain the nuance.',ja:'ベータ版：まだ写真は読み取れません。実際のAIをつなぐと、看板やメニューを翻訳して解説します。'});chatView()}

// ---------- Live voice + camera ----------
function liveView(){drawLive('Tap the orb and speak English')}
function drawLive(t,fix='',rep=''){cur='live';H(back('Live Voice ライブ英会話')+`<div class="text-center"><video id="vid" playsinline muted class="${stream?'':'hidden'} w-full rounded-3xl mb-3"></video>
<button aria-label="Talk" onclick="listen()" class="w-32 h-32 rounded-full shadow-xl ${rec?'orb':''}" style="background:radial-gradient(circle at 35% 30%,#ffb199,#ff6b57 55%,#243b6b)"></button>
<div class="mt-4 font-medium">${t}</div>${fix?`<div class="mt-3 text-sm rounded-2xl bg-amber-100 text-amber-900 p-3">Natural way to say it: <b>${fix}</b></div>`:''}${rep?`<div class="mt-3 ${BTN} p-3 text-left">${rep}</div>`:''}
<div class="flex gap-2 mt-5"><button onclick="cam()" class="${BTN} flex-1 py-3">📷 Camera</button><button onclick="askCam()" class="${BTN} flex-1 py-3">Ask about this</button></div></div>`);if(stream){$('#vid').srcObject=stream;$('#vid').play()}}
function listen(){if(rec){const r=rec;rec=null;r.stop();return drawLive('Paused. Tap the orb to talk')}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return alert('Speech recognition is not supported in this browser. Try Safari on iPhone.');
rec=new SR();rec.lang='en-US';rec.onresult=e=>{const t=e.results[0][0].transcript,fix=t.charAt(0).toUpperCase()+t.slice(1).replace(/[.?!]?$/,'.'),r=AI(t);say(r.en);drawLive('You said: '+t,fix,r.en+'<br><span class="opacity-70 text-sm">'+r.ja+'</span>')};
rec.onend=()=>{if(rec)setTimeout(()=>{try{rec&&rec.start()}catch(e){}},1500)};rec.start();drawLive('Listening…')}
async function cam(){if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;return drawLive('Camera off')}
try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});drawLive('Point at something and ask about it')}catch(e){alert('Camera permission was denied.')}}
function askCam(){if(!stream)return alert('Turn the camera on first.');const v=$('#vid'),c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
const r={en:'Beta preview: I captured the frame. Try describing it yourself: "It looks like a ... on a ...". A live model will describe it for you later.',ja:'ベータ版：画像を取り込みました。まず自分で説明してみましょう。「It looks like a ... on a ...」'};say(r.en);drawLive('Frame captured','',r.en+'<br><span class="opacity-70 text-sm">'+r.ja+'</span>')}

// ---------- Shadowing & connected speech ----------
function shadowView(){H(back('Shadowing シャドーイング')+`<p class="text-sm opacity-70 mb-4">Listen to each pair, then repeat along with the casual rhythm.</p>`+SHADOW.map(s=>`<div class="${BTN} p-4 mb-3"><div class="flex justify-between items-center"><div><div class="opacity-70">${s[0]}</div><div class="hd text-2xl font-bold">${s[1]}</div></div><div class="text-sm opacity-70">${s[2]}</div></div><div class="text-sm my-2">${s[3]}</div>
<div class="flex gap-2 flex-wrap"><button onclick="sy('${enc(s[0])}')" class="${chipCls(0)}">Textbook</button><button onclick="sy('${enc(s[1])}')" class="${chipCls(0)}">Casual</button><button onclick="sy('${enc(s[1])}',.6)" class="${chipCls(0)}">🐢 Slow</button></div></div>`).join(''))}
homeView();
