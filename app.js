const screenTV=document.querySelector('#picture'),g=screenTV.getContext('2d')
function paint(mode,screenTV=document.querySelector("#picture")){
const g=screenTV.getContext("2d")
let sky=g.createLinearGradient(0,0,0,580);['#142960','#578bcd','#ffba78','#347eab','#132c51'].forEach((k,i)=>sky.addColorStop(i/4,k))
g.fillStyle=sky;g.fillRect(0,0,900,580)
g.fillStyle='#fff7c4';g.beginPath();g.arc(530,223,101,0,7);g.fill()
for(let i=0;i<4;i++){g.fillStyle=['#8a7995','#56638b','#304c74','#132e4a'][i];g.beginPath();g.moveTo(0,580);for(let x=0;x<=900;x++)g.lineTo(x,180+i*46+Math.sin(x/123+i)*46+Math.cos(x/43+i)*18+125*Math.sin(x/295));g.lineTo(900,580);g.fill()}
g.fillStyle=sky;g.fillRect(0,394,900,190)
for(let i=0;i<270;i++){g.fillStyle=i%3?'#93dcff':'#fff5a0';g.fillRect(530+Math.sin(i*32)*i*.56,394+i*.69,13+i%50,2)}
g.fillStyle='#112439'
for(let x=0;x<900;x+=4){let y=385+215*Math.sin(x/280);g.fillRect(x,y,5,220);if(x%24===0){let h=25+95*(1-Math.sin(x/280))*(1+Math.cos(x*5)*.5);for(let j=0;j<4;j++){g.beginPath();g.moveTo(x,y-h+j*h*.2);g.lineTo(x-h*.17,y-h*.6+j*h*.2);g.lineTo(x+h*.17,y-h*.6+j*h*.2);g.fill()}}}
g.strokeStyle='#152537';g.lineWidth=5;for(let [x,y] of [[260,130],[310,100],[362,149]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+19,y,x+22,y+14);g.quadraticCurveTo(x+30,y,x+46,y-3);g.stroke()}
if(mode===1)for(let i=0;i<35;i++){g.fillStyle='hsl('+i*57+' 90% 60%)';g.fillRect(300+Math.sin(i)*110,0,4,580)}
screenTV.style.filter=['none','none','brightness(.2)','hue-rotate(135deg)','brightness(0)'][mode]
}
paint(0)
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>{paint(+b.dataset.mode);document.querySelectorAll('.modes button').forEach(a=>a.setAttribute('aria-pressed',a===b))})
