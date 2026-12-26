/* Finder choices stay in the live page. There is no tracking, storage or automatic submission. */
(() => {
 const finder=document.getElementById('find-path');
 if(finder){
  const routes={
   talk:{title:'Talk it through with Sofia.',description:'A 45-minute private online conversation for £49, by arrangement. Bring whatever is on your mind and make space to consider possible next steps.',href:'one-to-one.html',action:'Request a conversation',prefix:'You could use this time to talk about ',suffix:'. There is no fixed agenda.'},
   letters:{title:'Letters from Sofia.',description:'A physical letter each month, with emotional education, meaningful reflection and a practical exercise. Join the first-edition list to hear when subscriptions open.',href:'updates.html?interest=letters',action:'Join the first-edition list',prefix:'Future editions explore different themes, and you may find reflections on ',suffix:' particularly meaningful.'},
   sessions:{title:'Learn with Sofia.',description:'Explore free introductory sessions and focused paid masterclasses. Choose relevant subjects when requesting updates, rather than signing up for multiple things.',href:'updates.html?interest=sessions',action:'Get session updates',prefix:'You may find learning about ',suffix:' useful. You can choose which themes you want updates about.'},
   unsure:{title:'Start gently, with a free session.',description:'You do not need to choose a paid service or know exactly what you need. Find out when the next free introductory session is, and see whether Sofia’s approach feels right for you.',href:'updates.html?interest=free',action:'Find out when the next free session is',prefix:'You can begin exploring ',suffix:' at your own pace, without a commitment.'}
  };
  const topics={
   isolation:'isolation and connection',overwhelm:'overwhelm and emotional capacity',grief:'grief and changing expectations',identity:'identity and self-worth',guilt:'boundaries and guilt',confidence:'confidence and self-trust',parenting:'parenting and connection',send:'SEND parent wellbeing',disability:'navigating ADHD or disability',career:'balancing caring and career',change:'life transitions',growth:'personal growth and self-understanding'
  };
  const title=document.getElementById('route-title'),description=document.getElementById('route-description'),link=document.getElementById('route-link'),topic=document.getElementById('route-topic'),locationNote=document.getElementById('route-location-note'),actions=document.getElementById('route-actions'),result=document.getElementById('finder-result'),label=document.getElementById('result-label'),other=document.getElementById('feeling-other'),otherField=document.getElementById('other-feeling-field'),otherInput=document.getElementById('other-feeling');
  const formatTopics=items=>{
   if(!items.length)return '';
   if(items.length===1)return items[0];
   if(items.length===2)return items.join(' and ');
   const first=items.slice(0,3);return first.slice(0,-1).join(', ')+', and '+first[first.length-1]+(items.length>3?', together with the other themes you chose':'');
  };
  const dialog=document.getElementById('start-here'),nextButton=document.getElementById('show-next-step'),context=document.getElementById('step2-context');
  const panels=[...dialog.querySelectorAll('[data-finder-step]')],dots=[...dialog.querySelectorAll('[data-step-dot]')];
  let lastTrigger=null;
  const showStep=step=>{
   if(step===3&&nextButton.disabled)step=2;
   panels.forEach(el=>el.hidden=Number(el.dataset.finderStep)!==step);
   dots.forEach(el=>{
    const n=Number(el.dataset.stepDot);el.classList.toggle('active',n===step);el.classList.toggle('complete',n<step);
    if(n===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
   });
   const heading=document.getElementById(['','step1-title','step2-title','route-title'][step]);
   dialog.scrollTop=0;heading?.focus({preventScroll:true});
  };
  const open=trigger=>{
   if(dialog.open)return;
   lastTrigger=trigger||document.activeElement;
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
   showStep(1);
  };
  const close=()=>{if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');onClose()}};
  const onClose=()=>{
   if(location.hash==='#start-here')history.replaceState(null,'',location.pathname+location.search);
   if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});
  };
  dialog.addEventListener('close',onClose);
  dialog.addEventListener('click',event=>{
   const button=event.target.closest('button');
   if(!button)return;
   if(button.hasAttribute('data-finder-close'))close();
   else if(button.dataset.finderNext&&!button.disabled){render();showStep(Number(button.dataset.finderNext))}
   else if(button.dataset.finderBack)showStep(Number(button.dataset.finderBack));
  });
  document.addEventListener('click',event=>{
   const opener=event.target.closest('a[data-open-finder],a[href="index.html#start-here"],a[href="#start-here"]');
   if(!opener||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();open(opener);
  });
  window.addEventListener('hashchange',()=>{if(location.hash==='#start-here')open()});
  const render=()=>{
   otherField.hidden=!other.checked;otherInput.disabled=!other.checked;
   const picked=finder.querySelector('input[name="help"]:checked')?.value||'',route=routes[picked];
   const otherText=otherInput.value.trim().slice(0,90);
   const chosen=[...finder.querySelectorAll('input[name="feeling"]:checked')].map(el=>el.value==='other'?(otherText?'“'+otherText+'”':'the other experience you want to explore'):topics[el.value]).filter(Boolean);
   const selected=formatTopics(chosen);
   const region=finder.querySelector('#finder-region').value;
   nextButton.disabled=!route;
   context.textContent=selected?'Thinking about '+selected+', how would you like to explore this?':'Choose the next step that feels right for you.';
   result.classList.toggle('finder-result-initial',!route);actions.hidden=!route;
   if(!route){
    label.textContent='Your next step';title.textContent="It's okay to start where you are.";
    description.textContent='Choose how you would like to explore what feels familiar. We’ll show you a way to start, without needing to commit.';
    topic.hidden=!selected;topic.textContent=selected?'You selected themes around '+selected+'. Choose the type of connection or learning that feels useful.':'';
    locationNote.hidden=true;locationNote.textContent='';return;
   }
   label.textContent='A possible next step';title.textContent=route.title;description.textContent=route.description;link.textContent=route.action;link.href=route.href;
   topic.hidden=!selected;topic.textContent=selected?route.prefix+selected+route.suffix:'';
   let geographic='';
   if((region==='derby'||region==='uk')&&(picked==='sessions'||picked==='unsure')){
    geographic=region==='derby'?'Based near Derby? When you request updates, you can opt in to hear about relevant local, in-person opportunities if available.':'If you would like to hear about in-person opportunities in your area, select that preference when requesting updates.';
   }else if(region==='international'&&picked==='letters'){
    geographic='International postal availability will be confirmed before subscriptions open.';
   }else if(region==='international'&&(picked==='sessions'||picked==='unsure')){
    geographic='Look out for online learning opportunities and check session timings when announced.';
   }
   locationNote.hidden=!geographic;locationNote.textContent=geographic;
  };
  finder.addEventListener('change',render);otherInput.addEventListener('input',render);finder.addEventListener('submit',event=>event.preventDefault());render();
  if(location.hash==='#start-here')open();
 }
 const form=document.getElementById('updates-form');
 if(form){
  const initial=new URLSearchParams(location.search).get('interest');
  const choices=[...form.querySelectorAll('input[name="offer"]')];
  const selected=initial==='sessions'?['Free sessions','Paid masterclasses']:initial==='free'?['Free sessions']:initial==='letters'?['Letters from Sofia']:[];choices.forEach(input=>{input.checked=selected.includes(input.value)});
  const message=document.getElementById('update-message'),panel=document.getElementById('request-panel'),draft=document.getElementById('request-draft'),email=document.getElementById('send-update'),copy=document.getElementById('copy-update'),copyFeedback=document.getElementById('copy-feedback'),inPerson=document.getElementById('in-person-interest'),townField=document.getElementById('update-town-field'),town=document.getElementById('update-town');
  const showTown=()=>{townField.hidden=!inPerson.checked;town.disabled=!inPerson.checked};
  showTown();
  form.addEventListener('submit',event=>{
   event.preventDefault();
   const offers=choices.filter(input=>input.checked).map(input=>input.value);
   if(inPerson.checked)offers.push('In-person opportunities in my area, if available');
   if(!offers.length){message.textContent='Please choose at least one type of update.';message.hidden=false;choices[0].focus();return}
   message.hidden=true;
   const topics=[...form.querySelectorAll('input[name="topic"]:checked')].map(input=>input.value);
   const region=form.querySelector('#update-region').value;
   const townValue=inPerson.checked?town.value.trim():'';
   const body=["Hello Sofia,","","I'd like to receive updates from EmpowerED Minds by Sofia about:","- "+offers.join("\n- "),...(topics.length?["","Learning topics I am interested in:","- "+topics.join("\n- ")]:[]),...(region?["","Where I am based: "+region]:[]),...(townValue?["Town or city: "+townValue]:[]),"","Please contact me about these selected updates. I understand this is an interest request, not a confirmed booking or paid subscription.","","Thank you!"].join("\n");
   draft.value=body;email.href='mailto:empoweredbysofia@gmail.com?subject='+encodeURIComponent('EmpowerED Minds updates')+'&body='+encodeURIComponent(body);panel.hidden=false;copyFeedback.textContent='';panel.querySelector('h3').focus();
  });
  const clearDraft=()=>{panel.hidden=true;message.hidden=true;copyFeedback.textContent=''};
  form.addEventListener('change',()=>{showTown();clearDraft()});
  town.addEventListener('input',clearDraft);
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);copyFeedback.textContent='Message copied. You can paste it into an email.'}catch{draft.focus();draft.select();copyFeedback.textContent='Select and copy the message from the box.'}});
 }
})();
