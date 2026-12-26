/* All finder choices are held in the live page only. No tracking or storage. */
(() => {
 const finder=document.getElementById('find-path');
 if(finder){
  const routes={
   talk:{title:'Make time for a private conversation.',description:'A 45-minute conversation with Sofia to talk through a question, experience or next step. £49, by arrangement.',href:'one-to-one.html',action:'Request a conversation'},
   letters:{title:'Make a little time for yourself.',description:'Receive a physical letter each month with emotional education, reflection and a practical exercise. The subscription is in development.',href:'updates.html?interest=letters',action:'Get launch updates'},
   sessions:{title:'Explore a topic that matters to you.',description:'Discover introductory free EmpowerED Minds sessions and focused paid masterclasses. One update request covers both.',href:'updates.html?interest=sessions',action:'Get session updates'},
   unsure:{title:'Start with a free session.',description:"Get to know Sofia's approach to emotional education before deciding whether you want to go deeper.",href:'updates.html?interest=free',action:'Get free session updates'}
  };
  const topics={
   isolation:'connection and belonging',overwhelm:'emotional capacity',grief:'grief and changing expectations',identity:'identity and self-worth',guilt:'boundaries and guilt',confidence:'confidence and self-trust',parenting:'parenting and connection',send:'SEND parent wellbeing',disability:'neurodiversity, disability and self-understanding',career:'caring, career and personal identity',change:'life transitions',growth:'emotional patterns and self-understanding'
  };
  const title=document.getElementById('route-title'),description=document.getElementById('route-description'),link=document.getElementById('route-link'),topic=document.getElementById('route-topic'),location=document.getElementById('route-location-note'),localLink=document.getElementById('local-link');
  const render=()=>{
   const picked=finder.querySelector('input[name="help"]:checked')?.value||'unsure',route=routes[picked]||routes.unsure;
   const chosen=[...finder.querySelectorAll('input[name="feeling"]:checked')].map(el=>topics[el.value]).filter(Boolean);
   const region=finder.querySelector('#finder-region').value;
   title.textContent=route.title;description.textContent=route.description;link.textContent=route.action;link.href=route.href;
   topic.hidden=!chosen.length;topic.textContent=chosen.length?'You might like to explore '+chosen.slice(0,3).join(' · ')+'.':'';
   const local=region==='derby'&&(picked==='sessions'||picked==='unsure')&&finder.querySelector('input[value="isolation"]').checked;
   const international=region==='international'&&picked==='letters';
   location.hidden=!(local||international);location.textContent=local?'If you also want in-person community connection in Derby, Spark & Spectrum CIC runs a separate local offer.':international?'International postal availability will be confirmed before launch.':'';
   localLink.hidden=!local;
  };
  finder.addEventListener('change',render);finder.addEventListener('submit',event=>event.preventDefault());render();
 }
 const form=document.getElementById('updates-form');
 if(form){
  const initial=new URLSearchParams(location.search).get('interest');
  const choices=[...form.querySelectorAll('input[name="offer"]')];
  const selected=initial==='sessions'?['Free sessions','Paid masterclasses']:initial==='free'?['Free sessions']:initial==='letters'?['Letters from Sofia']:[];choices.forEach(input=>{input.checked=selected.includes(input.value)});
  const message=document.getElementById('update-message'),panel=document.getElementById('request-panel'),draft=document.getElementById('request-draft'),email=document.getElementById('send-update'),copy=document.getElementById('copy-update'),copyFeedback=document.getElementById('copy-feedback');
  form.addEventListener('submit',event=>{
   event.preventDefault();
   const offers=choices.filter(input=>input.checked).map(input=>input.value);
   if(!offers.length){message.textContent='Please choose at least one type of update.';message.hidden=false;choices[0].focus();return}
   message.hidden=true;
   const topics=[...form.querySelectorAll('input[name="topic"]:checked')].map(input=>input.value);
   const region=form.querySelector('#update-region').value;
   const body=["Hello Sofia,","","I'd like to receive updates from EmpowerED Minds by Sofia about:","- "+offers.join("\n- "),...(topics.length?["","Learning topics I am interested in:","- "+topics.join("\n- ")]:[]),...(region?["","Where I am based: "+region]:[]),"","Please contact me about these selected updates. I understand this is an interest request, not a confirmed booking or paid subscription.","","Thank you!"].join("\n");
   draft.value=body;email.href='mailto:empoweredbysofia@gmail.com?subject='+encodeURIComponent('EmpowerED Minds updates')+'&body='+encodeURIComponent(body);panel.hidden=false;copyFeedback.textContent='';panel.querySelector('h3').focus();
  });
  form.addEventListener('change',()=>{panel.hidden=true;message.hidden=true;copyFeedback.textContent=''});
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);copyFeedback.textContent='Message copied. You can paste it into an email.'}catch{draft.focus();draft.select();copyFeedback.textContent='Select and copy the message from the box.'}});
 }
})();
