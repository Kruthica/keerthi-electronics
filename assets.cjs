const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm')
require('esbuild').buildSync({entryPoints:['street.src.js'],format:'esm',bundle:true,minify:true,outfile:'dist/street.js'})
const landscape=createCanvas(900,580)
landscape.style={}
vm.runInNewContext(fs.readFileSync('dist/app.js','utf8').split('paint(0)')[0]+'paint(0)',{document:{querySelector:()=>landscape}}) 
for(let size of [96,1200]){
 const icon=size===96,c=createCanvas(size,icon?96:630),g=c.getContext('2d')
 g.fillStyle='#102a43';g.fillRect(0,0,c.width,c.height)
 if(icon)g.scale(.16,.16)
 else {
 g.fillStyle='#ffb275';g.font='bold 28px sans-serif';g.fillText('TIRUKAZHUKUNDRAM',66,175)
 g.fillStyle='#fff3de';g.font='bold 78px sans-serif';g.fillText('Keerthi',60,280);g.fillText('Electronics',60,370)
 g.font='34px sans-serif';g.fillText('LED TV repair • 20+ years',64,458)
 g.translate(630,38);g.scale(.88,.88)
 }
 g.strokeStyle='#c8d4de';g.lineWidth=10
 for (const x of [95,505]){g.beginPath();g.moveTo(x,446);g.lineTo(x+(x<300?-36:36),489);g.stroke()}
 g.fillStyle='#11151c';g.beginPath();g.roundRect(10,117,580,337,6);g.fill();g.lineWidth=3;g.stroke()
 g.drawImage(landscape,0,37,900,506,17,124,566,318)
 fs.writeFileSync('dist/'+(icon?'icon':'share')+'.png',c.toBuffer('image/png'))
}
