// The coloring page on /drawing-book: pick a color, tap a shape.
{
 const cols=[['Red','#ff5a47'],['Orange','#ff9a2e'],['Yellow','#ffd23f'],['Green','#3fcb6b'],['Blue','#4db8ff'],['Purple','#a071ea'],['Pink','#f58bb8'],['White','#ffffff']];
 const paint=(svg,list)=>svg.querySelectorAll('[data-f]').forEach((e,i)=>e.setAttribute('fill',list[i%list.length]));
 const hue=n=>cols[n][1];
 const page=document.querySelector('#page svg'),pots=document.getElementById('pots');let cur=0;
 const start=()=>{paint(page,['#ffffff']);[...page.querySelectorAll('[data-f]')].slice(0,5).forEach((e,i)=>e.setAttribute('fill',hue([1,1,3,1,3][i])))};start();
 pots.innerHTML=cols.map((c,i)=>`<button type="button" style="background:${c[1]}" aria-label="${c[0]}" aria-pressed="${!i}" data-c="${i}"></button>`).join('')+'<button type="button" class="t" id="clear">Start over</button>';
 pots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='clear')return start();cur=+b.dataset.c;pots.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 page.addEventListener('click',e=>{if(e.target.dataset.f!==undefined)e.target.setAttribute('fill',hue(cur))});
}
