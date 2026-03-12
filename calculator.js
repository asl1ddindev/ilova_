let cur='0', expr='', reset=false;

function upd(){
    const el=document.getElementById('disp');
    el.textContent=cur;
    el.style.fontSize=cur.length>13?'28px':cur.length>10?'36px':'52px';
    document.getElementById('expr').textContent=expr;
}

function p(b){
    const nums='0123456789', ops='+-*/';
    if(b==='C'){cur='0';expr='';reset=false;}
    else if(b==='⌫'){if(reset){cur='0';reset=false;}else cur=cur.length>1?cur.slice(0,-1):'0';}
    else if(b==='%'){cur=String(parseFloat(cur)/100);reset=true;}
    else if(nums.includes(b)){if(reset){cur=b;reset=false;}else cur=cur==='0'?b:cur+b;}
    else if(b==='.'){if(reset){cur='0.';reset=false;}else if(!cur.includes('.'))cur+='.';}
    else if(ops.includes(b)){expr=cur+' '+(b==='*'?'×':b==='/'?'÷':b);reset=true;}
    else if(b==='='){
        if(!expr)return;
        const raw=expr.replace('×','*').replace('÷','/');
        const [n,op]=raw.split(' ');
        try{
            const res=eval(n+op+cur);
            expr=raw+' '+cur+' =';
            cur=String(parseFloat(res.toFixed(10)));
            reset=true;
        }catch{cur='Xato';reset=true;}
    }
    upd();
}

document.addEventListener('keydown',e=>{
    if('0123456789'.includes(e.key))p(e.key);
    else if('+-*/'.includes(e.key))p(e.key);
    else if(e.key==='Enter'||e.key==='=')p('=');
    else if(e.key==='Backspace')p('⌫');
    else if(e.key==='Escape')p('C');
    else if(e.key==='.')p('.');
});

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