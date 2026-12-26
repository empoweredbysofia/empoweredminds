/* The guided choices stay in this page. Nothing is sent automatically. */
(() => {
 const finder=document.getElementById('find-path');
 if(finder){
  const routes={
   talk:{title:'Talk to Sofia',description:'A 45-minute private online conversation for £49. Explore an uncertainty, a challenge or a question that matters to you.',expect:'Request a time. Sofia confirms availability and payment details before you book.',details:'one-to-one.html',interest:'talk',action:'Request an appointment'},
   letters:{title:'Letters from Sofia',description:'A personal printed letter each month, with emotional education, reflection and an exercise to revisit.',expect:'Join the first-edition interest list. Price and postal details will be shared before subscriptions open.',details:'letters.html',interest:'letters',action:'Join the first-edition list'},
   free:{title:'Free EmpowerED Minds sessions',description:'A gentle introduction to emotional education and a chance to get to know Sofia’s approach.',expect:'Ask for the next free session date. There is no paid commitment.',details:'sessions.html#free-sessions',interest:'free',action:'Find out when the next free session is'},
   masterclasses:{title:'Learn with Sofia: masterclasses',description:'Focused online learning on subjects such as emotional capacity, identity, parenting and SEND parent wellbeing.',expect:'Choose what you want to learn. Get dates and prices before committing.',details:'sessions.html#masterclasses',interest:'masterclasses',action:'Get masterclass dates'},
   unsure:{title:'Start gently, with a free session',description:'You do not need to know exactly what you need. Start with a free introduction and see whether Sofia’s approach feels right for you.',expect:'Ask for the next free session date. There is no paid commitment.',details:'sessions.html#free-sessions',interest:'free',action:'Find out when the next free session is'}
  };
  const topics={isolation:'isolation and connection',overwhelm:'overwhelm and emotional capacity',worry:'worry and fear',anger:'anger and frustration',grief:'sadness, grief and changing expectations',exhaustion:'emotional exhaustion',shame:'shame and feeling not good enough',stuck:'feeling stuck or uncertain',identity:'identity and self-worth',guilt:'boundaries and guilt',confidence:'confidence and self-trust',parenting:'parenting and connection',send:'SEND parent wellbeing',disability:'navigating ADHD or disability',career:'balancing caring and career',business:'business, leadership and career growth',relationships:'relationships and communication',wellbeing:'emotional wellbeing and coping',change:'life transitions',growth:'personal growth and self-understanding'};
  const title=document.getElementById('route-title'),description=document.getElementById('route-description'),link=document.getElementById('route-link'),topic=document.getElementById('route-topic'),locationNote=document.getElementById('route-location-note'),actions=document.getElementById('route-actions'),list=document.getElementById('route-list'),other=document.getElementById('feeling-other'),otherField=document.getElementById('other-feeling-field'),otherInput=document.getElementById('other-feeling');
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
  const heroChips=[...document.querySelectorAll('[data-feeling-shortcut]')];
  const syncHero=()=>heroChips.forEach(button=>{
   const input=finder.querySelector('input[name="feeling"][value="'+button.dataset.feelingShortcut+'"]');
   button.setAttribute('aria-pressed',String(Boolean(input?.checked)));
  });
  heroChips.forEach(button=>button.addEventListener('click',()=>{
   const input=finder.querySelector('input[name="feeling"][value="'+button.dataset.feelingShortcut+'"]');
   if(input){input.checked=!input.checked;render()}
  }));
  const open=trigger=>{
   if(dialog.open)return;
   lastTrigger=trigger||document.activeElement;
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
   const hasHeroChoices=heroChips.some(button=>button.getAttribute('aria-pressed')==='true');
   showStep(trigger?.hasAttribute('data-hero-continue')&&hasHeroChoices?2:1);
  };
  const close=()=>{if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');onClose()}};
  const onClose=()=>{
   if(location.hash==='#start-here')history.replaceState(null,'',location.pathname+location.search);
   if(lastTrigger?.isConnected&&lastTrigger.getClientRects().length)lastTrigger.focus({preventScroll:true});else document.querySelector('.hero-next')?.focus({preventScroll:true});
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
  const helpChoices=[...finder.querySelectorAll('input[name="help"]')];
  const render=()=>{
   otherField.hidden=!other.checked;otherInput.disabled=!other.checked;syncHero();
   const picks=helpChoices.filter(el=>el.checked).map(el=>el.value).filter(key=>routes[key]);
   const otherText=otherInput.value.trim().slice(0,90);
   const selected=formatTopics([...finder.querySelectorAll('input[name="feeling"]:checked')].map(el=>el.value==='other'?(otherText?'“'+otherText+'”':'the other experience you want to explore'):topics[el.value]).filter(Boolean));
   const region=finder.querySelector('#finder-region').value;
   nextButton.disabled=!picks.length;
   context.textContent=selected?'Thinking about '+selected+', which ways to start feel helpful? You can select more than one.':'Choose as many ways to start as you like.';
   list.replaceChildren();
   title.textContent=picks.length>1?'Your next steps':picks.length?'Your next step':'Choose a way to start';
   description.textContent=picks.length>1?'Explore each option or prepare one request covering your selected interests.':'Here is a way to start that fits what you selected.';
   topic.hidden=!selected;topic.textContent=selected?'You’ve told us you’re thinking about '+selected+'. You do not need to share personal details to get started.':'';
   actions.hidden=!picks.length;
   if(!picks.length){locationNote.hidden=true;return}
   const unique=[...new Set(picks.map(key=>routes[key].interest))];
   picks.forEach(key=>{
    const route=routes[key],card=document.createElement('article'),h=document.createElement('h4'),p=document.createElement('p'),expect=document.createElement('p'),a=document.createElement('a');
    card.className='route-choice';h.textContent=route.title;p.textContent=route.description;expect.className='route-expect';expect.textContent=route.expect;a.className='link';a.href=route.details;a.textContent='Explore this option →';card.append(h,p,expect,a);list.append(card);
   });
   link.href='updates.html?interest='+unique.join(',');
   link.textContent=unique.length===1?routes[picks[0]].action:'Prepare one request for my choices';
   let geographic='';
   if(region==='derby'||region==='uk')geographic='If you’d like to connect in person, you can explicitly opt in to hear about relevant opportunities when making your request.';
   else if(region==='international')geographic=unique.includes('letters')?'International postal availability will be confirmed before subscriptions open.':'Online opportunities can be explored from wherever you are.';
   locationNote.hidden=!geographic;locationNote.textContent=geographic;
  };
  finder.addEventListener('change',event=>{
   const input=event.target;
   if(input.name==='help'&&input.checked){
    if(input.value==='unsure')helpChoices.forEach(el=>{if(el!==input)el.checked=false});
    else helpChoices.find(el=>el.value==='unsure').checked=false;
   }
   render();
  });
  otherInput.addEventListener('input',render);finder.addEventListener('submit',event=>event.preventDefault());render();
  if(location.hash==='#start-here')open();
 }
 const form=document.getElementById('updates-form');
 if(form){
  const initial=(new URLSearchParams(location.search).get('interest')||'').split(',');
  const mapping={talk:'Private conversation',free:'Free sessions',masterclasses:'Paid masterclasses',letters:'Letters from Sofia'};
  const choices=[...form.querySelectorAll('input[name="offer"]')];
  const selected=initial.flatMap(key=>key==='sessions'?['Free sessions','Paid masterclasses']:mapping[key]?[mapping[key]]:[]);
  choices.forEach(input=>input.checked=selected.includes(input.value));
  const title=document.getElementById('request-title'),intro=document.getElementById('request-intro'),message=document.getElementById('update-message'),panel=document.getElementById('request-panel'),draft=document.getElementById('request-draft'),email=document.getElementById('send-update'),copy=document.getElementById('copy-update'),copyFeedback=document.getElementById('copy-feedback'),inPerson=document.getElementById('in-person-interest'),townField=document.getElementById('update-town-field'),town=document.getElementById('update-town'),learning=document.getElementById('learning-topics'),availability=document.getElementById('conversation-preference'),time=document.getElementById('conversation-time'),firstName=document.getElementById('request-name');
  const current=()=>choices.filter(input=>input.checked).map(input=>input.value);
  const updateFields=()=>{
   const picked=current();
   const talk=picked.includes(mapping.talk);
   availability.hidden=!talk;time.disabled=!talk;
   const hasLearning=picked.includes(mapping.free)||picked.includes(mapping.masterclasses);
   learning.hidden=!hasLearning;learning.querySelectorAll('input').forEach(el=>el.disabled=!hasLearning);
   townField.hidden=!inPerson.checked;town.disabled=!inPerson.checked;
   if(picked.length===1&&talk){title.textContent='Request a conversation.';intro.textContent='45 minutes online, £49. Tell Sofia when generally works for you. She will confirm availability and payment arrangements.'}
   else if(picked.length===1&&picked.includes(mapping.letters)){title.textContent='Receive first-edition details.';intro.textContent='Find out what you’ll receive, the postal subscription price and how to join when it opens.'}
   else if(picked.length===1&&picked.includes(mapping.free)){title.textContent='Find out when the next free session is.';intro.textContent='Choose topics that interest you, if you like. There’s no payment or commitment.'}
   else if(picked.length===1&&picked.includes(mapping.masterclasses)){title.textContent='Get masterclass dates and topics.';intro.textContent='Choose the learning themes you want to hear about. Dates and any fees will be confirmed before you book.'}
   else{title.textContent='Your next steps.';intro.textContent='Make one request, even if you’re interested in several things. Choose what you would like to do or hear about.'}
  };
  updateFields();
  form.addEventListener('submit',event=>{
   event.preventDefault();
   const offers=current(),hasTalk=offers.includes(mapping.talk);
   if(inPerson.checked)offers.push('In-person opportunities in my area, if available');
   if(!offers.length){message.textContent='Please choose at least one option.';message.hidden=false;choices[0].focus();return}
   message.hidden=true;
   const topics=learning.hidden?[]:[...form.querySelectorAll('input[name="topic"]:checked')].map(input=>input.value);
   const region=form.querySelector('#update-region').value;
   const townValue=inPerson.checked?town.value.trim():'';
   const name=firstName.value.trim();
   const days=hasTalk?time.value.trim():'';
   const subject=hasTalk&&offers.length===1?'Talk to Sofia – appointment request':'EmpowerED Minds – my next steps';
   const body=["Hello Sofia,","","I'd like to request the following:","- "+offers.join("\n- "),...(hasTalk?["","I understand the private online conversation costs £49 for 45 minutes. Please let me know your availability and how to confirm.",...(days?["My preferred days or times: "+days]:[])]:[]),...(topics.length?["","Learning topics I am interested in:","- "+topics.join("\n- ")]:[]),...(region?["","Where I am based: "+region]:[]),...(townValue?["Town or city: "+townValue]:[]),"","I understand this is a request, not a confirmed booking or paid subscription.","","Thank you!",...(name?[name]:[])].join("\n");
   draft.value=body;email.href='mailto:empoweredbysofia@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   document.getElementById('open-gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=empoweredbysofia%40gmail.com&su='+encodeURIComponent(subject);
   document.getElementById('open-outlook').href='https://outlook.live.com/mail/0/deeplink/compose?to=empoweredbysofia%40gmail.com&subject='+encodeURIComponent(subject);
   panel.hidden=false;copyFeedback.textContent='';panel.querySelector('h3').focus();
  });
  const clearDraft=()=>{panel.hidden=true;message.hidden=true;copyFeedback.textContent=''};
  form.addEventListener('change',()=>{updateFields();clearDraft()});
  [town,time,firstName].forEach(input=>input.addEventListener('input',clearDraft));
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);copyFeedback.textContent='Message copied. Paste it into your email and send it to Sofia.'}catch{draft.focus();draft.select();copyFeedback.textContent='Select and copy the message from the box.'}});
 }
})();
