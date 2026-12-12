const HOTSPOTS={
elevator:{'電梯門':[50,50],'樓層顯示':[50,18],'閉路電視':[82,16],'濕腳印':[42,86],'雨遮':[18,78],'告示板':[16,42],'樓梯門':[88,55],'管理處':[10,62],'婆婆':[92,78]},
bus:{'司機位':[24,55],'車票機':[36,48],'乘客':[68,62],'保溫壺':[30,72],'閉路電視':[55,18],'電話':[24,82],'濕腳印':[45,88],'路線牌':[50,12],'車外':[85,40]},
soup:{'湯碗':[42,68],'匙羹':[52,72],'餐牌':[66,55],'水杯':[58,62],'收據':[48,82],'窗':[78,32],'外套':[18,58],'燈塔':[88,22],'枱面':[42,84]}
};
const cur=window.CASE;let found=new Set(),opened=false;
function render(){
 const g=document.getElementById('game');
 g.innerHTML='<div class="card"><span class="badge">'+cur.level+'</span><h2>'+cur.title+'</h2><p>'+cur.intro+'</p><p><b>第一步：</b>撳場景入面發光嘅位置搜證，搵線索開鎖。</p><div class="scene"><img src="images/'+cur.id+'.jpg" alt="場景">'+Object.entries(HOTSPOTS[cur.id]||{}).map(([k,p])=>'<button class="hotspot'+(found.has(k)?' found':'')+'" title="'+k+'" style="left:'+p[0]+'%;top:'+p[1]+'%" onclick="pick(\''+k+'\')"></button>').join('')+'</div><p>證據：'+found.size+'</p>'+'</div>'
 +'<div class="card"><b>'+cur.lockLabel+'</b><p>'+cur.lockNote+'</p><input id="code" maxlength="4" inputmode="numeric" placeholder="____"><div><button class="act" onclick="tryCode()">開鎖</button><button class="act" onclick="document.getElementById(\'hint\').style.display=\'block\'">提示</button></div><div class="msg" id="msg"></div><div class="hint" id="hint">'+cur.hint+'</div></div>'
 +(opened?'<div class="card"><b>鎖入面</b><p>'+cur.inside+'</p><p><b>'+cur.question+'</b></p>'+cur.options.map(o=>'<button class="act" onclick="accuse(\''+o+'\')">'+o+'</button>').join('')+'<div class="msg" id="end"></div></div>':'');
}
function pick(k){found.add(k);render();showPopup(k);}
function showPopup(k){
 const old=document.getElementById('popup');if(old)old.remove();
 const d=document.createElement('div');d.className='modal';d.id='popup';
 d.innerHTML='<div class="modal-box"><span class="badge">線索</span><h3 style="margin:10px 0">'+k+'</h3><p>'+cur.objects[k]+'</p><p style="color:#c9b8a3">證據：'+found.size+(found.size>=6?'，夠證據可以試下開鎖。':'，搜多啲先開鎖。')+'</p><button class="act" onclick="closePopup()">繼續搜證</button></div>';
 d.onclick=e=>{if(e.target===d)closePopup();};
 document.body.appendChild(d);
}
function closePopup(){const p=document.getElementById('popup');if(p)p.remove();}
function tryCode(){const v=document.getElementById('code').value.trim(),m=document.getElementById('msg');
 if(found.size<6){m.textContent='證據未夠，搜多啲先。';return;}
 if(v===cur.code){opened=true;render();document.getElementById('msg').textContent='開到！';}
 else m.textContent=cur.traps[v]||'開唔到，再對下線索。';}
function accuse(p){document.getElementById('end').textContent=p===cur.answer?cur.ending:'唔係'+p+'，再睇下證據。';}
render();
