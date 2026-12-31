'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];

function setTheme(light) {
  document.documentElement.classList.toggle('light',light);
  $('#theme').setAttribute('aria-pressed',String(light));
  $('meta[name="theme-color"]').content = light ? '#f8faf7' : '#0b0d0d';
}
try { setTheme(localStorage.getItem('vr-theme') === 'light'); } catch {}
$('#theme').onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('vr-theme',light?'light':'dark'); } catch {}
};
function menu(show) {
  $('#nav').classList.toggle('show',show);
  $('#menu').setAttribute('aria-expanded',String(show));
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('show'));
document.addEventListener('click',e=>{ if(!e.target.closest('#menu')) menu(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('show')){ menu(false); $('#menu').focus(); }
});
document.addEventListener('focusin',e=>{ if(!e.target.closest('header')) menu(false); });

const sections=all('main > section[id]');
function activeLink(){
  const current=sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*.34).pop();
  const id=scrollY+innerHeight>=document.documentElement.scrollHeight-3?'contact':current?.id;
  all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
}
window.addEventListener('scroll',activeLink,{passive:true});
activeLink();
all('[data-filter]').forEach(button=>{
  button.setAttribute('aria-pressed',String(button.dataset.filter==='all'));
  button.onclick=()=>{
    const filter=button.dataset.filter;
    all('article').forEach(card=>card.hidden=filter!=='all'&&!card.dataset.group.split(' ').includes(filter));
    all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  };
});

// Small, standalone examples. No personal data or external API calls.
const samples=[
  ['Flip flashcard','What is a context switch?','The operating system saves the current task’s state and restores another task’s state so it can run.'],
  ['Find the next seat','Student 16 of 24','Hall A, row 3, seat 4'],
  ['Switch view','Guest page · Wedding stream, programme and venue','OBS overlay · Couple names and studio branding over the broadcast'],
  ['Review missing skill','Role requires Python, SQL and Docker. The résumé mentions Python and SQL.','Check Docker experience with the candidate. A missing keyword alone does not establish a skill gap.'],
  ['Calculate total','Two swim caps at ₹100 each and one tube at ₹150','2 × ₹100 + ₹150 = ₹350'],
  ['Switch language','Choose your cause','अपनी रुचि से चुनें','మీ ఆసక్తికి తగిన సేవ'],
  ['Check answer','SQL · Which clause filters groups after aggregation?','HAVING filters grouped results. WHERE filters rows before grouping.']
];
const dialog=$('dialog');
all('[data-case]').forEach(button=>button.onclick=()=>{
  const card=button.closest('article');
  $('#project-title').textContent=card.querySelector('h3').textContent;
  $('dialog .meta').textContent=card.querySelector('.meta').textContent;
  $('.story').replaceChildren(card.querySelector('template').content.cloneNode(true));
  $('#repo').href=card.querySelector('a').href;
  const id=Number(button.dataset.case);
  const demos = ["https://studydeck.129.225.94.236.sslip.io/","https://exam-seating-allocation-system.onrender.com/",null,"https://hybrid-ai-ml-recruitment.onrender.com/login","https://pool-manegment.free.nf/","https://varshith47.github.io/inAmigos/","firstround/"];
  $("#demo").hidden = !demos[id];
  if(demos[id]) $("#demo").href = demos[id]; else $("#demo").removeAttribute("href");
  const [label,...states]=samples[id];
  const area=$('#sample');
  area.innerHTML='<small>INTERACTIVE EXAMPLE</small><p aria-live="polite"></p><button></button>';
  let i=0,student=16;
  const update=()=>{
    area.querySelector('p').textContent=id===1?'Student '+student+' → Hall A, row '+Math.ceil(student/6)+', seat '+((student-1)%6+1):states[i];
    area.querySelector('button').textContent=(i && (id===3||id===4||id===6)?'Reset':label)+' ↻';
  };
  area.querySelector('button').onclick=()=>{i=(i+1)%states.length;student=student%24+1;update();};
  update();
  dialog.showModal();
});
$('#dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
$('#copy').onclick=async()=>{
  const address=$('#contact a').href.slice(7);
  try{await navigator.clipboard.writeText(address);$('#feedback').textContent='Email copied.';}
  catch{
    const range=document.createRange();
    range.selectNodeContents($('#contact a'));
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    $('#feedback').textContent='Address selected. Use your device’s Copy command.';
  }
};
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  const box=$('.art'),object=$('.art img');
  box.onpointermove=e=>{
    const r=box.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    object.style.transform='perspective(900px) rotateX('+(-y*12)+'deg) rotateY('+(x*14)+'deg)';
  };
  box.onpointerleave=()=>object.style.transform='';
}
