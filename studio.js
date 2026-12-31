'use strict';
const panel=$('#panel'), bodyPanel=$('#bodyPanel');
const projects=all('.projects article');
const titles=projects.map(x=>x.querySelector('h3').textContent);
const email=$('#contact a').href.slice(7);
const profile='https://github.com/Varshith47';
const portfolio='https://varshith47.github.io/varshith/';
const tools={ask:'Ask Varshith',recruit:'Recruiter view',github:'GitHub activity',terminal:'Developer terminal',model:'Explore in 3D',resume:'Choose a résumé',contact:'Write an enquiry',share:'Share portfolio',settings:'Preferences',journey:'Coding journey',stats:'Activity on this device',palette:'Quick actions'};
const links={work:'Selected projects',about:'About & skills',experience:'Experience & education',contactSection:'Contact details'};
const palette={Lime:['#bafa62','#396805'],Purple:['#c7a6ff','#6234a7'],Cyan:['#6deaef','#006d78'],Orange:['#ffb065','#944300']};
const career='Currently interning at InAmigos Foundation, where I built a multilingual awareness website and FirstRound. I also documented 12 website improvements. I completed a six-month manual testing internship at Techify Labs from April to September 2025.';
const education='B.Tech in Computer Science and Engineering (AI & ML) at Christu Jyothi Institute of Technology & Science, Jangaon. Expected graduation in 2027.';
const routes=[
 [['Lecture','Video captions or a pasted transcript supply the source material.'],['Flask','The server organises lectures and stores revision projects in SQLite.'],['Revision','Generate slides, practise flashcards and review missed questions.']],
 [['Roster','The admin imports a spreadsheet and defines hall dimensions.'],['Allocation','Flask assigns students sequentially or in a random order.'],['Seat map','Students look up their seat and admins export hall plans as PDFs.']],
 [['Studio','The studio signs in through Supabase and sets up the event.'],['Event','Next.js reads the saved theme, schedule and external stream link.'],['Broadcast','Guests get a viewing page. The studio gets a separate OBS overlay.']],
 [['Inputs','Start with a job description and résumé text.'],['Matching','The Python pipeline compares candidate profiles with job requirements.'],['Review','Rankings and explanations help a recruiter inspect the evidence.']],
 [['Counter','Staff open a timed swim session or add items to the cart.'],['Records','PHP and MySQL manage customer, session and inventory records.'],['Reporting','The dashboard brings together sales and payment information.']],
 [['Language','Visitors choose an English, Hindi or Telugu HTML page.'],['Interest','Browser-side JavaScript filters six programmes by interest.'],['Volunteer','Visitors continue to the official foundation form.']],
 [['Choose','Pick a topic or draw five questions across all three tracks.'],['Practise','The browser checks each answer and explains it immediately.'],['Retry','Missed questions form a shorter round. Full-round scores stay on the device.']]
];
let cleanup=()=>{};
function read(key,fallback){try{return JSON.parse(localStorage.getItem('vr3-'+key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem('vr3-'+key,JSON.stringify(value))}catch{}}
const stats=read('usage',{views:0,hits:{}});
stats.views++;save('usage',stats);
function el(type,label,cls){
  const item=document.createElement(type);item.textContent=label;
  if(cls)item.className=cls;return item;
}
function button(label,fn,cls){
  const item=el('button',label,cls);item.type='button';item.onclick=fn;return item;
}
function chips(container,options){
  const group=el('div','','chipset');container.append(group);
  options.forEach(([label,fn])=>group.append(button(label,fn)));return group;
}
function setAccent(name){
  const colors=palette[name]||palette.Lime;
  const css=document.documentElement.style;
  css.setProperty('--lime',colors[0]);css.setProperty('--accent',document.documentElement.classList.contains('light')?colors[1]:colors[0]);
  save('color',name);
}
setAccent(read('color','Lime'));
$('#theme').addEventListener('click',()=>setAccent(read('color','Lime')));
projects.forEach((card,i)=>{
  card.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>{
    stats.hits[i]=(stats.hits[i]||0)+1;save('usage',stats);
    const box=el('section','','flow');
    const desc=el('p',routes[i][0][1]);desc.setAttribute('aria-live','polite');
    const flow=el('div','','path');
    box.append(el('h4','How it works'),flow,desc);
    routes[i].forEach(([label,detail],n)=>{
      if(n)flow.append('→');
      const part=button(label,()=>{
        for(const x of flow.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===part));
        desc.textContent=detail;
      });
      part.setAttribute('aria-pressed',String(!n));flow.append(part);
    });
    $('.story').append(box);
  }));
});
function shut(){if(panel.open)panel.close();if(dialog.open)dialog.close()}
function project(i){shut();projects[i].querySelector('[data-case]').click()}
function run(key){
  if(key.startsWith('project-'))return project(Number(key.slice(8)));
  if(links[key]){
    shut();const section=$('#'+(key==='contactSection'?'contact':key));
    section.scrollIntoView();section.tabIndex=-1;section.focus({preventScroll:true});return;
  }
  if(!Object.hasOwn(tools,key))return;
  menu(false);cleanup();cleanup=()=>{};
  if(dialog.open)dialog.close();
  const title=el('h2',tools[key]);title.id='panelName';
  bodyPanel.replaceChildren(title);$('#homeMenu').hidden=key==='palette';
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  views[key]();
  const target=bodyPanel.querySelector('input:not([type=range]),canvas,select,button,a')||$('#exit');
  target.focus({preventScroll:true});
}
panel.onclose=()=>{if(!panel.open){cleanup();cleanup=()=>{}}};
$('#exit').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close()};
all('[data-tool]').forEach(b=>b.addEventListener('click',()=>run(b.dataset.tool)));
all('[data-feature]').forEach(b=>b.onclick=()=>project(Number(b.dataset.feature)));
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();run('palette')}
});
function quick(){
  bodyPanel.insertAdjacentHTML('beforeend','<input type="search" aria-label="Search actions" placeholder="Search projects, tools or sections…" autocomplete="off"><div id="list"></div>');
  const actions=Object.entries({...tools,...links}).filter(([k])=>k!=='palette');
  titles.forEach((title,i)=>actions.push(['project-'+i,title]));
  const input=$('#bodyPanel input'),list=$('#list');
  input.oninput=()=>{
    list.replaceChildren();
    for(const [k,v] of actions)if((v+' '+k).toLowerCase().includes(input.value.toLowerCase().trim()))list.append(button(v,()=>run(k),'choice'));
    if(!list.children.length)list.append(el('p','No results. Try “résumé”, “AI” or “contact”.'));
  };
  input.oninput();
  bodyPanel.onkeydown=e=>{
    if(!list.isConnected)return;
    const choices=[input,...list.querySelectorAll('button')];
    if(e.key==='Enter'&&e.target===input){e.preventDefault();choices[1]?.click()}
    if(['ArrowDown','ArrowUp'].includes(e.key)){
      e.preventDefault();choices[(choices.indexOf(e.target)+(e.key==='ArrowUp'?-1:1)+choices.length)%choices.length].focus();
    }
  };
  cleanup=()=>bodyPanel.onkeydown=null;
}
const answers=[
 [/intern|techify|experience|testing|quality|\bqa\b/,career,'experience'],
 [/education|college|graduate|graduation|degree|study|university|location|based|where/,education,'experience'],
 [/hire|contact|email|available|availability|reach|collaborat/,'I’m interested in internships and graduate roles in development, applied AI and QA. Email '+email+' to discuss dates or a role.','contact'],
 [/resume|résumé|\bcv\b/,'Choose a general, AI, full-stack or QA résumé. You can save each one as a PDF.','resume'],
 [/hackathon|leader/,'I led a team during the eight-hour hackathon at CJITS.','journey'],
 [/\bai\b|machine learning|\bml\b|nlp/,'My applied AI projects include StudyDeck AI for lecture revision and Talent Match for explaining résumé matches. My tools include Python, Scikit-learn and language model APIs.','project-0'],
 [/skills?|stack|technolog|languages?|programming|python/,'I use Python, JavaScript, TypeScript, PHP, Java and SQL. My web projects use Flask, Next.js and relational databases.','about'],
 [/projects?|built|work|developed|apps/,'Featured projects include '+titles.join(', ')+'. Ask about one by name.','work'],
 [/hello|^hi\b|about|who|yourself|varshith/,'I’m Varshith, a final-year CSE student in Jangaon interested in web development, applied AI and software testing.','recruit']
];
function answer(q){
  const text=q.toLowerCase().trim(),compact=text.replace(/[^a-z]/g,'');
  const i=['studydeck','seatwise','wedlive','talentmatch','aquadesk','inamigos','firstround'].findIndex(t=>compact.includes(t));
  if(i>=0)return [(i===5?'My current internship is with InAmigos Foundation. ':'')+projects[i].querySelector('template').content.querySelector('p').textContent,'project-'+i];
  const match=answers.find(([re])=>re.test(text));
  return match?match.slice(1):['I don’t have that detail in the portfolio. Try a project name, skills, education or internship experience.','contact'];
}
function conversation(terminal){
  const form=el('form','',terminal?'console':'chat');
  form.innerHTML='<div class="log" role="log" aria-live="polite"></div><div class="compose"><input maxlength="280" required autocomplete="off"><button class="primary">'+(terminal?'Run':'Ask')+'</button></div>';
  const log=form.querySelector('.log'),input=form.querySelector('input');
  input.placeholder=terminal?'Type help or projects':'Ask about my work…';input.setAttribute('aria-label',input.placeholder);
  const history=[];let cursor=0;
  const commands={about:'about',skills:'about',experience:'experience',projects:'work',github:'github',resume:'resume',hire:'contact',recruit:'recruit',share:'share','3d':'model',ask:'ask',theme:'settings'};
  const help='Commands: '+Object.keys(commands).join(', ')+', clear, help. Use ↑ and ↓ for history.';
  log.append(el('div',terminal?help:'What would you like to know about Varshith?'));
  bodyPanel.append(el('p',terminal?'A simulated shell for exploring this portfolio.':'A local guide using published portfolio facts. Questions stay in this tab.'),form);
  function send(q){
    q=q.trim();if(!q)return;
    log.append(el('div',(terminal?'vr:~$ ':'You • ')+q,'mine'));input.value='';
    if(terminal){
      history.push(q);cursor=history.length;
      const cmd=q.toLowerCase();
      if(cmd==='clear')log.replaceChildren();
      else if(Object.hasOwn(commands,cmd))return run(commands[cmd]);
      else log.append(el('div',cmd==='help'?help:'Unknown command. Type help to see the list.'));
    }else{
      const [response,key]=answer(q);log.append(el('div',response));
      log.append(button((tools[key]||links[key]||titles[Number(key.slice(8))])+' ↗',()=>run(key),'read'));
    }
    log.scrollTop=log.scrollHeight;input.focus();
  }
  form.onsubmit=e=>{e.preventDefault();send(input.value)};
  input.onkeydown=e=>{
    if(!terminal||!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();cursor=Math.min(history.length,Math.max(0,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||'';
  };
  chips(bodyPanel,(terminal?['projects','skills','github','hire']:['Internships','AI projects','Skills','Contact']).map(q=>[q,()=>send(q)]));
}
function resumeChoices(){
  for(const [key,label] of [['general','General résumé'],['web','Full-stack development'],['ai','AI & machine learning'],['qa','Manual testing & QA']]){
    const link=el('a',label,'choice');link.href='resume.html?focus='+key;bodyPanel.append(link);
  }
}
function recruit(){
  bodyPanel.append(el('p',education),el('p',career,'info'),el('h3','Relevant work'));
  chips(bodyPanel,[0,1,6,3,5].map(i=>[titles[i],()=>project(i)]));
  bodyPanel.append(el('h3','Role-specific résumés'));resumeChoices();
  const connect=el("a","LinkedIn ↗","choice");connect.href="https://www.linkedin.com/in/varshith-reddy-711580274/";bodyPanel.append(connect);
  bodyPanel.append(button('Get in touch',()=>run('contact'),'primary'));
}
function compose(){
  bodyPanel.insertAdjacentHTML('beforeend','<p>Prepare a message to '+email+'. Review and send it in your email app.</p><form id="letter"><label>Your name<input name="sender" required maxlength="70" autocomplete="name"></label><label>Reply email<input name="reply" type="email" required maxlength="150" autocomplete="email"></label><label>Subject<input name="subject" required maxlength="100"></label><label>Message<textarea name="message" required maxlength="1100" rows="4"></textarea></label><button class="primary">Open email draft ↗</button></form>');
  $('#letter').onsubmit=e=>{
    e.preventDefault();const data=Object.fromEntries(new FormData(e.target));
    const content=data.message+'\n\n'+data.sender+'\n'+data.reply;
    location.href='mailto:'+email+'?subject='+encodeURIComponent(data.subject)+'&body='+encodeURIComponent(content);
  };
}
async function github(){
  const area=el('div','Loading public GitHub repositories…');
  const link=el('a','@Varshith47 on GitHub ↗');link.href=profile;bodyPanel.append(area,link);
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
  cleanup=()=>controller.abort();
  function render(data,caption){
    area.replaceChildren(el('small',caption));const metrics=el('div','','meter');area.append(metrics);
    for(const [label,n] of [['Public repos',data.length],['Stars',data.reduce((s,x)=>s+x.stargazers_count,0)],['Forks',data.reduce((s,x)=>s+x.forks_count,0)]]){
      const item=el('span',label);item.prepend(el('b',n));metrics.append(item);
    }
    area.append(el('h3','Recent pushes'));
    for(const x of data.slice(0,5)){
      const a=el('a',x.name+' · '+new Date(x.pushed_at).toLocaleDateString('en-IN'),'choice');a.href=profile+'/'+encodeURIComponent(x.name);area.append(a);
    }
  }
  try{
    const res=await fetch('https://api.github.com/users/Varshith47/repos?per_page=100&sort=pushed&type=owner',{signal:controller.signal});
    if(!res.ok)throw Error();
    const data=await res.json();
    if(!data.length)throw Error();
    render(data,'Live from GitHub • up to 100 repositories');save('repos',{time:Date.now(),data});
  }catch{
    const cache=read('repos',null);
    if(cache)render(cache.data,'Cached on '+new Date(cache.time).toLocaleDateString());
    else{
      area.replaceChildren(el('p','Live counts are unavailable. Browse the project repositories directly.'));
      for(const card of projects){const a=el('a',card.querySelector('h3').textContent,'choice');a.href=card.querySelector('a').href;area.append(a)}
    }
  }finally{clearTimeout(timer)}
}
function preferences(){
  bodyPanel.append(el('h3','Accent colour'));
  const group=el('div','','swatches');bodyPanel.append(group);
  for(const [name,colors] of Object.entries(palette)){
    const b=button(name,()=>{setAccent(name);run('settings')});b.style.setProperty('--sw',colors[0]);b.setAttribute('aria-pressed',String(read('color','Lime')===name));group.append(b);
  }
  chips(bodyPanel,[[document.documentElement.classList.contains('light')?'Use dark mode':'Use light mode',()=>{$('#theme').click();run('settings')}],['Device activity',()=>run('stats')]]);
  bodyPanel.append(el('h3','Portfolio language'));
  chips(bodyPanel,[['English','en'],['हिन्दी','hi'],['తెలుగు','te']].map(([label,key])=>[label,()=>{save('language',key);location.reload()}]));
  bodyPanel.append(el('small','Navigation and portfolio overview change language. Technical walkthroughs, tools and résumés use English.'));
}
const views={
 palette:quick,ask:()=>conversation(false),terminal:()=>conversation(true),recruit,github,resume:resumeChoices,contact:compose,settings:preferences,
 model(){
   bodyPanel.insertAdjacentHTML('beforeend','<canvas id="modelCanvas" tabindex="0" aria-label="3D code stack. Drag or use arrow keys to rotate."></canvas><label>Layer spacing<input id="spread" type="range" min="0" max="100" value="65"></label><div class="flex"><button class="outline" id="resetModel">Reset</button><small>Drag or use arrow keys to rotate</small></div>');
   cleanup=stackViewer($('#modelCanvas'),$('#spread'),$('#resetModel'));
 },
 share(){
   bodyPanel.insertAdjacentHTML('beforeend','<img id="qr" src="media/share.svg" alt="QR code for the live portfolio"><a href="'+portfolio+'">'+portfolio+'</a><div class="flex"><button class="primary" id="shareLink">Copy link</button><a download="Varshith-QR.svg" href="media/share.svg">Save QR code ↓</a></div>');
   $('#shareLink').onclick=async()=>{try{await navigator.clipboard.writeText(portfolio);$('#shareLink').textContent='Copied'}catch{$('#shareLink').textContent='Select the URL above'}};
 },
 journey(){
   bodyPanel.append(el('p','I learned to test application flows at Techify Labs, led a team at the CJITS eight-hour hackathon and now build tools for students, studios and community organisations.'),el('h3','Follow the projects'));
   chips(bodyPanel,[1,0,2,5].map(i=>[titles[i],()=>project(i)]));
   bodyPanel.append(button('GitHub activity →',()=>run('github'),'read'));
 },
 stats(){
   bodyPanel.append(el('p','Only this browser’s activity is stored here. No visitor data is sent to an analytics provider.'),el('h3',stats.views+' page loads'),el('p','Project opens'));
   for(const [i,n] of Object.entries(stats.hits).sort((a,b)=>b[1]-a[1]))bodyPanel.append(el('div',titles[i]+' · '+n));
   if(!Object.keys(stats.hits).length)bodyPanel.append(el('small','Open a project to see it here.'));
   chips(bodyPanel,[['Clear device counts',()=>{stats.views=0;stats.hits={};save('usage',stats);run('stats')}]]);
 }
};

// Public credentials can be added as {title, image, verification} after approval.
const credentials=[];
if(credentials.length){
  const heading=el('h3','Certificates');
  $('.timeline').append(heading);
  for(const entry of credentials){
    $('.timeline').append(button(entry.title,()=>{
      shut();cleanup();cleanup=()=>{};
      const title=el('h2',entry.title);title.id='panelName';
      const image=new Image();image.src=entry.image;image.alt=entry.title;image.style.width='100%';
      const link=el('a','Full-size certificate ↗');link.href=entry.image;
      bodyPanel.replaceChildren(title,image,link);
      if(entry.verification){const a=el('a','Verify credential ↗');a.href=entry.verification;bodyPanel.append(el('br',''),a)}
      $('#homeMenu').hidden=false;panel.showModal();
    },'read'));
  }
}else{
  const a=el('a','Request hackathon certificates ↗','read');
  a.href='mailto:'+email+'?subject=Hackathon%20certificate%20request';
  $('.timeline').append(a);
}
function translateOverview(lang){
  if(!['hi','te'].includes(lang))return;
  document.documentElement.lang=lang;
  const t=(hi,te)=>lang==='hi'?hi:te;
  function set(selector,hi,te){
    const target=$(selector);
    const node=[...target.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());
    if(node)node.nodeValue=t(hi,te)+' ';
  }
  const nav=t(['प्रोजेक्ट','परिचय','अनुभव','संपर्क'],['ప్రాజెక్టులు','పరిచయం','అనుభవం','సంప్రదించండి']);
  all('nav a').forEach((a,i)=>a.textContent=nav[i]);
  set('.status','इंटर्नशिप और सहयोग के लिए उपलब्ध','ఇంటర్న్‌షిప్‌లు, సహకారానికి సిద్ధం');
  $('.hero h2').textContent=t('सॉफ्टवेयर डेवलपर और AI/ML छात्र','సాఫ్ట్‌వేర్ డెవలపర్ • AI/ML విద్యార్థి');
  $('.hero p').textContent=t('मैं ऐसे वेब ऐप बनाता हूँ जो पढ़ाई और रोज़मर्रा के काम आसान बनाते हैं। मेरे प्रोजेक्ट लेक्चर से नोट्स बनाने और परीक्षा में सीट खोजने में मदद करते हैं।','లెక్చర్ల నుంచి నోట్స్ తయారు చేయడం, పరీక్ష హాలులో సీటు కనుగొనడం వంటి పనులు సులభం చేసే వెబ్ యాప్‌లు రూపొందిస్తాను.');
  set('.intro .primary','प्रोजेक्ट देखें','ప్రాజెక్టులు');
  set('.intro .outline','भर्ती के लिए','రిక్రూటర్ల కోసం');
  set('#work h2','चुनिंदा प्रोजेक्ट','ఎంచుకున్న ప్రాజెక్టులు');
  set('#about h2','मेरी कार्यशैली','నా పని విధానం');
  $('#about p').textContent=t('मैं जनगांव, तेलंगाना में कंप्यूटर साइंस के अंतिम वर्ष का छात्र हूँ। मेरा विशेष क्षेत्र AI और मशीन लर्निंग है।','తెలంగాణలోని జనగామలో కంప్యూటర్ సైన్స్ చివరి సంవత్సరం చదువుతున్నాను. నా స్పెషలైజేషన్ AI, మెషిన్ లెర్నింగ్.');
  $('#about p+p').textContent=t('मैनुअल टेस्टिंग ने मुझे सिखाया कि उपयोगकर्ता कहाँ अटक सकते हैं। इसलिए StudyDeck में कैप्शन न मिलने पर ट्रांसक्रिप्ट पेस्ट करने का विकल्प है।','వినియోగదారులు ఎక్కడ ఇబ్బంది పడతారో ముందే ఆలోచించడం మాన్యువల్ టెస్టింగ్‌లో నేర్చుకున్నాను. అందుకే క్యాప్షన్లు లేనప్పుడు StudyDeckలో ట్రాన్స్‌క్రిప్ట్ పేస్ట్ చేయవచ్చు.');
  $('#experience h2').textContent=t('अनुभव और शिक्षा','అనుభవం, విద్య');
  const descriptions=t(['लेक्चर से स्लाइड बनाएँ और फ्लैशकार्ड व क्विज़ के साथ दोहराएँ।','स्प्रेडशीट से हॉल के अनुसार सीटें बाँटें और अपनी सीट खोजें।','शादी के लाइव प्रसारण के लिए अतिथि पेज और OBS ओवरले।','नौकरी की ज़रूरतों से बायोडाटा के कौशल की तुलना करें।','एक ही डैशबोर्ड पर स्विमिंग सेशन, स्टॉक और बिक्री देखें।','तीन भाषाओं में छह सामाजिक पहलों को जानें।'],['లెక్చర్ల నుంచి స్లైడ్లు తయారు చేసి ఫ్లాష్‌కార్డులు, క్విజ్‌లతో అభ్యాసం చేయండి.','స్ప్రెడ్‌షీట్ నుంచి పరీక్ష హాళ్లలో సీట్లు కేటాయించి మీ సీటు కనుగొనండి.','పెళ్లి ప్రత్యక్ష ప్రసారానికి అతిథుల పేజీ, OBS ఓవర్లే.','ఉద్యోగ అవసరాలతో రెజ్యూమేలోని నైపుణ్యాలను పోల్చండి.','స్విమ్మింగ్ సమయం, స్టాక్, అమ్మకాలు ఒకే చోట చూడండి.','ఆరు సామాజిక కార్యక్రమాలను మూడు భాషల్లో తెలుసుకోండి.']);
  projects.forEach((p,i)=>p.querySelector('p').textContent=descriptions[i]);
  set('#contact h2','संपर्क करें','సంప్రదించండి');
  $('#contact p').textContent=t('मैं सॉफ्टवेयर डेवलपमेंट, AI और टेस्टिंग में इंटर्नशिप और शुरुआती करियर के अवसर तलाश रहा हूँ।','సాఫ్ట్‌వేర్ డెవలప్‌మెంట్, AI, టెస్టింగ్‌లో ఇంటర్న్‌షిప్‌లు, ఉద్యోగ అవకాశాల కోసం చూస్తున్నాను.');
}
translateOverview(read('language','en'));
