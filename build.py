from urllib.parse import quote
from story import story
from html import escape
from pathlib import Path
import json
from shutil import copyfile
root=Path('dist')
(root/'shop').mkdir(parents=True,exist_ok=True)
# Keep generated pages and deployable assets together in dist.
for filename in ('app.js','help.js','metrics.js','story.js','street.js','theme.js',
                 'style.css','story.css','theme.css','icon.png','share.png','three-license.txt'):
 copyfile(filename,root/filename)
for photo in ('front','technician','workshop','counter'):
 for size in ('','-360','-560'):
  filename=f'{photo}{size}.webp'
  copyfile(filename,root/'shop'/filename)
base='https://road-to-keerthi.woollyisle16384.chatgpt.site'
services=[
('crt','CRT TV','சிஆர்டி டிவி','If the picture rolls, shrinks or changes colour, describe what happens after the TV warms up. Call before transporting a heavy set.','படம் உருளுகிறதா, சுருங்குகிறதா அல்லது நிறம் மாறுகிறதா என்று தெரிவிக்கவும். கனமான டிவியை எடுத்து வருவதற்கு முன் அழைக்கவும்.'),
('led','LED TV','எல்இடி டிவி','If sound continues while the picture goes dark, tell us whether the logo appears at startup and how long the picture lasts.','ஒலி கேட்டும் படம் தெரியவில்லை என்றால், டிவியை இயக்கும்போது லோகோ தோன்றுகிறதா, படம் எவ்வளவு நேரம் தெரிகிறது என்று சொல்லுங்கள்.'),
('lcd','LCD TV','எல்சிடி டிவி','For faded colours, flicker or a white screen, check whether the TV menu looks the same as the programme. This helps narrow down the issue.','நிறம் மங்கினாலோ திரை மினுங்கினாலோ வெள்ளையாகத் தெரிந்தாலோ, டிவி மெனுவிலும் அதே பிரச்சினை உள்ளதா என்று கவனிக்கவும்.'),
('smart','Smart TV','ஸ்மார்ட் டிவி','For repeated restarts or a frozen home screen, note whether the problem occurs in one app or across the entire TV. Mention any message you see.','டிவி மீண்டும் மீண்டும் தொடங்கினாலோ திரை உறைந்தாலோ, ஒரே செயலியில் மட்டும் பிரச்சினையா என்று கவனிக்கவும். திரையில் வரும் செய்தியைத் தெரிவிக்கவும்.'),
('oled-qled','OLED & QLED TV','OLED மற்றும் QLED டிவி','Describe any persistent image, dark patch or uneven colour. The exact model matters because OLED and QLED displays use different technologies.','திரையில் நிலையாகத் தெரியும் படம், கரும்புள்ளி அல்லது நிற வேறுபாட்டைத் தெரிவிக்கவும். OLED மற்றும் QLED தொழில்நுட்பங்கள் வேறுபடுவதால் மாடல் எண் முக்கியம்.'),
('motherboard','Motherboard','மதர்போர்டு','A TV stuck on its logo or failing to detect HDMI devices may need a circuit board inspection. These symptoms alone cannot confirm a board fault.','டிவி லோகோவில் நின்றாலோ HDMI சாதனங்களைக் கண்டறியவில்லை என்றாலோ சர்க்யூட் போர்டைப் பரிசோதிக்க வேண்டியிருக்கலாம். பரிசோதனைக்குப் பிறகே காரணம் தெரியும்.'),
('display','Display & backlight','திரை மற்றும் பேக்லைட்','For lines, dark bands or uneven brightness, describe the affected area and whether it changes over time. Inspection helps distinguish lighting and panel faults.','கோடுகள், இருண்ட பகுதிகள் அல்லது வெளிச்ச வேறுபாடு எங்கு தெரிகிறது, நேரம் செல்லும்போது மாறுகிறதா என்று தெரிவிக்கவும்.')]
urls=[]
for ta in (0,1):
 def t(a,b):return b if ta else a
 for idx in range(-1,7):
  home=idx==-1
  slug,en,tm,e,d=services[idx]
  path='' if home else 'services/'+slug+'-repair/'
  a='/'+path
  b='/ta/'+path
  url=t(a,b)
  urls.append(base+url)
  folder=root/url.strip('/')
  folder.mkdir(exist_ok=True,parents=True)
  start=t('/','/ta/')
  place=t('Tirukazhukundram','திருக்கழுக்குன்றம்')
  name=t(en+' repair',tm+' பழுதுபார்ப்பு')
  title=(t('LED & Smart TV repair','எல்இடி மற்றும் ஸ்மார்ட் டிவி பழுதுபார்ப்பு') if home else name)+' · '+place+' | Keerthi Electronics'
  about=t('Over 20 years of TV repair experience in Tirukazhukundram, across all major brands.','திருக்கழுக்குன்றத்தில் 20 ஆண்டுகளுக்கும் மேலாக அனைத்து முக்கிய பிராண்ட் டிவிகளையும் பழுதுபார்க்கிறோம்.')
  call=f'<a class="cta" href="tel:+919443597316">{t("Call","அழைக்கவும்")} 94435 97316</a>'
  greeting=t('Hello Keerthi Electronics, I need help with my TV.','வணக்கம் கீர்த்தி எலக்ட்ரானிக்ஸ், என் டிவியைப் பழுதுபார்க்க உதவி வேண்டும்.')
  whatsapp=f'<a class="whatsapp" href="https://wa.me/919443597316?text={quote(greeting)}" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17a9.5 9.5 0 1 1 3 3L2 22Z"/><path d="M8 7h2l1 3-1.4 1.2a8 8 0 0 0 3.2 3.2L14 13l3 1v2c0 3-5 1-8-2S6 7 8 7Z" fill="currentColor" stroke="none"/></svg>WhatsApp</a>'
  call=f'<span class="contact-actions">{call}{whatsapp}</span>'
  cards=''.join(f'<a class="card" href="{start}services/{v[0]}-repair/">{v[1+ta]} {t("repair","பழுதுபார்ப்பு")}</a>' for v in services[1:]+services[:1])
  labels=[t('Normal','இயல்பு'),t('Lines','கோடுகள்'),t('Dim picture','மங்கிய படம்'),t('Colour shift','நிற மாற்றம்'),t('No picture','படம் இல்லை')]
  controls=''.join(f'<button data-mode="{i}" aria-pressed="{str(i==0).lower()}">{x}</button>' for i,x in enumerate(labels))
  shots=[
   ('technician',t('Technician at work inside Keerthi Electronics','கடையில் பணிபுரியும் தொழில்நுட்ப நிபுணர்')),
   ('workshop',t('Flat-screen TVs inside the shop','கடையில் உள்ள டிவிகள்')),
   ('front',t('Keerthi Electronics on Adivaram Street','அடிவாரம் தெருவில் கீர்த்தி எலக்ட்ரானிக்ஸ்')),
   ('counter',t('Electronics and accessories at the counter','கடையில் மின்னணு சாதனங்கள் மற்றும் உதிரிப்பாகங்கள்'))]
  sizes={'front':(921,710),'technician':(885,680),'workshop':(872,695),'counter':(886,695)}
  def photo_size(key):
   return '(max-width:850px) 44vw, min(22vw, 270px)' if key in ('counter','workshop') else '(max-width:850px) 90vw, min(46vw, 610px)'
  photos='<div class="photos">'+''.join(f'<div><img src="/shop/{key}.webp" srcset="/shop/{key}-360.webp 360w, /shop/{key}-560.webp 560w, /shop/{key}.webp {sizes[key][0]}w" sizes="{photo_size(key)}" width="{sizes[key][0]}" height="{sizes[key][1]}" loading="lazy" decoding="async" alt="{alt}"></div>' for key,alt in shots)+'</div>'
  hero=f'''<div class="copy"><small>{place} · {t("TV repair","டிவி பழுதுபார்ப்பு")}</small><h1>{t("Bringing your TV<br>back to <em>life.</em>","உங்கள் டிவிக்கு மீண்டும் <em>உயிர் கொடுக்கிறோம்.</em>") if home else name}</h1><p>{about if home else t(e,d)}</p>{call} <a class="link" href="#services">{t("Our services","சேவைகள்")}</a></div>'''
  business=dict({'@context':'https://schema.org','@type':'LocalBusiness'},name='Keerthi Electronics',telephone='+919443597316',url=base+'/',address={'@type':'PostalAddress','streetAddress':'Adivaram Street','addressLocality':'Tirukazhukundram','postalCode':'603109','addressRegion':'Tamil Nadu','addressCountry':'IN'},openingHours=['Mo-Sa 09:00-21:00','Su 09:00-13:00'],alternateName='கீர்த்தி எலக்ட்ரானிக்ஸ்')
  description=t('LED and Smart TV repair on Adivaram Street, Tirukazhukundram. Call or WhatsApp 94435 97316. Mon–Sat 9 am–9 pm. Sun 9 am–1 pm.', 'திருக்கழுக்குன்றம் அடிவாரம் தெருவில் எல்இடி மற்றும் ஸ்மார்ட் டிவி பழுதுபார்ப்பு. திங்கள்–சனி காலை 9 முதல் இரவு 9 வரை. ஞாயிறு காலை 9 முதல் மதியம் 1 வரை. அழைக்க 94435 97316.') if home else t(name+' in Tirukazhukundram at Keerthi Electronics. Call or WhatsApp 94435 97316, or visit our Adivaram Street shop any day of the week.', 'திருக்கழுக்குன்றத்தில் '+name+'. அடிவாரம் தெரு, கீர்த்தி எலக்ட்ரானிக்ஸ். அழைக்க அல்லது வாட்ஸ்அப்பில் தொடர்புகொள்ள 94435 97316.')
  business.update({'@id':base+'/#shop','image':base+'/shop/front.webp','geo':{'@type':'GeoCoordinates','latitude':12.6077865,'longitude':80.0578413},'hasMap':'https://maps.app.goo.gl/vVaq1JgrASf9URKm6','areaServed':place,'openingHoursSpecification':[{'@type':'OpeningHoursSpecification','dayOfWeek':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],'opens':'09:00','closes':'21:00'},{'@type':'OpeningHoursSpecification','dayOfWeek':['Sunday'],'opens':'09:00','closes':'13:00'}]})
  html=f'''<!doctype html><html lang="{t('en','ta')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}</title><meta name="description" content="{escape(description)}"><link rel="canonical" href="{base+url}"><link rel="alternate" hreflang="en" href="{base+a}"><link rel="alternate" hreflang="ta" href="{base+b}"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">{json.dumps(business)}</script></head>
<body><header><nav><a class="brand" href="{start}">Keerthi <em>Electronics</em></a><a class="desk" href="#services">{t('Services','சேவைகள்')}</a><a class="desk" href="#about">{t('About','எங்களைப் பற்றி')}</a><a class="desk" href="#contact">{t('Contact','தொடர்பு')}</a><a href="{t(b,a)}">{t('தமிழ்','English')}</a><a class="cta" href="tel:+919443597316">{t('Call now','அழைக்க')}</a></nav></header>
<main><section class="hero">{hero}<div class="demo"><div class="tv"><canvas id="picture" width="900" height="580"></canvas></div><div class="modes">{controls}</div></div></section>
{'<div id="journey"><div class="view" aria-hidden="true"><canvas id="street"></canvas></div><div class="chapters">' if home else ''}
<section id="services"><div><h2>{t('TV repair services','டிவி பழுதுபார்ப்பு சேவைகள்')}</h2><div class="grid">{cards}</div></div></section>
<section id="about"><div><h2>{t('About Keerthi Electronics','கீர்த்தி எலக்ட்ரானிக்ஸ் பற்றி')}</h2>{photos}<p>{about} {t('We repair LED and Smart TV screens, backlights and circuit boards at our Adivaram Street shop.','எல்இடி மற்றும் ஸ்மார்ட் டிவிகளின் திரை, பேக்லைட் மற்றும் சர்க்யூட் போர்டுகளை அடிவாரம் தெருவில் உள்ள எங்கள் கடையில் பழுதுபார்க்கிறோம்.')}</p><a class="link" href="#contact">{t('Find the shop','கடையின் முகவரி')}</a></div></section>
<section id="contact"><div><h2>{t('Visit the shop','எங்கள் கடை')}</h2><p>{t('Adivaram Street, Tirukazhukundram','அடிவாரம் தெரு, திருக்கழுக்குன்றம்')}<br>{t('Tamil Nadu','தமிழ்நாடு')} 603109</p><p>{t('Monday – Saturday · 9 am – 9 pm<br>Sunday · 9 am – 1 pm','திங்கள் முதல் சனி வரை · காலை 9 – இரவு 9<br>ஞாயிறு · காலை 9 – மதியம் 1')}</p>{call}<p><a class="link" href="https://maps.app.goo.gl/vVaq1JgrASf9URKm6">{t('Keerthi Electronics on Google Maps','கூகுள் மேப்ஸில் கீர்த்தி எலக்ட்ரானிக்ஸ்')}</a></p><p><a class="link" href="https://www.google.com/maps/dir/?api=1&destination=12.6077865,80.0578413">{t('Get directions','வழித்தடம்')}</a> <a class="link" href="https://maps.app.goo.gl/bWvnstP5hSLDMQ6R6">{t('Storefront photo','கடையின் படம்')}</a></p></div></section>{'</div></div>' if home else ''}<section class="map"><iframe title="{place}" loading="lazy" src="https://maps.google.com/maps?q=12.6077865,80.0578413&z=17&output=embed"></iframe></section></main><script src="/app.js"></script></body></html>'''
  html=html.replace('<a class="cta" href="tel:', '<a class="directions" href="https://www.google.com/maps/dir/?api=1&destination=12.6077865,80.0578413">'+t('Directions','வழித்தடம்')+'</a><a class="cta" href="tel:',1)
  if home: html=story(html,t,about,call,cards,controls)
  if not home:
   business={'@context':'https://schema.org','@type':'Service','serviceType':name,'url':base+url,'areaServed':place,'provider':{k:v for k,v in business.items() if k!='@context'}}
   html=html.split('<script type="application/ld+json">')[0]+'<script type="application/ld+json">'+json.dumps(business)+'</script>'+html.split('</script>',1)[1]
  title_safe=escape(title)
  desc=escape(description)
  meta=f'<link rel="icon" type="image/png" sizes="96x96" href="/icon.png"><meta name="theme-color" content="#102a43"><link rel="alternate" hreflang="x-default" href="{base+a}"><meta property="og:title" content="{title_safe}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:url" content="{base+url}"><meta property="og:image" content="{base}/share.png"><meta property="og:image:alt" content="Keerthi Electronics TV repair, Tirukazhukundram"><meta name="twitter:card" content="summary_large_image">'
  html=html.replace('</head>',meta+'</head>').replace('class="desk" href="#services"','class="desk repairs" href="#services"').replace('<canvas id="picture"','<canvas aria-hidden="true" id="picture"')
  if not home:
   html=html.replace('</h1><p>', '</h1><p>').replace('</p>'+call, '</p><p class="prepare">'+t('When you call, have the brand and model number handy. Tell us when the problem started and whether it comes and goes.','அழைக்கும்போது டிவி பிராண்ட் மற்றும் மாடல் எண்ணைத் தயாராக வைத்திருங்கள். பிரச்சினை எப்போது தொடங்கியது, தொடர்ந்து இருக்கிறதா அல்லது அவ்வப்போது ஏற்படுகிறதா என்று தெரிவிக்கவும்.')+'</p>'+call,1)
   html=html.replace('class="demo">','class="demo"><h2 class="demo-title">'+t('Compare picture faults','திரைப் பிரச்சினைகளை ஒப்பிடுங்கள்')+'</h2>')
  html=html.replace('<iframe title=', '<iframe referrerpolicy="no-referrer-when-downgrade" title=')
  html=html.replace('<meta property="og:image"','<meta property="og:locale" content="'+t('en_IN','ta_IN')+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image"')
  html=html.replace('<a href="'+t(b,a)+'">','<a hreflang="'+t('ta','en')+'" lang="'+t('ta','en')+'" href="'+t(b,a)+'">')
  if not home:
   html=html.replace('<div class="modes">','<div class="modes" role="group" aria-label="'+t('Compare picture faults','திரைப் பிரச்சினைகளை ஒப்பிடுங்கள்')+'">')
  switch='<button class="theme" type="button" hidden></button>'
  html=html.replace('</nav>',switch+'</nav>').replace('</head>','<link rel="stylesheet" href="/theme.css"><script defer src="/theme.js"></script></head>')
  html=html.replace('</head>','<noscript><style>.demo,.theme,#advance,#help,.help-jump{display:none!important}</style></noscript></head>')
  notice=f"""<div class="metrics-controls" hidden><button type="button" id="metrics-settings" aria-controls="metrics-choice">{t('Analytics preferences','பகுப்பாய்வு விருப்பங்கள்')}</button>
  <div role="region" id="metrics-choice" aria-label="{t('Optional analytics','விருப்பப் பகுப்பாய்வு')}" hidden>
  <p>{t('Allow Google Analytics cookies to count visits and clicks on Call, WhatsApp and Directions? We don’t include your message or TV symptoms.','வருகைகளையும் அழைப்பு, WhatsApp, வழித்தடப் பொத்தான்களின் பயன்பாட்டையும் கணக்கிட Google Analytics குக்கீகளை அனுமதிக்கிறீர்களா? உங்கள் செய்தியையும் டிவி பிரச்சினை விவரங்களையும் சேர்க்க மாட்டோம்.')}</p>
  <div><button type="button" id="metrics-no">{t('No thanks','வேண்டாம்')}</button><button type="button" id="metrics-yes">{t('Allow analytics','அனுமதிக்கிறேன்')}</button></div></div></div>"""
  html=html.replace('</head>','<script defer src="/metrics.js"></script></head>').replace('</body>',notice+'</body>')
  (folder/'index.html').write_text(html)
(root/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+u+'</loc></url>' for u in urls)+'</urlset>')
(root/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml')
