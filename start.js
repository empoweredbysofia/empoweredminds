/* The guided choices stay in this page. Nothing is sent automatically. */
(() => {
 const finder=document.getElementById('find-path');
 if(finder){
  const routes={
   talk:{title:'Talk to Sofia',description:'A private, 45-minute online conversation for £49. We can explore what is happening for you, the questions you have and what might help you move forward.',expect:'No ongoing commitment. Request availability; Sofia will confirm a time and payment details directly.',details:'one-to-one.html',interest:'talk',action:'Request a call with Sofia · £49'},
   letters:{title:'Letters from Sofia',description:'Coming later: a printed letter with monthly emotional education and reflection. Hear when the first edition is ready.',details:'letters.html'},
   free:{title:'Free EmpowerED Minds Circle',description:'Hear when the next free introductory session is announced.',details:'sessions.html#free-sessions'},
   masterclasses:{title:'Learn with Sofia: masterclasses',description:'Hear about future learning topics, dates and prices.',details:'sessions.html#masterclasses'}
  };
  // Topic suggestions are illustrative educational themes, not an assessment or an availability promise.
  const emotions={overwhelm:'overwhelmed',isolation:'lonely or isolated',worry:'worried or anxious',anger:'angry or frustrated',guilt:'guilty',grief:'sad or grieving',exhaustion:'emotionally exhausted',confidence:'low confidence',survival:'in survival mode',confused:'confused or lost',lowmood:'low mood',disconnected:'feeling disconnected',overthinking:'constantly overthinking',triggered:'easily triggered',numb:'emotionally numb',misunderstood:'feeling misunderstood',shame:'ashamed or not good enough',identity:'loss of identity',stuck:'stuck or uncertain',growth:'curious and ready to grow',unsure:'not sure how I feel'};
  const situations={parenting:'parenting and connection',send:'SEND parenting and caring',disability:'ADHD, neurodivergence or disability',career:'balancing caring and career',business:'work, business and leadership',relationships:'relationships and communication',wellbeing:'personal wellbeing',change:'life changes and loss'};
  const themeRules=[
   {area:['send'],feeling:['grief','identity'],title:'The Grief No One Prepares You For',why:'Changing expectations can bring emotions that are hard to put into words. Explore what that experience means for you.',question:'What has changed for me, and what do I wish others understood?'},
   {area:['send','career'],feeling:['overwhelm','exhaustion','guilt','anger','survival','lowmood','numb'],title:'When Being Strong Becomes Exhausting',why:'Caring and advocating can take emotional energy. Explore what your own needs and capacity mean alongside those responsibilities.',question:'What am I carrying that others may not see?'},
   {area:['parenting'],feeling:['overwhelm','anger','guilt','worry','exhaustion','survival','triggered'],title:'Know Yourself, Connect With Your Children',why:'Parenting brings up our own emotions. Explore what happens before you respond and how you want to connect with your children.',question:'What am I feeling in the moments when it is hardest to respond the way I want?'},
   {area:['business','career'],feeling:['worry','confidence','stuck','shame','overwhelm','confused','overthinking'],title:'The Emotional Intelligence Behind How We Lead',why:'Explore how emotions, confidence and boundaries shape your decisions at work and in business.',question:'What feeling tends to show up when I make a difficult decision or speak up?'},
   {area:['relationships'],feeling:['guilt','shame','anger','isolation','worry','disconnected','misunderstood','triggered'],title:'Understanding Yourself in the Way You Connect',why:'Explore what you need in your relationships, how you communicate and what gets in the way.',question:'What do I find difficult to express in the relationships that matter to me?'},
   {area:['change'],feeling:['grief','identity','worry','stuck','confused','lowmood'],title:'Finding Yourself Through Change',why:'Life can feel unfamiliar after change. Make space for what you feel and what matters to you now.',question:'What part of my life or identity am I learning to relate to differently?'},
   {area:['disability'],feeling:['grief','identity','shame','confidence'],title:'Understanding Yourself Beyond Expectations',why:'Explore confidence, identity and changing expectations alongside neurodivergence or disability.',question:'What would I like to understand about myself without judging how I do things?'},
   {area:['disability'],feeling:['survival','exhaustion','overwhelm','lowmood','numb'],title:'Understanding Your Emotional Capacity',why:'Explore your emotional capacity, needs and everyday demands alongside neurodivergence or disability.',question:'What takes up my emotional energy, and what helps me feel more like myself?'},
   {area:['disability'],feeling:['disconnected','isolation','misunderstood'],title:'Finding Connection Without Losing Yourself',why:'Explore connection and where you feel understood and able to be yourself.',question:'Where do I feel most understood and able to be myself?'},
   {area:['disability'],title:'Understanding Yourself Alongside Neurodivergence or Disability',why:'Explore how your emotional capacity, identity and experiences of neurodivergence or disability intersect.',question:'What would I like to understand about the way I experience everyday life?'},
   {area:['parenting'],title:'Know Yourself, Connect With Your Children',why:'Explore how understanding your emotions can inform the connection you want to build with your children.',question:'What would I like to understand about the way I respond as a parent?'},
   {area:['send'],title:'Understanding Yourself Alongside Disability and Caring',why:'Explore how your own emotional needs fit alongside disability, caring and changing expectations.',question:'Where do my own emotional needs fit alongside everything I manage?'},
   {area:['business','career'],title:'The Emotional Intelligence Behind How We Lead',why:'Explore how emotional awareness shapes decisions, relationships and communication at work.',question:'What would I like to handle differently in my working life?'},
   {area:['relationships'],title:'Understanding Yourself in the Way You Connect',why:'Explore your feelings, expectations and how you connect with others.',question:'What would I like to express more clearly?'},
   {area:['change'],title:'Finding Yourself Through Change',why:'Make space for changing expectations, identity and what matters to you now.',question:'What feels different about this chapter of my life?'},
   {feeling:['guilt'],title:'Why You Feel Guilty Putting Yourself First',why:'Explore the expectations that can make it difficult to make room for your own needs.',question:'When I make time for myself, what expectation am I worried about not meeting?'},
   {feeling:['survival','numb','lowmood'],title:'Coming Back to Yourself',why:'When life takes up your energy, it can be hard to notice your own needs. Let\'s explore what needs your attention.',question:'What have I had to put aside just to get through the day?'},
   {feeling:['exhaustion','overwhelm'],title:'When Being Strong Becomes Exhausting',why:'Explore what takes up your emotional energy and what your own needs might be.',question:'What takes up most of my emotional energy at the moment?'},
   {feeling:['isolation','disconnected','misunderstood'],title:'Finding Connection Without Losing Yourself',why:'Explore what meaningful connection means to you and what you need from it.',question:'What kind of connection would feel meaningful right now?'},
   {feeling:['grief'],title:'Making Space for Grief and Changing Expectations',why:'Make space for the emotions that come with loss, change and shifting expectations.',question:'What do I wish I could acknowledge without having to explain it?'},
   {feeling:['worry','anger','overthinking','triggered'],title:'Understanding the Feelings Behind Our Reactions',why:'Explore what happens beneath your reactions and what you would like to understand.',question:'When this feeling shows up, what is usually happening around me?'},
   {feeling:['identity','confidence','shame'],title:'Who Are You Outside of What You Do for Others?',why:'Explore who you are outside the expectations and responsibilities you carry.',question:'What do I value about myself that has nothing to do with what I achieve for others?'},
   {feeling:['unsure'],title:'Making Sense of What You Feel',why:'You don\'t need all the right words. We can start with what\'s going on in your life.',question:'What has been taking up space in my mind lately?'},
   {feeling:['stuck','growth','confused'],title:'Understanding the Patterns You Keep Repeating',why:'Notice the familiar patterns you would like to understand or approach differently.',question:'What pattern in my life would I like to understand better?'}
  ];
  const fallbackTheme={title:'Start With What Matters to You',why:'You don’t need to have everything figured out. Start with whatever you would like to understand.',question:'What would I most like to understand about myself right now?'};
  const readSelected=()=>[...finder.querySelectorAll('input[name="feeling"]:checked')].map(el=>el.value);
  // Offer a concise, relevant theme. Exact selections remain available under Your choices,
  // rather than repeating a long list at the point of decision.
  const chooseTheme=values=>{
   const selected=new Set(values),areas=Object.keys(situations).filter(key=>selected.has(key));
   const includesWork=selected.has('business')||selected.has('career');
   const includesCaring=selected.has('send')||selected.has('parenting')||selected.has('career');
   if(areas.length>1){
    if(selected.has('disability')&&includesWork&&!includesCaring){
     return {title:'Understanding Yourself in Life and Work',why:'Explore how your own needs and experiences of neurodivergence or disability fit alongside work and everyday life.',question:'Where in my life or work do I feel most able to be myself?'};
    }
    if(includesCaring&&includesWork){
     return {title:'Making Space for Yourself While Caring and Working',why:'With caring and work to balance, your own needs matter too. We can explore what would make a difference for you.',question:'What do I need for myself alongside the responsibilities I hold?'};
    }
    if(selected.has('parenting')&&selected.has('relationships')){
     return {title:'Emotional Awareness and Connection in Family Life',why:'Explore how the emotions you experience shape your responses and relationships with the people who matter to you.',question:'What happens inside me when connection feels difficult?'};
    }
    if(selected.has('change')){
     return {title:'Finding Yourself Through Changing Circumstances',why:'Make space to understand what has changed, how you feel about it and what matters to you now.',question:'What matters to me as I navigate this chapter of my life?'};
    }
    return {title:'Understanding Yourself Across Your Life',why:'Your experiences can overlap. We can explore the connection between what you are feeling and the parts of your life you highlighted.',question:'Where would greater understanding of myself make a difference?'};
   }
   return themeRules.find(rule=>(!rule.area||rule.area.some(x=>selected.has(x)))&&(!rule.feeling||rule.feeling.some(x=>selected.has(x))))||fallbackTheme;
  };
  const title=document.getElementById('route-title'),link=document.getElementById('route-link'),topic=document.getElementById('route-topic'),choicesSummary=document.getElementById('route-choices'),actions=document.getElementById('route-actions'),other=document.getElementById('feeling-other'),otherField=document.getElementById('other-feeling-field'),otherInput=document.getElementById('other-feeling'),themeDescription=document.getElementById('route-theme-description'),reflection=document.getElementById('route-reflection'),alternativeBox=document.getElementById('route-alternatives'),alternativeList=document.getElementById('route-alternative-list'),heroCount=document.getElementById('hero-selection-count');
  const dialog=document.getElementById('start-here'),context=document.getElementById('step2-context');
  const panels=[...dialog.querySelectorAll('[data-finder-step]')],dots=[...dialog.querySelectorAll('[data-step-dot]')];
  const heroChips=[...document.querySelectorAll('[data-feeling-shortcut]')];
  let lastTrigger=null;
  const showStep=step=>{
   dialog.dataset.currentStep=String(step);
   actions.hidden=step!==3;
   document.getElementById('finder-title').textContent=step===3?'Your next step':'What could help you today?';
   if(step===3){render();['route-call-details','route-reflection-details','route-choices','route-alternatives'].forEach(id=>document.getElementById(id).open=false)}
   panels.forEach(el=>el.hidden=Number(el.dataset.finderStep)!==step);
   dots.forEach(el=>{
    const n=Number(el.dataset.stepDot);el.classList.toggle('active',n===step);el.classList.toggle('complete',n<step);
    if(n===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
   });
   const heading=document.getElementById(['','step1-title','step2-title','route-title'][step]);
   dialog.scrollTop=0;finder.scrollTop=0;heading?.focus({preventScroll:true});
  };
  const syncHero=()=>{
   heroChips.forEach(button=>{
    const input=finder.querySelector('input[name="feeling"][value="'+button.dataset.feelingShortcut+'"]');
    button.setAttribute('aria-pressed',String(Boolean(input?.checked)));
   });
   const count=readSelected().filter(key=>emotions[key]).length;
   heroCount.textContent=count?count+' selected. You can choose more.':'';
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
   showStep(trigger?.hasAttribute('data-skip-feelings')||trigger?.hasAttribute('data-hero-continue')?2:1);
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
   const theme=chooseTheme(values);
   title.textContent=theme.title;themeDescription.textContent=theme.why;reflection.textContent=theme.question;
   const selected=[...feelings,...areaLabels];
   choicesSummary.hidden=!selected.length;
   topic.textContent=selected.join(' · ');
   alternativeList.replaceChildren();
   link.href='updates.html?interest=talk';
   const alternatives=['letters','free','masterclasses'];
   alternativeBox.hidden=false;
   alternatives.forEach(key=>{
    const route=routes[key],a=document.createElement('a'),strong=document.createElement('strong'),small=document.createElement('small');
    a.className='route-alternative';a.href=route.details;strong.textContent=route.title;small.textContent=route.description;a.append(strong,small);alternativeList.append(a);
   });
  };
  finder.addEventListener('change',render);
  otherInput.addEventListener('input',render);finder.addEventListener('submit',event=>event.preventDefault());render();
  if(location.hash==='#start-here')open();
 }
 const callBar=document.getElementById('mobile-call-bar');
 if(callBar){
  const guide=document.querySelector('.hero-start');
  const mobile=window.matchMedia('(max-width: 820px)');
  const updateCallBar=()=>{
   const visible=mobile.matches&&guide.getBoundingClientRect().bottom<=Math.max(0,document.querySelector('.em-site-header')?.getBoundingClientRect().bottom||0);
   callBar.hidden=!visible;
   document.body.classList.toggle('has-mobile-call-bar',visible);
  };
  window.addEventListener('scroll',updateCallBar,{passive:true});
  window.addEventListener('resize',updateCallBar,{passive:true});
  window.addEventListener('pageshow',updateCallBar);
  updateCallBar();
 }
 const form=document.getElementById('updates-form');
 if(form){
  const initial=(new URLSearchParams(location.search).get('interest')||'').split(',');
  const mapping={talk:'Private conversation',free:'Free sessions',masterclasses:'Paid masterclasses',letters:'Letters from Sofia'};
  const choices=[...form.querySelectorAll('input[name="offer"]')];
  const selected=initial.flatMap(key=>key==='sessions'?['Free sessions','Paid masterclasses']:mapping[key]?[mapping[key]]:[]);
  choices.forEach(input=>input.checked=selected.includes(input.value));
  const title=document.getElementById('request-title'),intro=document.getElementById('request-intro'),message=document.getElementById('update-message'),panel=document.getElementById('request-panel'),draft=document.getElementById('request-draft'),email=document.getElementById('send-update'),copy=document.getElementById('copy-update'),copyFeedback=document.getElementById('copy-feedback'),inPerson=document.getElementById('in-person-interest'),townField=document.getElementById('update-town-field'),town=document.getElementById('update-town'),learning=document.getElementById('learning-topics'),availability=document.getElementById('conversation-preference'),time=document.getElementById('conversation-time'),firstName=document.getElementById('request-name'),replyEmail=document.getElementById('request-email');
  const directTalk=initial.length===1&&initial[0]==='talk';
  const offerField=document.getElementById('request-offers'),locationField=document.getElementById('request-location'),steps=document.getElementById('request-steps'),submitButton=form.querySelector('button[type="submit"]');
  const current=()=>choices.filter(input=>input.checked).map(input=>input.value);
  if(directTalk){
   offerField.hidden=true;locationField.hidden=true;
   steps.innerHTML='<span>1. Tell Sofia when works for you</span><span>2. Review and send your request</span>';
   submitButton.textContent='Prepare my call request';
   const subject='Talk to Sofia – appointment request';
   const body="Hello Sofia,\n\nI'd like to request a private 45-minute online conversation (£49). Please let me know your availability.\n\nThank you.";
   document.getElementById('request-email-backup').href='mailto:empoweredbysofia@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   document.getElementById('backup-gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=empoweredbysofia%40gmail.com&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   document.getElementById('backup-outlook').href='https://outlook.live.com/mail/0/deeplink/compose?to=empoweredbysofia%40gmail.com&subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  }
  const updateFields=()=>{
   const picked=current();
   const talk=picked.includes(mapping.talk);
   availability.hidden=!talk;time.disabled=!talk;
   const hasLearning=picked.includes(mapping.free)||picked.includes(mapping.masterclasses);
   learning.hidden=!hasLearning;learning.querySelectorAll('input').forEach(el=>el.disabled=!hasLearning);
   townField.hidden=!inPerson.checked;town.disabled=!inPerson.checked;
   if(picked.length===1&&talk){title.textContent='Request a call with Sofia.';intro.textContent='45 minutes online · £49. Tell Sofia when generally works for you. She will confirm availability and payment arrangements directly.'}
   else if(picked.length===1&&picked.includes(mapping.letters)){title.textContent='Receive first-edition details.';intro.textContent='Find out what you’ll receive, the postal subscription price and how to join when it opens.'}
   else if(picked.length===1&&picked.includes(mapping.free)){title.textContent='Hear about the next free session.';intro.textContent='Sessions are not open for booking yet. Choose topics that interest you, if you like.'}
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
   const name=firstName.value.trim(),replyTo=replyEmail.value.trim();
   const days=hasTalk?time.value.trim():'';
   const subject=hasTalk&&offers.length===1?'Talk to Sofia – appointment request':'EmpowerED Minds – my next steps';
   const body=["Hello Sofia,","","I'd like to request the following:","- "+offers.join("\n- "),...(hasTalk?["","I understand the private online conversation costs £49 for 45 minutes. Please let me know your availability and how to confirm.",...(days?["My preferred days or times: "+days]:[])]:[]),...(topics.length?["","Learning topics I am interested in:","- "+topics.join("\n- ")]:[]),...(region?["","Where I am based: "+region]:[]),...(townValue?["Town or city: "+townValue]:[]),"","I understand this is a request, not a confirmed booking or paid subscription.","","Thank you!",...(name?[name]:[]),...(replyTo?["","Email for replies: "+replyTo]:[])].join("\n");
   draft.value=body;email.href='mailto:empoweredbysofia@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   document.getElementById('open-gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=empoweredbysofia%40gmail.com&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   document.getElementById('open-outlook').href='https://outlook.live.com/mail/0/deeplink/compose?to=empoweredbysofia%40gmail.com&subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   panel.hidden=false;copyFeedback.textContent='';panel.querySelector('h3').focus();
  });
  const clearDraft=()=>{panel.hidden=true;message.hidden=true;copyFeedback.textContent=''};
  form.addEventListener('change',()=>{updateFields();clearDraft()});
  [town,time,firstName,replyEmail].forEach(input=>input.addEventListener('input',clearDraft));
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);copyFeedback.textContent='Message copied. Paste it into your email and send it to Sofia.'}catch{draft.focus();draft.select();copyFeedback.textContent='Select and copy the message from the box.'}});
  form.hidden=false;steps.hidden=false;
 }
})();
