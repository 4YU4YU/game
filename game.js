const HOTSPOTS={
huaguoshan:{'石碑':[63,60],'煉丹爐':[38,78],'筋斗雲':[76,31],'蟠桃樹':[31,44],'洞口':[57,42],'西瓜田':[13,79]},
liaozhai:{'燈籠':[42,16],'書枱':[45,66],'月曆':[62,37],'後門':[79,48],'墨硯':[38,63],'狐仙':[18,87]},
alice:{'茶枱':[28,68],'書架':[82,38],'懷錶':[58,80],'女王信件':[45,88],'樹洞':[15,32],'茶壺':[47,48]}
};
const cur=window.CASE;let found=new Set(),opened=false;
function render(){
 const g=document.getElementById('game');
 g.innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p><p><b>第一步：</b>撳場景入面發光嘅位置搜證，搵齊至少 6 樣線索先開鎖。下面亦有物件按鈕。</p><div class="scene"><img src="images/'+cur.id+'.jpg" alt="場景">'+Object.entries(HOTSPOTS[cur.id]||{}).map(([k,p])=>'<button class="hotspot'+(found.has(k)?' found':'')+'" title="'+k+'" style="left:'+p[0]+'%;top:'+p[1]+'%" onclick="pick(\''+k+'\')"></button>').join('')+'</div><div class="room">'+Object.keys(cur.objects).map(k=>'<button class="obj'+(found.has(k)?' found':'')+'" onclick="pick(\''+k+'\')">'+k+'</button>').join('')+'</div><b>搜證紀錄</b>'+(found.size?[...found].map(k=>'<div>・<b>'+k+'</b>：'+cur.objects[k]+'</div>').join(''):'<div>未搵到線索。</div>')+'</div>'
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
