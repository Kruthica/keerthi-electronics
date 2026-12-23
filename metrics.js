;(() => {
  const id = 'G-TEST000000'
  const key = 'keerthi-analytics-v1'
  const box = document.querySelector('.metrics-controls')
  const notice = document.querySelector('#metrics-choice')
  const settings = document.querySelector('#metrics-settings')
  let consent = null, loaded = false
  try { consent = localStorage.getItem(key) } catch {}
  function show(open) {
    notice.hidden = !open
    settings.setAttribute('aria-expanded', String(open))
  }
  function track() {
    if (loaded || consent !== 'yes' || location.hostname !== 'road-to-keerthi.woollyisle16384.chatgpt.site') return
    loaded = true
    window['ga-disable-' + id] = false
    window.dataLayer = window.dataLayer || []
    function gtag(){window.dataLayer.push(arguments)}
    window.gtag = gtag
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    gtag('js',new Date())
    gtag('config',id,{
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:location.hostname,
      page_location:location.origin+location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
    document.addEventListener('click', event => {
      if (consent !== 'yes') return
      const a = event.target.closest('a')
      if (!a) return
      const action = a.protocol === 'tel:' ? 'call_click' :
        a.hostname === 'wa.me' ? 'whatsapp_click' :
        a.hostname === 'www.google.com' && a.pathname.startsWith('/maps/dir/') ? 'directions_click' : null
      if (action) gtag('event',action,{send_to:id})
    },true)
  }
  function apply(value) {
    consent = value
    show(false)
    if (value === 'yes') { track(); return }
    window['ga-disable-' + id] = true
    for (const name of ['_ga','_ga_'+id.slice(2)]) {
      document.cookie = name+'=; Max-Age=0; Path=/; Domain='+location.hostname
    }
    if (loaded) location.reload()
  }
  function save(value) {
    try { localStorage.setItem(key,value) } catch {}
    apply(value)
  }
  settings.onclick = () => { show(true);document.querySelector('#metrics-no').focus({preventScroll:true}) }
  document.querySelector('#metrics-yes').onclick = () => save('yes')
  document.querySelector('#metrics-no').onclick = () => save('no')
  addEventListener('storage',e=>{if(e.key===key) apply(e.newValue)})
  box.hidden=false
  show(consent!=='yes' && consent!=='no')
  track()
})()
