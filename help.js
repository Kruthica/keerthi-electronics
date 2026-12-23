;(()=>{
 const tamil=document.documentElement.lang==='ta'
 const tr=(a,b)=>tamil?b:a
 const step=document.querySelector('#step'),screen=document.querySelector('#example'),label=document.querySelector('#sample-label')
 const chat=document.querySelector('.help-links .whatsapp')
 const defaultChat=chat.href
 function draft(summary){
  const url=new URL(defaultChat)
  if(summary)url.searchParams.set('text',tr('Hello Keerthi Electronics, ','வணக்கம் கீர்த்தி எலக்ட்ரானிக்ஸ், ')+summary+tr(' Could you help me with this?',' உதவ முடியுமா?'))
  document.querySelectorAll('a.whatsapp').forEach(link=>link.href=url.href)
 }
 const menu=tr('Do you see it on the TV’s own menu too?','டிவியின் மெனுவிலும் இப்படித் தெரிகிறதா?')
 const display=tr('The screen or its connections may need checking.','திரை அல்லது அதன் இணைப்புகளைச் சரிபார்க்க வேண்டியிருக்கலாம்.')
 const source=tr('If the menu looks normal, the input device, cable or app may be involved.','மெனு சரியாகத் தெரிந்தால், இணைக்கப்பட்ட சாதனம், கேபிள் அல்லது செயலியில் சிக்கல் இருக்கலாம்.')
 const menuAnswers=[
  [tr('Yes','ஆம்'),tr('It also shows on the TV menu.','டிவி மெனுவிலும் இப்படித் தெரிகிறது.'),display],
  [tr('No','இல்லை'),tr('The TV menu looks normal.','டிவி மெனு சரியாகத் தெரிகிறது.'),source]
 ]
 const issues=[
  [1,tr('Lines on screen','திரையில் கோடுகள்'),tr('My TV has lines across the screen.','என் டிவி திரையில் கோடுகள் தெரிகின்றன.'),menu,menuAnswers],
  [2,tr('Dim picture','மங்கிய படம்'),tr('My TV picture is very dim.','என் டிவியில் படம் மிகவும் மங்கலாகத் தெரிகிறது.'),tr('Is the picture dim on every channel or app?','எல்லா சேனல்களிலும் செயலிகளிலும் படம் மங்கலாக உள்ளதா?'),[
   [tr('Yes, everywhere','ஆம், எல்லாவற்றிலும்'),tr('It happens on every channel or app I try.','எல்லா சேனல்களிலும் செயலிகளிலும் இப்படித்தான் தெரிகிறது.'),tr('Picture settings or the backlight may need checking.','பட அமைப்புகள் அல்லது பேக்லைட்டைச் சரிபார்க்க வேண்டியிருக்கலாம்.')],
   [tr('Only on some','சிலவற்றில் மட்டும்'),tr('It only happens on some channels or apps.','சில சேனல்களில் அல்லது செயலிகளில் மட்டும் இப்படி நடக்கிறது.'),tr('The programme or app may be affecting the brightness.','நிகழ்ச்சி அல்லது செயலியைப் பொறுத்து வெளிச்சம் மாறலாம்.')]
  ]],
  [3,tr('Wrong colours','நிறம் மாறுகிறது'),tr('The colours on my TV look wrong.','என் டிவியில் நிறங்கள் மாறித் தெரிகின்றன.'),menu,menuAnswers],
  [4,tr('No picture','படம் இல்லை'),tr('My TV screen is blank.','என் டிவியில் படம் வரவில்லை.'),tr('Can you still hear sound?','ஒலி கேட்கிறதா?'),[
   [tr('Yes','ஆம்'),tr('I can still hear sound.','ஒலி மட்டும் கேட்கிறது.'),tr('The backlight or display may need checking.','பேக்லைட் அல்லது திரையைச் சரிபார்க்க வேண்டியிருக்கலாம்.')],
   [tr('No','இல்லை'),tr('There’s no sound either.','ஒலியும் வரவில்லை.'),tr('The power supply or main board may need checking.','மின்சாரப் பகுதி அல்லது மெயின் போர்டைச் சரிபார்க்க வேண்டியிருக்கலாம்.')],
   [tr('Sometimes','சில நேரங்களில்'),tr('Sound comes and goes.','ஒலி விட்டு விட்டு வருகிறது.'),tr('An intermittent signal or internal fault is possible.','சிக்னல் அல்லது டிவியின் உட்பகுதியில் சிக்கல் இருக்கலாம்.')]
  ]]
 ]
 function node(tag,text,css){
  const el=document.createElement(tag)
  el.textContent=text
  if(css)el.className=css
  return el
 }
 function button(text,action,css){
  const b=node('button',text,css)
  b.onclick=action
  return b
 }
 function present(title,children,focus=true){
  const heading=node('h3',title)
  heading.tabIndex=-1
  step.replaceChildren(heading,...children)
  if(focus){
   heading.focus({preventScroll:true})
   const rect=document.querySelector('.questions').getBoundingClientRect()
   if(rect.bottom>innerHeight||rect.top<document.querySelector('header').offsetHeight)
    document.querySelector('.questions').scrollIntoView({block:'nearest',behavior:'instant'})
  }
 }
 function start(focus=true){
  draft()
  paint(0,screen)
  label.textContent=tr('Normal picture','இயல்பான படம்')
  const grid=node('div','','symptoms')
  for(const issue of issues){
   const b=button(issue[1],()=>ask(issue))
   const mini=document.createElement('canvas')
   mini.width=900;mini.height=580;mini.setAttribute('aria-hidden','true')
   paint(issue[0],mini)
   b.prepend(mini)
   grid.append(b)
  }
  present(tr('Choose the closest match.','பொருத்தமான படத்தைத் தேர்வு செய்யுங்கள்.'),[grid,button(tr('Something else','வேறு பிரச்சினை'),()=>ask(other),'plain')],focus)
 }
 const other=[0,tr('Other issue','வேறு பிரச்சினை'),tr('I need help with my TV.','என் டிவிக்கு உதவி தேவை.'),tr('How often does it happen?','எப்போது பிரச்சினை வருகிறது?'),[
  [tr('Every time','ஒவ்வொரு முறையும்'),tr('The problem happens every time I use it.','டிவியைப் பயன்படுத்தும் ஒவ்வொரு முறையும் பிரச்சினை வருகிறது.')],
  [tr('Sometimes','சில நேரங்களில்'),tr('The problem comes and goes.','அவ்வப்போது பிரச்சினை வருகிறது.')]
 ]]
 function ask(issue){
  draft(issue[2])
  paint(issue[0],screen)
  label.textContent=issue[1]
  const answers=node('div','','answers')
  for(const option of [...issue[4],[tr('Not sure','தெரியவில்லை'),'']]){
   answers.append(button(option[0],()=>result(issue,option)))
  }
  present(issue[3],[answers,button(tr('Change problem','பிரச்சினையை மாற்றவும்'),()=>start(),'plain')])
 }
 function result(issue,answer){
  const quote=node('blockquote',[issue[2],answer[1]].filter(Boolean).join(' '))
  draft(quote.textContent)
  const note=node('p',answer[2]?answer[2]+' '+tr('A technician can confirm the cause.','சரியான காரணத்தை நிபுணர் பரிசோதித்துக் கூறுவார்.'):tr('Tell us the TV brand and model if you know them, and what happens when you turn it on.','தெரிந்தால் டிவியின் பிராண்ட், மாடல் மற்றும் அதை இயக்கும்போது என்ன நடக்கிறது என்று சொல்லுங்கள்.'))
  const actions=node('div','','answers')
  actions.append(button(tr('Change answer','பதிலை மாற்றவும்'),()=>ask(issue),'plain'),button(tr('Start over','மீண்டும் தொடங்கவும்'),()=>start(),'plain'))
  present(tr('Your message for the shop','கடைக்கான உங்கள் செய்தி'),[quote,note,actions])
 }
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();start(false)}
  },{rootMargin:'850px 0px'})
  observer.observe(document.querySelector('#help'))
 }else start(false)
})()
