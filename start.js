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
  // Topic suggestions are illustrative educational themes, not an assessment or an availability promise.
  const emotions={overwhelm:'overwhelmed',isolation:'lonely or isolated',worry:'worried or afraid',anger:'angry or frustrated',guilt:'guilty',grief:'sad or grieving',exhaustion:'emotionally exhausted',confidence:'doubting yourself',shame:'ashamed or not good enough',identity:'loss of identity',stuck:'stuck or uncertain',growth:'curious and ready to grow'};
  const situations={parenting:'parenting and connection',send:'SEND parenting and caring',disability:'ADHD, neurodivergence or disability',career:'balancing caring and career',business:'work, business and leadership',relationships:'relationships and communication',wellbeing:'personal wellbeing',change:'life changes and loss'};
  const themeRules=[
   {area:['send','disability'],feeling:['grief','identity','change'],title:'The Grief No One Prepares You For',why:'When expectations change, there can be a lot to make sense of alongside the practical realities of disability and caring. A starting point is exploring that experience without judging yourself.',question:'What has changed for me, and what do I wish others understood?'},
   {area:['send','disability','career'],feeling:['overwhelm','exhaustion','guilt','anger'],title:'When Being Strong Becomes Exhausting',why:'Caring, advocating and keeping life moving can take a great deal of emotional energy. Explore what capacity means for you, not just the people you care for.',question:'What am I carrying that others may not see?'},
   {area:['parenting'],feeling:['overwhelm','anger','guilt','worry','exhaustion'],title:'Know Yourself, Connect With Your Children',why:'Parenting can bring up our own emotions and patterns. Exploring what happens before we respond can help us think about the kind of connection we want to build.',question:'What am I feeling in the moments when it is hardest to respond the way I want?'},
   {area:['business','career'],feeling:['worry','confidence','stuck','shame','overwhelm'],title:'The Emotional Intelligence Behind How We Lead',why:'Work, decisions and relationships can feel different when we notice the emotions shaping them. Explore how self-awareness, confidence and boundaries show up in your working life.',question:'What feeling tends to show up when I make a difficult decision or speak up?'},
   {area:['relationships'],feeling:['guilt','shame','anger','isolation','worry'],title:'Understanding Yourself in the Way You Connect',why:'Relationships can bring our needs, expectations and emotional patterns into focus. Explore how you communicate, set boundaries and understand what matters to you.',question:'What do I find difficult to express in the relationships that matter to me?'},
   {area:['change'],feeling:['grief','identity','worry','stuck'],title:'Finding Yourself Through Change',why:'When life changes, it can feel unfamiliar to work out who you are and what matters now. Explore changing expectations and what you need in this chapter.',question:'What part of my life or identity am I learning to relate to differently?'},
   {area:['parenting'],title:'Know Yourself, Connect With Your Children',why:'Explore how emotional self-awareness can inform the connection you want to build with your children.',question:'What would I like to understand about the way I respond as a parent?'},
   {area:['send','disability'],title:'Understanding Yourself Alongside Disability and Caring',why:'Explore how lived experience, emotional capacity and changing expectations intersect with the practical realities of disability and caring.',question:'Where do my own emotional needs fit alongside everything I manage?'},
   {area:['business','career'],title:'The Emotional Intelligence Behind How We Lead',why:'Explore the link between emotional awareness, communication and decisions at work and in business.',question:'What would I like to handle differently in my working life?'},
   {area:['relationships'],title:'Understanding Yourself in the Way You Connect',why:'Explore the ways feelings, expectations and communication shape connection with others.',question:'What would I like to express more clearly?'},
   {area:['change'],title:'Finding Yourself Through Change',why:'Make space to explore changing expectations, identity and what matters as you move into a new chapter.',question:'What feels different about this chapter of my life?'},
   {feeling:['guilt'],title:'Why You Feel Guilty Putting Yourself First',why:'Explore the beliefs and expectations that can make it difficult to make room for your own needs.',question:'When I make time for myself, what expectation am I worried about not meeting?'},
   {feeling:['exhaustion','overwhelm'],title:'When Being Strong Becomes Exhausting',why:'Make space to understand emotional capacity and the demands you are carrying, rather than simply trying harder.',question:'What takes up most of my emotional energy at the moment?'},
   {feeling:['isolation'],title:'Finding Connection Without Losing Yourself',why:'Explore what meaningful connection means to you and the needs that can be difficult to express.',question:'What kind of connection would feel meaningful right now?'},
   {feeling:['grief'],title:'Making Space for Grief and Changing Expectations',why:'Explore the emotions that can accompany loss, change and expectations that have shifted.',question:'What do I wish I could acknowledge without having to explain it?'},
   {feeling:['worry','anger'],title:'Understanding the Feelings Behind Our Reactions',why:'Explore how emotions, thoughts and expectations shape the way we respond to everyday situations.',question:'When this feeling shows up, what is usually happening around me?'},
   {feeling:['identity','confidence','shame'],title:'Who Are You Outside of What You Do for Others?',why:'Explore identity, self-worth and the expectations that shape how you see yourself.',question:'What do I value about myself that has nothing to do with what I achieve for others?'},
   {feeling:['stuck','growth'],title:'Understanding the Patterns You Keep Repeating',why:'Take time to notice familiar emotional patterns and explore what you would like to understand or do differently.',question:'What pattern in my life would I like to understand better?'}
  ];
  const fallbackTheme={title:'Understanding the Patterns You Keep Repeating',why:'Emotional education can be a chance to notice what matters to you and explore how feelings shape everyday life, without needing to have everything figured out.',question:'What would I most like to understand about myself right now?'};
  const readSelected=()=>[...finder.querySelectorAll('input[name="feeling"]:checked')].map(el=>el.value);
  const chooseTheme=values=>{
   const selected=new Set(values);
   return themeRules.find(rule=>(!rule.area||rule.area.some(x=>selected.has(x)))&&(!rule.feeling||rule.feeling.some(x=>selected.has(x))))||fallbackTheme;
  };
  const title=document.getElementById('route-title'),description=document.getElementById('route-description'),link=document.getElementById('route-link'),topic=document.getElementById('route-topic'),actions=document.getElementById('route-actions'),list=document.getElementById('route-list'),other=document.getElementById('feeling-other'),otherField=document.getElementById('other-feeling-field'),otherInput=document.getElementById('other-feeling'),themeTitle=document.getElementById('route-theme-title'),themeDescription=document.getElementById('route-theme-description'),reflection=document.getElementById('route-reflection'),alternativeBox=document.getElementById('route-alternatives'),alternativeList=document.getElementById('route-alternative-list'),routeOptionsTitle=document.getElementById('route-options-title'),heroCount=document.getElementById('hero-selection-count');
  const dialog=document.getElementById('start-here'),context=document.getElementById('step2-context');
  const panels=[...dialog.querySelectorAll('[data-finder-step]')],dots=[...dialog.querySelectorAll('[data-step-dot]')];
  const helpChoices=[...finder.querySelectorAll('input[name="help"]')],heroChips=[...document.querySelectorAll('[data-feeling-shortcut]')];
  let lastTrigger=null;
  const showStep=step=>{
   if(step===3){render();alternativeBox.open=false}
   panels.forEach(el=>el.hidden=Number(el.dataset.finderStep)!==step);
   dots.forEach(el=>{
    const n=Number(el.dataset.stepDot);el.classList.toggle('active',n===step);el.classList.toggle('complete',n<step);
    if(n===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
   });
   const heading=document.getElementById(['','step1-title','step2-title','route-title'][step]);
   dialog.scrollTop=0;heading?.focus({preventScroll:true});
  };
  const syncHero=()=>{
   heroChips.forEach(button=>{
    const input=finder.querySelector('input[name="feeling"][value="'+button.dataset.feelingShortcut+'"]');
    button.setAttribute('aria-pressed',String(Boolean(input?.checked)));
   });
   const count=readSelected().filter(key=>emotions[key]).length;
   heroCount.textContent=count?count+' '+(count===1?'feeling':'feelings')+' selected':'You can select more than one.';
  };
  heroChips.forEach(button=>button.addEventListener('click',()=>{
   const input=finder.querySelector('input[name="feeling"][value="'+button.dataset.feelingShortcut+'"]');
   if(input){input.checked=!input.checked;render()}
  }));
  const open=trigger=>{
   if(dialog.open)return;
   lastTrigger=trigger||document.activeElement;
   render();
   if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
   const hasFeelings=readSelected().some(key=>emotions[key]);
   showStep(trigger?.hasAttribute('data-skip-feelings')||(trigger?.hasAttribute('data-hero-continue')&&hasFeelings)?2:1);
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
  const render=()=>{
   otherField.hidden=!other.checked;otherInput.disabled=!other.checked;syncHero();
   const values=readSelected(),feelings=values.filter(key=>emotions[key]).map(key=>emotions[key]);
   const areaLabels=values.filter(key=>situations[key]).map(key=>situations[key]);
   const otherText=otherInput.value.trim().slice(0,90);
   if(other.checked)areaLabels.push(otherText||'another life situation');
   context.textContent=feelings.length?'You’ve selected '+(feelings.length===1?'one feeling':feelings.length+' feelings')+'. Choose any areas of life that feel connected, or leave this blank.':'Choose any areas of life you would like to explore, or leave this blank.';
   const explicitlyPicked=helpChoices.filter(el=>el.checked&&el.value!=='unsure').map(el=>el.value).filter(key=>routes[key]);
   // If no delivery preference is given, offer the lowest-commitment route, not an upsell based on emotions.
   const picks=explicitlyPicked.length?explicitlyPicked:['free'];
   const theme=chooseTheme(values);
   themeTitle.textContent=theme.title;themeDescription.textContent=theme.why;reflection.textContent=theme.question;
   const selected=[...feelings,...areaLabels];
   topic.hidden=!selected.length;
   topic.textContent=selected.length?'Your choices: '+selected.slice(0,4).join(' · ')+(selected.length>4?' · and more':''):'';
   list.replaceChildren();alternativeList.replaceChildren();
   title.textContent='Your suggested next step'+(picks.length>1?'s':'');
   description.textContent='Here is a theme you could explore and '+(picks.length>1?'ways to begin.':'a way to begin.');
   routeOptionsTitle.textContent=explicitlyPicked.length?(picks.length>1?'The ways you chose':'A way to start that fits your preference'):'A gentle way to start';
   actions.hidden=false;
   picks.forEach(key=>{
    const route=routes[key],card=document.createElement('article'),h=document.createElement('h4'),p=document.createElement('p'),expect=document.createElement('p'),a=document.createElement('a');
    card.className='route-choice';h.textContent=route.title;p.textContent=route.description;expect.className='route-expect';expect.textContent=route.expect;
    a.className='link';a.href=route.details;a.textContent='See what to expect →';
    card.append(h,p,expect,a);list.append(card);
   });
   const interests=[...new Set(picks.map(key=>routes[key].interest))];
   link.href='updates.html?interest='+interests.join(',');
   link.textContent=interests.length===1?routes[picks[0]].action:'Prepare one request for my choices';
   const alternatives=['talk','letters','free','masterclasses'].filter(key=>!picks.includes(key));
   alternativeBox.hidden=!alternatives.length;
   alternatives.forEach(key=>{
    const route=routes[key],a=document.createElement('a'),strong=document.createElement('strong'),small=document.createElement('small');
    a.className='route-alternative';a.href=route.details;strong.textContent=route.title;small.textContent=route.description;a.append(strong,small);alternativeList.append(a);
   });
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
