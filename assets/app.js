'use strict';
const vehicles=[...document.querySelectorAll('.vehicle')],filters=[...document.querySelectorAll('.filter')],search=document.getElementById('search');
let current='all',lastTrigger=null;
function refresh(){
 const query=search.value.trim().toLowerCase();let count=0;
 for(const v of vehicles){const visible=(current==='all'||current===v.dataset.key)&&v.dataset.search.includes(query);v.hidden=!visible;if(visible)count++;}
 filters.forEach(b=>{const active=b.dataset.filter===current;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 document.getElementById('results').textContent=count+' vehicle '+(count===1?'category':'categories');
 document.getElementById('empty').hidden=count!==0;
}
filters.forEach(b=>b.addEventListener('click',()=>{current=b.dataset.filter;refresh();}));
search.addEventListener('input',refresh);
document.getElementById('reset').addEventListener('click',()=>{current='all';search.value='';refresh();filters[0].focus();});
const dialog=document.getElementById('dialog');
function showDetail(key,trigger){
 const d=categories[key];lastTrigger=trigger;
 document.getElementById('dialog-title').textContent=d.title;
 document.getElementById('dialog-description').textContent=d.description;
 const image=document.getElementById('dialog-image');image.src='assets/'+key+'.webp';image.alt=d.alt;
 document.getElementById('dialog-list').replaceChildren(...d.items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 dialog.showModal();dialog.querySelector('.close').focus();
}
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>showDetail(b.dataset.detail,b)));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>lastTrigger?.focus());
const choices={family:['suv','sedan'],commute:['sedan','electric'],utility:['truck','suv'],premium:['luxury','suv'],performance:['sports','luxury'],electric:['electric']};
const form=document.getElementById('finder-form'),result=document.getElementById('finder-result'),recs=document.getElementById('recommendations');
form.addEventListener('change',()=>{result.hidden=true;});
form.addEventListener('submit',e=>{
 e.preventDefault();const selected=form.querySelector('input[name="purpose"]:checked');
 if(!selected||!choices[selected.value])return;
 document.getElementById('recommendation-title').textContent='Explore these vehicle categories:';
 recs.replaceChildren(...choices[selected.value].map(k=>{
  const b=document.createElement('button');b.type='button';b.className='recommendation';b.textContent=categories[k].title+' ↗';b.addEventListener('click',()=>showDetail(k,b));return b;
 }));
 result.hidden=false;
});
const nav=document.getElementById('nav'),menu=document.getElementById('menu');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.querySelector('span').textContent='−';}else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();refresh();
