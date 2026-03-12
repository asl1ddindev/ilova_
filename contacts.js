let contacts=JSON.parse(localStorage.getItem('contacts2')||'[]'), editId=null;
const save=()=>localStorage.setItem('contacts2',JSON.stringify(contacts));

const PALETTES=[
    ['#ff5c00','#000'],['#b8ff00','#000'],['#00e5ff','#000'],
    ['#ff4488','#fff'],['#aa44ff','#fff'],['#ffcc00','#000']
];
const pal=name=>{let s=0;for(const c of name)s+=c.charCodeAt(0);return PALETTES[s%PALETTES.length];};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function openModal(id=null){
    editId=id;
    const c=id?contacts.find(c=>c.id===id):null;
    ['fn','fp','fe','fg'].forEach((f,i)=>document.getElementById(f).value=c?[c.name,c.phone,c.email||'',c.group||''][i]:'');
    document.getElementById('mtitle').textContent=c?'TAHRIRLASH':'YANGI KONTAKT';
    document.getElementById('ov').classList.add('open');
    setTimeout(()=>document.getElementById('fn').focus(),80);
}
function closeModal(){document.getElementById('ov').classList.remove('open');editId=null;}

function saveContact(){
    const name=document.getElementById('fn').value.trim();
    const phone=document.getElementById('fp').value.trim();
    if(!name||!phone){
        const el=document.getElementById(name?'fp':'fn');
        el.style.borderColor='#ff4444';setTimeout(()=>el.style.borderColor='',1400);
        return;
    }
    const data={name,phone,email:document.getElementById('fe').value.trim(),group:document.getElementById('fg').value.trim()||'Umumiy'};
    if(editId){const i=contacts.findIndex(c=>c.id===editId);contacts[i]={...contacts[i],...data};}
    else contacts.unshift({...data,id:Date.now()});
    save();closeModal();render();
}

function delContact(id){contacts=contacts.filter(c=>c.id!==id);save();render();}

function render(){
    const grid=document.getElementById('grid');
    const q=document.getElementById('srch').value.toLowerCase();
    let fl=contacts.filter(c=>c.name.toLowerCase().includes(q)||c.phone.includes(q)||(c.email&&c.email.toLowerCase().includes(q)));
    document.getElementById('st').innerHTML=`<span>${contacts.length}</span> TA KONTAKT`;

    if(!fl.length){
        grid.innerHTML=`<div class="empty"><div class="ei">${q?'🔍':'📒'}</div><p>${q?'TOPILMADI':'KONTAKT YO\'Q'}</p></div>`;
        return;
    }

    fl.sort((a,b)=>a.name.localeCompare(b.name,'uz'));
    const grouped={};
    fl.forEach(c=>{const k=c.group||c.name[0].toUpperCase();if(!grouped[k])grouped[k]=[];grouped[k].push(c);});

    let html='';
    for(const key of Object.keys(grouped).sort()){
        html+=`<div class="grp">${key}</div>`;
        for(const c of grouped[key]){
            const [bg,fg]=pal(c.name);
            html+=`
            <div class="crd" onclick="openModal(${c.id})">
                <div class="av" style="background:${bg};color:${fg}">${c.name.slice(0,2).toUpperCase()}</div>
                <div class="cinfo">
                    <div class="cname">${esc(c.name)}</div>
                    <div class="cphone">${esc(c.phone)}</div>
                    ${c.email?`<div class="cemail">${esc(c.email)}</div>`:''}
                </div>
                <div class="cacts" onclick="event.stopPropagation()">
                    <button class="act" onclick="location.href='tel:${c.phone}'" title="Qo'ng'iroq">📞</button>
                    <button class="act del" onclick="delContact(${c.id})" title="O'chirish">✕</button>
                </div>
            </div>`;
        }
    }
    grid.innerHTML=html;
}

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