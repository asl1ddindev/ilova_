let todos=JSON.parse(localStorage.getItem('todos2')||'[]'), filter='all';
const save=()=>localStorage.setItem('todos2',JSON.stringify(todos));

function add(){
    const inp=document.getElementById('inp'), t=inp.value.trim();
    if(!t){inp.focus();return;}
    todos.unshift({id:Date.now(),text:t,priority:document.getElementById('pri').value,done:false,date:new Date().toLocaleDateString('uz-UZ')});
    save();inp.value='';render();inp.focus();
}

function toggle(id){const t=todos.find(t=>t.id===id);if(t){t.done=!t.done;save();render();}}
function del(id){todos=todos.filter(t=>t.id!==id);save();render();}
function clearDone(){todos=todos.filter(t=>!t.done);save();render();}
function setF(f,btn){filter=f;document.querySelectorAll('.flt').forEach(b=>b.classList.remove('active'));btn.classList.add('active');render();}

function render(){
    const list=document.getElementById('list');
    let fl=filter==='all'?todos:filter==='done'?todos.filter(t=>t.done):todos.filter(t=>!t.done);
    document.getElementById('s-all').textContent=todos.length;
    document.getElementById('s-act').textContent=todos.filter(t=>!t.done).length;
    document.getElementById('s-dn').textContent=todos.filter(t=>t.done).length;
    if(!fl.length){
        list.innerHTML=`<div class="empty"><div class="ei">${filter==='done'?'🎉':'📝'}</div><p>${filter==='done'?"Hali bajarilgan yo'q":"Ro'yxat bo'sh"}</p></div>`;
        return;
    }
    list.innerHTML=fl.map(t=>`
        <div class="item${t.done?' done':''}">
            <button class="chk" onclick="toggle(${t.id})">${t.done?'✓':''}</button>
            <div class="icontent">
                <div class="itxt">${esc(t.text)}</div>
                <div class="imeta">
                    <span class="pbadge p${t.priority[0]}">${t.priority==='high'?'🔴 YUQORI':t.priority==='medium'?'🟡 O\'RTA':'🟢 PAST'}</span>
                    <span class="idate">${t.date}</span>
                </div>
            </div>
            <button class="del" onclick="del(${t.id})">✕</button>
        </div>
    `).join('');
}

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function toggleTheme(){
    const h=document.documentElement,d=h.getAttribute('data-theme')==='dark';
    h.setAttribute('data-theme',d?'light':'dark');
    document.getElementById('ti').textContent=d?'🌙':'☀️';
    document.getElementById('tl').textContent=d?'DARK':'LIGHT';
    localStorage.setItem('theme',d?'light':'dark');
}
const t=localStorage.getItem('theme')||'dark';
document.documentElement.setAttribute('data-theme',t);
if(t==='light'){document.getElementById('ti').textContent='🌙';document.getElementById('tl').textContent='DARK';}
render();
