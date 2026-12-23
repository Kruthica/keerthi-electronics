const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const code=fs.readFileSync('dist/metrics.js','utf8')
function run(lang){
 const nodes={},events={},scripts=[],window={},store={}
 const document={referrer:'https://example.org/?private',documentElement:{lang},
 querySelector(key){return nodes[key]??={setAttribute(){},focus(){}}},addEventListener(k,cb){events[k]=cb},createElement(){return {}},head:{append(x){scripts.push(x)}}}
 const location=new URL('https://road-to-keerthi.woollyisle16384.chatgpt.site/'+(lang==='ta'?'ta/':'')+'?private')
 location.reload=()=>{}
 vm.runInNewContext(code,{window,document,location,localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},URL,addEventListener(){}})
 assert.equal(scripts.length,0)
 nodes['#metrics-no'].onclick()
 assert.equal(scripts.length,0)
 nodes['#metrics-settings'].onclick()
 nodes['#metrics-yes'].onclick()
 assert.equal(scripts.length,1)
 assert.match(scripts[0].src,/G-TEST000000$/)
 for (const href of ['tel:+919443597316','https://wa.me/919443597316?text=private','https://www.google.com/maps/dir/?api=1','https://example.org/'])events.click({target:{closest:()=>new URL(href)}})
 assert.deepEqual(Array.from(window.dataLayer.slice(3),v=>v[1]),['call_click','whatsapp_click','directions_click'])
 assert.doesNotMatch(JSON.stringify(window.dataLayer),/private|9443597316/)
 nodes['#metrics-no'].onclick()
 events.click({target:{closest:()=>new URL('tel:+919443597316')}})
 assert.equal(window.dataLayer.length,6)
 console.log(lang,'passed')
}
run('en');run('ta')
