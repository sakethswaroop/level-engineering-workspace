(() => {
  const api = window.levelAPI;
  if (!api) return;
  const { get, put } = api;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const palettes = [
    ['Ocean','#2675f5'],['Sky','#159bd2'],['Cobalt','#3153d8'],['Indigo','#5655c9'],['Violet','#8051d5'],['Orchid','#b04db4'],['Plum','#934b78'],['Rose','#c84e70'],['Coral','#dd614e'],['Peach','#d67c54'],['Amber','#b87322'],['Gold','#a88312'],['Lime','#748d24'],['Forest','#318462'],['Sage','#528270'],['Mint','#279889'],['Teal','#168b9a'],['Cyan','#168baa'],['Slate','#60758a'],['Graphite','#555d6d'],['Lavender','#8c78d5'],['Berry','#a63f68'],['Terracotta','#ad5948'],['Moss','#6d783d'],['Custom',null]
  ];
  const paletteRow = document.querySelector('.palette-row');
  if (paletteRow) {
    paletteRow.classList.add('palette-grid');
    paletteRow.innerHTML = palettes.map(([name,color]) => color
      ? `<button class="swatch" type="button" data-label="${name}" aria-label="${name} color" style="--swatch:${color}" data-color="${color}"></button>`
      : `<label class="swatch custom-swatch" data-label="Custom" style="--swatch:#7b8492"><input id="customAccent" type="color" aria-label="Choose custom accent color" value="#2675f5"></label>`).join('');
    const colorToSurface = c => { const h=c.replace('#','');const rgb=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));const dark=document.body.classList.contains('dark'),base=dark?[17,19,24]:[255,255,255],mix=dark?.22:.88;return `#${rgb.map((v,i)=>Math.round(base[i]*(1-mix)+v*mix).toString(16).padStart(2,'0')).join('')}`; };
    const applyColor = (name,color) => { document.body.dataset.palette=name.toLowerCase().replace(/[^a-z]/g,'');document.body.style.setProperty('--blue',color);document.body.style.setProperty('--blue2',colorToSurface(color));document.querySelector('meta[name=theme-color]').content=color;put('paletteChoice',{name,color});document.querySelectorAll('.swatch').forEach(b=>{const on=b.dataset.color===color||(b.classList.contains('custom-swatch')&&name==='Custom');b.classList.toggle('selected',on);if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String(on));});const status=document.querySelector('#paletteStatus');if(status)status.textContent=`${name} palette selected`; };
    paletteRow.addEventListener('click',e=>{const b=e.target.closest('button.swatch');if(b)applyColor(b.dataset.label,b.dataset.color);});
    document.querySelector('#customAccent')?.addEventListener('input',e=>applyColor('Custom',e.target.value));
    const saved=get('paletteChoice',null);applyColor(saved?.name||'Ocean',saved?.color||'#2675f5');const repaint=()=>{const p=get('paletteChoice',null);if(p)applyColor(p.name,p.color);};document.querySelector('#themeBtn')?.addEventListener('click',()=>setTimeout(repaint,0));document.querySelector('#lightTheme')?.addEventListener('click',()=>setTimeout(repaint,0));document.querySelector('#darkTheme')?.addEventListener('click',()=>setTimeout(repaint,0));
  }

  // Show every roadmap title before a chapter is opened.
  document.querySelectorAll('#chapters .chapter').forEach((row,i)=>{const name=row.querySelector('h3')?.textContent?.replace(/^Semester\s+\d+\s*·\s*/,'');const summary=row.querySelector('summary');if(summary&&name)summary.innerHTML=`<span class="chapter-number">${String(i+1).padStart(2,'0')}</span><span class="chapter-title">${esc(name)}</span><span aria-hidden="true">＋</span>`;});

  // First-run setup reuses the same questions and values as Profile.
  const fields=['branch','semester','experience','interest','goal','hours'];
  const profile=get('profile',null);
  if(!profile){
    const labels={branch:'Engineering branch',semester:'Year / semester',experience:'Programming experience',interest:'Main interest',goal:'Career goal',hours:'Study hours per week'};
    const setup=document.createElement('section');setup.id='levelOnboarding';setup.className='setup-overlay';
    setup.innerHTML=`<div class="setup-card"><div class="eyebrow">Welcome to Level</div><h1>Let’s shape your study route.</h1><p class="subtle">These are the same questions in Profile. You can change your answers any time.</p><form id="setupForm" class="form-grid">${fields.map(id=>{const source=document.getElementById(id);return `<label><span class="label">${labels[id]}</span><select required name="${id}">${[...source.options].map(o=>`<option>${esc(o.textContent)}</option>`).join('')}</select></label>`}).join('')}<button class="btn" style="grid-column:1/-1" type="submit">Save and open Level</button></form></div>`;
    document.body.append(setup);
    document.querySelector('#setupForm').addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));put('profile',data);fields.forEach(id=>{const el=document.getElementById(id);el.value=data[id];});document.querySelector('#suggestion').textContent=`A ${data.hours}-hour weekly route for ${data.interest.toLowerCase()} starts with ${data.experience==='New to coding'?'Programming foundations':'a project that builds on your experience'}.`;setup.remove();});
  } else { fields.forEach(id=>{const el=document.getElementById(id);if(el&&profile[id])el.value=profile[id];}); }

  // Study-plan editor: note files are parsed locally; only extracted topic names and schedule are saved.
  const planner=document.querySelector('#overview');
  const planModal=document.createElement('dialog');planModal.className='plan-dialog';planModal.innerHTML=`<form id="planForm" method="dialog"><div class="eyebrow">Study plan</div><h2>Plan an exam</h2><p class="subtle">Add your subject, exam date, and daily time. Upload PDF, Word, text, or Markdown notes, or paste topics. Notes are read on this device; the original files are not uploaded or saved.</p><label><span class="label">Subject / exam name</span><input class="field" name="subject" required maxlength="80" placeholder="e.g. Engineering Physics"></label><div class="form-grid"><label><span class="label">Exam date</span><input class="field" name="examDate" type="date" required></label><label><span class="label">Minutes per day</span><input class="field" name="dailyMinutes" type="number" min="15" max="600" value="60" required></label></div><label><span class="label">Upload notes</span><input class="field" name="notes" type="file" accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,text/markdown"></label><label><span class="label">Topics (optional if notes uploaded)</span><textarea name="topics" placeholder="One unit or topic per line"></textarea></label><p id="planError" class="plan-error" aria-live="polite"></p><div class="dialog-actions"><button class="btn quiet" type="button" id="cancelPlan">Cancel</button><button class="btn" type="submit">Build daily plan</button></div></form>`;
  document.body.append(planModal);
  document.querySelector('#addExam').onclick=()=>{const f=document.querySelector('#planForm');f.reset();f.elements.dailyMinutes.value=60;f.elements.examDate.min=localToday();planModal.showModal();};
  document.querySelector('#cancelPlan').onclick=()=>planModal.close();
  const parseTopics = text => {
    const raw=text.split(/\r?\n/).flatMap(line=>line.split(/\s+[•|]\s+/)).map(x=>x.replace(/^\s*(?:#{1,6}\s*|(?:unit|chapter|module|topic)\s*\d*\s*[:.\-)]?\s*|\d+[.)]\s*)/i,'').replace(/\s+/g,' ').trim()).filter(x=>x.length>2&&x.length<120);
    let selected=raw.filter(x=>x.split(' ').length<=12);
    if(!selected.length) selected=text.split(/[.!?;]\s+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(x=>x.length>8&&x.length<120);
    return [...new Set(selected.map(x=>x.replace(/[•*-]+$/,'').trim()).filter(Boolean))].slice(0,100);
  };
  async function readNotes(file){
    if(file.size>20*1024*1024)throw Error('Please choose a file smaller than 20 MB.');
    const ext=file.name.toLowerCase().split('.').pop();
    if(['txt','md'].includes(ext))return file.text();
    if(ext==='docx'){if(!window.mammoth)throw Error('Word note reader is not available.');return (await window.mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()})).value;}
    if(ext==='pdf'){const lib=await import('./vendor/pdf.mjs');lib.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdf.worker.mjs',document.baseURI).href;const pdf=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;if(pdf.numPages>100)throw Error('This PDF has more than 100 pages. Please use a shorter set of notes.');let parts=[];for(let n=1;n<=pdf.numPages;n++){const page=await pdf.getPage(n),content=await page.getTextContent();parts.push(content.items.map(item=>item.str+(item.hasEOL?'\n':' ')).join(''));}return parts.join('\n');}
    throw Error('Choose a PDF, DOCX, TXT, or Markdown file.');
  }
  const localToday=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);};
  const planKeyFor=(day,topic,i)=>`${day}:${i}:${topic}`;
  const makeSchedule=(examDate,topics,minutes)=>{const start=new Date();start.setHours(0,0,0,0);const end=new Date(`${examDate}T12:00:00`);const span=Math.min(365,Math.max(1,Math.ceil((end-start)/86400000)));const schedule=[];for(let d=0;d<span;d++){const date=new Date(start);date.setDate(start.getDate()+d);const dayKey=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,10);const remaining=span-d;const topic=topics[Math.min(topics.length-1,Math.floor(d*topics.length/span))];const task=remaining<=2?`Final review: ${topic}`:d>0&&d%4===3?`Closed-book recall and practice: ${topic}`:`Study and summarize: ${topic}`;schedule.push({date:dayKey,task,minutes});}return schedule;};
  const renderPlan=()=>{
    const plan=get('examPlan',null),list=document.querySelector('#sessionList');if(!list)return;if(!plan){list.innerHTML='<div class="session"><div><b>No daily tasks yet</b><small>Use ＋ Add exam above to create a plan from your notes or syllabus.</small></div></div>';return;}
    const end=new Date(`${plan.examDate}T12:00:00`),schedule=plan.schedule||makeSchedule(plan.examDate,plan.topics,plan.dailyMinutes);
    const upcoming=schedule.map((item,i)=>({item,i})).filter(x=>x.item.date>=localToday());list.innerHTML=upcoming.slice(0,21).map(({item,i})=>{const key=planKeyFor(item.date,item.task,i);const done=(get('studyDone',[])||[]).includes(key);return `<div class="session"><input class="check plan-check" type="checkbox" data-plan-key="${esc(key)}" ${done?'checked':''}><div style="flex:1"><b>${esc(item.task)}</b><small>${new Date(`${item.date}T12:00:00`).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})} · ${item.minutes} min</small></div></div>`}).join('')+(upcoming.length>21?`<p class="subtle">Showing the next 21 days. Your plan continues through ${new Date(`${plan.examDate}T12:00:00`).toLocaleDateString()}.</p>`:'');
    const name=document.querySelector('#examName');if(name)name.textContent=plan.subject;
    const examCard=document.querySelector('#examName')?.parentElement;const sub=examCard?.querySelector('.subtle');if(sub)sub.textContent=`Exam date · ${end.toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})} · ${plan.topics.length} topics from your syllabus`;
    const stats=examCard?.querySelectorAll('.exam-stats b');if(stats?.length>=2){stats[0].textContent=Math.max(0,Math.ceil((end-new Date(new Date().setHours(0,0,0,0)))/86400000));stats[1].textContent=(schedule.reduce((n,x)=>n+x.minutes,0)/60).toFixed(1);}
    const checks=(get('studyDone',[])||[]),doneCount=schedule.filter((item,i)=>checks.includes(planKeyFor(item.date,item.task,i))).length;const completed=document.querySelector('#sessionsDone');if(completed)completed.textContent=`${Math.round(doneCount/Math.max(1,schedule.length)*100)}%`;
  };
  window.renderStudyPlan=renderPlan;renderPlan();
  document.querySelector('#planForm').addEventListener('submit',async e=>{
    e.preventDefault();const form=e.currentTarget,error=document.querySelector('#planError');error.textContent='Reading notes on this device…';
    try{let text=form.elements.topics.value||'';const file=form.elements.notes.files?.[0];if(file)text+=`\n${await readNotes(file)}`;const topics=parseTopics(text);if(!topics.length)throw Error('Upload notes or enter at least one topic.');const examDate=form.elements.examDate.value;if(!examDate||examDate<localToday())throw Error('Choose today or a future exam date.');
      const old=get('examPlan',null);const dailyMinutes=+form.elements.dailyMinutes.value;put('examPlan',{subject:form.elements.subject.value.trim(),examDate,dailyMinutes,topics,schedule:makeSchedule(examDate,topics,dailyMinutes),createdAt:new Date().toISOString()});if(old?.subject!==form.elements.subject.value.trim())put('studyDone',[]);planModal.close();renderPlan();window.go('overview');
    }catch(err){error.textContent=err.message||'Could not read the notes. Try a text file or paste the topics.';}
  });
  document.addEventListener('change',e=>{if(e.target.matches('.plan-check')){const saved=get('studyDone',[])||[],key=e.target.dataset.planKey;put('studyDone',e.target.checked?[...new Set([...saved,key])]:saved.filter(x=>x!==key));renderPlan();}});
})();
