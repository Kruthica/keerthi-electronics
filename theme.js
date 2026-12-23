;(()=>{
 const root=document.documentElement
 const tamil=root.lang==='ta'
 const label=(en,ta)=>tamil?ta:en
 try{if(localStorage.getItem('keerthi-theme')==='light')root.dataset.theme='light'}catch{}
 document.addEventListener('DOMContentLoaded',()=>{
  const theme=document.querySelector('.theme')
  function refresh(){
   const light=root.dataset.theme==='light'
   theme.textContent=light?label('Dark mode','இருள் முறை'):label('Light mode','ஒளி முறை')
   theme.setAttribute('aria-label',light?label('Switch to dark mode','இருள் முறைக்கு மாற்றவும்'):label('Switch to light mode','ஒளி முறைக்கு மாற்றவும்'))
   document.querySelector('meta[name="theme-color"]').content=light?'#f6fafd':'#101c2c'
  }
  theme.hidden=false
  refresh()
  theme.onclick=()=>{
   root.dataset.theme=root.dataset.theme==='light'?'dark':'light'
   try{localStorage.setItem('keerthi-theme',root.dataset.theme)}catch{}
   refresh()
   window.dispatchEvent(new Event('resize'))
  }
  const photos=[...document.querySelectorAll('.photos img')]
  if(!photos.length)return
  const viewer=document.createElement('dialog'),image=new Image(),close=document.createElement('button')
  viewer.className='viewer'
  close.textContent=label('Close','மூடு')
  close.onclick=()=>viewer.close()
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
  viewer.append(image,close)
  document.body.append(viewer)
  for(const photo of photos){
   const button=document.createElement('button')
   button.className='enlarge'
   button.setAttribute('aria-label',label('Enlarge photo of ','படத்தைப் பெரிதாக்கு · ')+photo.alt)
   button.setAttribute('aria-haspopup','dialog')
   photo.replaceWith(button)
   button.append(photo)
   button.onclick=()=>{
    image.src=photo.src
    image.alt=photo.alt
    viewer.setAttribute('aria-label',photo.alt)
    viewer.showModal()
   }
  }
 })
})()
