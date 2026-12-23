const $=s=>document.querySelector(s),ta=document.documentElement.lang==='ta',l=(a,b)=>ta?b:a
const room=$('#room'),caption=$('.caption'),advance=$('#advance'),still=matchMedia('(prefers-reduced-motion:reduce)').matches
let render,prev='',active='',pending=false
const film=$('#film'),service=$('#services'),about=$('#about'),world=$('.world')
function route(){
 const h=world.offsetHeight,a=service.offsetTop,b=a+service.offsetHeight,c=about.offsetTop,d=c+about.offsetHeight
 return [[0,0],[a-h,.35],[a,.42],[b,.51],[c-h,.73],[c,.75],[d,.76],[film.offsetHeight-h,.945]]
}
function interpolate(value,reverse=false){
 const points=route(),i=reverse?1:0
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j]
  if(value<=b[i])return a[1-i]+(b[1-i]-a[1-i])*Math.max(0,value-a[i])/Math.max(.0001,b[i]-a[i])
 }
 return points.at(-1)[1-i]
}
const scenes=[
 [.22,l('20+ years repairing TVs in Tirukazhukundram.','திருக்கழுக்குன்றத்தில் 20 ஆண்டுகளுக்கும் மேலாக டிவி சேவை.'),l('About Keerthi','எங்களைப் பற்றி'),'about'],
 [.41,l('LED and Smart TV repairs.','எல்இடி மற்றும் ஸ்மார்ட் டிவி பழுதுபார்ப்பு.'),l('Explore repairs','சேவைகள்'),'services'],
 [.57,l('Lines, dim screens or no picture?','கோடுகளா, மங்கலான திரையா, படம் இல்லையா?'),l('Display repair','திரை பழுதுபார்ப்பு'),'services'],
 [.71,l('Keerthi Electronics','கீர்த்தி எலக்ட்ரானிக்ஸ்'),l('Hours & directions','நேரம் மற்றும் வழி'),'contact']]
const stops=[.01,.083,.12,.157,.193]
function selectMode(mode){
 if(prev!==mode){paint(mode);prev=mode}
 $('h1').style.opacity=mode===0&&!room.classList.contains('work')?1:0
}
let lastPhase=-1
function draw(){
 pending=false
 const raw=Math.min(1,Math.max(0,scrollY/Math.max(1,film.offsetHeight-world.offsetHeight)))
 if(!render&&raw>.015&&raw<.985)loadStreet()
 const t=interpolate(scrollY)
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const entry=ease((t-.76)/.12),zoom=ease((t-.89)/.055)
 const opening=t<.22,desk=t>=.87&&t<.945,end=t>=.944
 const alpha=!render&&t>=.22&&t<.945?1:Math.max(0,Math.min(1,(.22-t)*40),zoom)
 const inside=t>=.72&&t<.945&&render
 room.classList.toggle('inside',!!inside)
 document.body.classList.toggle("entering",t>.772&&t<.845)
 room.style.opacity=inside?1:alpha
 room.style.setProperty('--blend',zoom)
 room.style.pointerEvents=alpha>.55?'auto':'none'

 room.classList.toggle('work',desk)
 const mode=opening?(t<.06?0:t<.103?1:t<.14?2:t<.174?3:4):t>=.72&&t<.925?1:0
 const phase=end?7:opening?mode:mode+8
 film.classList.toggle('finished',scrollY>=film.offsetHeight-world.offsetHeight-115)
 if(phase!==lastPhase){selectMode(mode);lastPhase=phase}
 const set=$('.set')
 if(render&&alpha<1){
 const u=Math.min(1,Math.max(0,(t-.21)/.53))
 const pose=render(still?1:u<.85?u:.85+.15*ease((u-.85)/.15),still&&inside?1:entry)
 if(inside){
 const reveal=ease((t-.72)/.02)
 const scale=pose.width/set.offsetWidth
 set.style.opacity=reveal
 set.style.transform='translateY('+(pose.y*(1-zoom)-innerHeight*.03*zoom)+'px) scale('+(scale+(1-scale)*zoom)+')'
 }
 }
 if(!inside){set.style.removeProperty('transform');set.style.removeProperty('opacity')}
 caption.hidden=!render||opening||(t>.348&&t<.516)||t>.73
 if(!caption.hidden){
 const scene=scenes.filter(a=>a[0]<=t).pop()
 if(active!==scene[0]){active=scene[0];$('.caption p').textContent=scene[1];}
 }
 $('#progress').style.width=raw*100+'%'
 advance.textContent=end?l('Visit the shop','கடைக்கு வருக'):desk?l('See the result','முடிவு'):l('Scroll to explore','ஸ்க்ரோல் செய்யவும்')
 advance.onclick=()=>{
 if(end){$('#contact').scrollIntoView({behavior:'smooth'});return}
 const target=[...stops.slice(1),.27,.415,.61,.748,.81,.846,.886,.99].find(x=>x>t+.001&&!(x===.415&&Math.abs(service.getBoundingClientRect().top)<150)&&!(x===.748&&Math.abs(about.getBoundingClientRect().top)<150))||0
 if(target===.415||target===.748){
  (target===.415?service:about).scrollIntoView({behavior:'smooth'})
  return
 }
 const position=interpolate(target,true)
 window.scrollTo({top:Math.round(position),behavior:still?'instant':'smooth'})
 }
}
function update(){if(!pending){pending=true;requestAnimationFrame(draw)}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update)
let loading=false
function loadStreet(){
 if(loading)return
 loading=true
 import('/street.js').then(m=>{render=m.renderStreet;draw()}).catch(basic)
}
function basic(){
 render=null
 document.body.classList.add('basic')
 room.style.cssText=''
 room.classList.remove('inside','work')
 $('.set').style.cssText=''

 prev=-1
 selectMode(0)
 film.classList.remove('finished')
 $('#advance').textContent=l('Services','சேவைகள்')
 $('#advance').onclick=()=>service.scrollIntoView()
 removeEventListener('scroll',update);removeEventListener('resize',update)
}
if(navigator.connection?.saveData||navigator.connection?.effectiveType==='2g'||still)basic()
else {
 document.body.classList.remove('basic')
 draw()

}

