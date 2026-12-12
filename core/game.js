const HOTSPOTS={
elevator:{'電梯門':[50,50],'樓層顯示':[50,18],'閉路電視':[82,16],'濕腳印':[42,86],'雨遮':[18,78],'告示板':[16,42],'樓梯門':[88,55],'管理處':[10,62],'婆婆':[92,78]},
bus:{'司機位':[24,55],'車票機':[36,48],'乘客':[68,62],'保溫壺':[30,72],'閉路電視':[55,18],'電話':[24,82],'濕腳印':[45,88],'路線牌':[50,12],'車外':[85,40]},
soup:{'湯碗':[42,68],'匙羹':[52,72],'餐牌':[66,55],'水杯':[58,62],'收據':[48,82],'窗':[78,32],'外套':[18,58],'燈塔':[88,22],'枱面':[42,84]}
};
const cur=window.CASE;let found=new Set(),opened=false,qaLog=[],storyLog=[];
function render(){
 const g=document.getElementById('game');
 if(cur.soup){g.innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p></div>'
 +'<div class="card"><b>問問題</b><p>打你嘅問題，答案只會係是、不是、無關。</p><input id="q" placeholder="例如：湯有毒嗎？" style="width:100%;padding:10px;border-radius:10px;border:1px solid #555;background:#1d1712;color:#f3e9dc"><div><button class="act" onclick="ask()">問</button></div><div id="qa">'+qaLog.map(x=>'<p>問：'+x[0]+'<br><b>答：'+x[1]+'</b>'+(x[2]?'（'+x[2]+'）':'')+'</p>').join('')+'</div></div>'
 +'<div class="card"><b>提交答案</b><p>寫低你估嘅真相，AI 會分析大致啱唔啱。</p><textarea id="guess" rows="4" placeholder="我估真相係……" style="width:100%;padding:10px;border-radius:10px;border:1px solid #555;background:#1d1712;color:#f3e9dc"></textarea><div><button class="act" onclick="submitGuess()">提交答案</button><button class="act" onclick="reveal()">開估</button></div><div class="msg" id="judge"></div><div id="truth" style="display:none"><p><b>湯底：</b>'+cur.truth+'</p></div></div>';
 return;}

 g.innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p><p><b>第一步：</b>撳場景入面嘅位置，觸發劇情。</p><div class="scene"><img src="../images/'+cur.id+'.jpg" alt="場景">'+Object.entries(HOTSPOTS[cur.id]||{}).map(([k,p])=>'<button class="hotspot'+(found.has(k)?' found':'')+'" title="'+k+'" style="left:'+p[0]+'%;top:'+p[1]+'%" onclick="pick(\''+k+'\')"></button>').join('')+'</div><p>證據：'+found.size+'</p>'+'</div>'
 +(cur.qa?'<div class="card"><b>問問題</b><p>打你嘅問題，答案只會係是、不是、無關。</p><input id="q" placeholder="例如：湯有毒嗎？" style="width:100%;padding:10px;border-radius:10px;border:1px solid #555;background:#1d1712;color:#f3e9dc"><div><button class="act" onclick="ask()">問</button></div><div id="qa">'+qaLog.map(x=>'<p>問：'+x[0]+'<br><b>答：'+x[1]+'</b>'+(x[2]?'（'+x[2]+'）':'')+'</p>').join('')+'</div></div>':'') +(storyLog.length?'<div class="card"><b>劇情</b>'+storyLog.map(x=>'<p class="story">'+x+'</p>').join('')+'</div>':'') + (found.size>=8?'<div class="card"><b>推理問答</b><p>答齊四條，全部啱先過關。唔好撞，撞中機會好低。</p>'+cur.quiz.map((x,i)=>'<p><b>'+(i+1)+'. '+x.q+'</b></p>'+x.options.map((o,j)=>'<button class="act" onclick="ans('+i+','+j+')" id="q'+i+'_'+j+'">'+o+'</button>').join('')).join('')+'<div><button class="act" onclick="checkQuiz()">提交</button><button class="act" onclick="reveal()">開估</button></div><div class="msg" id="judge"></div><div id="truth" style="display:none"><p><b>真相：</b>'+cur.ending+'</p></div></div>':'<div class="card"><b>推理問答</b><p>證據未夠，繼續撳場景探索，搵齊關鍵線索先可以答。</p></div>')
}
let picks={};
function ans(i,j){picks[i]=j;cur.quiz[i].options.forEach((_,k)=>{let b=document.getElementById('q'+i+'_'+k);if(b)b.style.outline=k===j?'3px solid #e8b64c':''})}
function checkQuiz(){let n=cur.quiz.filter((x,i)=>picks[i]===x.answer).length;let m=document.getElementById('judge');if(n===cur.quiz.length)m.innerHTML='全部答啱，過關！';else m.innerHTML='答啱 '+n+' / '+cur.quiz.length+'，再諗下邊度錯，唔好撞。'}
function pick(k){const first=!found.has(k);found.add(k);if(first&&cur.story&&cur.story[k])storyLog.push(cur.story[k]);render();const sc=document.querySelector('.scene');if(sc){sc.classList.add(Math.random()<.5?'shake':'flicker');}showPopup(k);}
function showPopup(k){
 const old=document.getElementById('popup');if(old)old.remove();
 const d=document.createElement('div');d.className='modal';d.id='popup';
 d.innerHTML='<div class="modal-box"><span class="badge">線索</span><h3 style="margin:10px 0">'+k+'</h3><p>'+cur.objects[k]+'</p><p style="color:#c9b8a3">證據：'+found.size+(found.size>=6?'，夠證據可以試下開鎖。':'，搜多啲先開鎖。')+'</p><button class="act" onclick="closePopup()">繼續搜證</button></div>';
 d.onclick=e=>{if(e.target===d)closePopup();};
 document.body.appendChild(d);
}
function closePopup(){const p=document.getElementById('popup');if(p)p.remove();}
function tryCode(){const v=document.getElementById('code').value.trim(),m=document.getElementById('msg');
 if((cur.qa?qaLog.length:found.size)<(cur.qa?5:6)){m.textContent='證據未夠，搜多啲先。';return;}
 if(v===cur.code){opened=true;render();document.getElementById('msg').textContent='開到！';}
 else m.textContent=cur.traps[v]||'開唔到，再對下線索。';}
function accuse(p){document.getElementById('end').textContent=p===cur.answer?cur.ending:'唔係'+p+'，再睇下證據。';}
render();

async function ask(){
 const inp=document.getElementById('q');const q=inp.value.trim();if(!q)return;
 let ans='無關',note='';
 if(window.SOUP_API){
   try{const r=await fetch(window.SOUP_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,case:cur.id,truth:cur.truth})});const d=await r.json();ans=d.answer||'無關';if(d.close)note='你估到差唔多啦，可以喺下面提交答案。';}
   catch(e){for(const r of cur.qa){if(r.keys.some(k=>q.includes(k))){ans=r.ans;note=r.note||'';break;}}}
 }else{
   for(const r of cur.qa){if(r.keys.some(k=>q.includes(k))){ans=r.ans;note=r.note||'';break;}}
 }
 qaLog.unshift([q,ans,note]);render();
 const n=document.getElementById('q');if(n)n.focus();
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&document.activeElement&&document.activeElement.id==='q')ask();});

async function submitGuess(){
 const t=document.getElementById('guess').value.trim();const m=document.getElementById('judge');
 if(!t){m.textContent='寫低你嘅答案先。';return;}
 if(window.SOUP_API){
   m.textContent='AI 分析緊……';
   try{const r=await fetch(window.SOUP_API+'/judge',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({guess:t,case:cur.id,truth:cur.truth})});const d=await r.json();m.textContent=d.verdict||'分析唔到，再試下。';return;}
   catch(e){}
 }
 const hit=cur.judgeKeys.filter(k=>t.includes(k)).length;
 m.textContent=hit>=3?'大致啱晒！你估中核心真相。':hit>=1?'有啲接近，但未完整，再問多啲問題。':'唔啱，再問多啲問題諗下。';
}
function reveal(){document.getElementById('truth').style.display='block';}
// interactive novel override
let nodeId='start', novelLog=[];
const _render=render;
render=function(){
 if(!cur.novel){_render();return}
 let n=cur.novel[nodeId];
 document.getElementById('game').innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p></div>'
 + '<div class="scene"><img src="../images/'+(n.scene||cur.id)+'.jpg" alt=""></div>'
 +novelLog.map(x=>'<div class="card"><p class="story">'+x+'</p></div>').join('')
 +'<div class="card"><p class="story">'+n.text+'</p><div>'+n.choices.map((c,i)=>'<button class="act" onclick="choose('+i+')">'+c[0]+'</button>').join('')+'</div></div>';
};
function choose(i){let n=cur.novel[nodeId];novelLog.push(n.text+'<br><b>你揀咗：'+n.choices[i][0]+'</b>');nodeId=n.choices[i][1];if(nodeId==='start')novelLog=[];render();window.scrollTo(0,document.body.scrollHeight)}
if(cur.novel)render();
