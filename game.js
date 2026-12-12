const cur=window.CASE;let found=new Set(),opened=false;
function render(){
 const g=document.getElementById('game');
 g.innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p><p><b>第一步：</b>撳物件搜證，搵齊至少 6 樣線索先開鎖。</p><div class="room">'+Object.keys(cur.objects).map(k=>'<button class="obj'+(found.has(k)?' found':'')+'" onclick="pick(\''+k+'\')">'+k+'</button>').join('')+'</div><b>搜證紀錄</b>'+(found.size?[...found].map(k=>'<div>・<b>'+k+'</b>：'+cur.objects[k]+'</div>').join(''):'<div>未搵到線索。</div>')+'</div>'
 +'<div class="card"><b>'+cur.lockLabel+'</b><p>'+cur.lockNote+'</p><input id="code" maxlength="4" inputmode="numeric" placeholder="____"><div><button class="act" onclick="tryCode()">開鎖</button><button class="act" onclick="document.getElementById(\'hint\').style.display=\'block\'">提示</button></div><div class="msg" id="msg"></div><div class="hint" id="hint">'+cur.hint+'</div></div>'
 +(opened?'<div class="card"><b>鎖入面</b><p>'+cur.inside+'</p><p><b>'+cur.question+'</b></p>'+cur.options.map(o=>'<button class="act" onclick="accuse(\''+o+'\')">'+o+'</button>').join('')+'<div class="msg" id="end"></div></div>':'');
}
function pick(k){found.add(k);render();}
function tryCode(){const v=document.getElementById('code').value.trim(),m=document.getElementById('msg');
 if(found.size<6){m.textContent='證據未夠，搜多啲先。';return;}
 if(v===cur.code){opened=true;render();document.getElementById('msg').textContent='開到！';}
 else m.textContent=cur.traps[v]||'開唔到，再對下線索。';}
function accuse(p){document.getElementById('end').textContent=p===cur.answer?cur.ending:'唔係'+p+'，再睇下證據。';}
render();
