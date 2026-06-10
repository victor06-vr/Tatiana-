
let comida='';
function go(n){document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));document.getElementById('p'+n).classList.add('active')}
const no=document.getElementById('no');
const msgs=['No 🙈','¿Segura? 🤭','Piénsalo 😘','🥺','Mejor Sí ❤️','Prometo compartir papitas 🍟'];
function mv(){no.style.left=(Math.random()*180)+'px';no.style.top=(Math.random()*8)+'px';no.textContent=msgs[Math.floor(Math.random()*msgs.length)]}
no.addEventListener('mouseenter',mv);no.addEventListener('touchstart',e=>{e.preventDefault();mv()});
function food(v){comida=v;go(4)}
function finish(extra){
let f=document.getElementById('fecha').value||'Por definir';
let h=document.getElementById('hora').value||'Por definir';
document.getElementById('sum').innerHTML=`<p>📅 ${f}</p><p>🕒 ${h}</p><p>${comida}</p><p>🍧 ${extra}</p><hr><p>Gracias por aceptar esta cita ❤️</p>`;
go(5);confetti();}
function confetti(){for(let i=0;i<50;i++){let d=document.createElement('div');d.className='conf';d.textContent=['💖','✨','💕','🎉'][Math.floor(Math.random()*4)];
d.style.left=Math.random()*100+'vw';d.style.top='-30px';d.style.animationDelay=(Math.random())+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),2500)}}
