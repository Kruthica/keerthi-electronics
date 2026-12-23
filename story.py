def story(html,t,about,call,cards,controls):
 head=html.split('<body>')[0].replace('</head>','<link rel="stylesheet" href="/story.css"></head>')
 nav=html.split('<body>')[1].split('<main>')[0]
 contact=html.split('<section id="contact">')[1].split('</section>')[0]
 loc=html.split('<section class="map">')[1].split('</section>')[0]
 info=html.split('<section id="about">')[1].split('</section>')[0]
 photos=info.split('<div class="photos">')[1].split('</div><p>')[0]
 shots=photos.split('</div>')[:4]
 title=t('Bringing your LED TV<br>back to <em>life.</em>','உங்கள் எல்இடி டிவிக்கு மீண்டும்<br>உயிர் கொடுக்கிறோம்.')
 service=t('TV repair services','டிவி பழுதுபார்ப்பு சேவைகள்')
 return head+f'''<body class="basic"><script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData&&navigator.connection?.effectiveType!=='2g')document.body.classList.remove('basic')</script>{nav}<main>
 <div id="film"><div class="world">
 <canvas id="street" aria-hidden="true"></canvas><div class="shade"></div>
 <div class="room" id="room"><div class="table"></div>
 <div class="set"><div class="glass"><canvas id="picture" width="900" height="580"></canvas><h1>{title}</h1></div></div>
 </div>
 <div class="caption" hidden><p></p></div>
 <footer><a class="help-jump" href="#help">{t('Find my TV problem','டிவி பிரச்சினை')}</a><button id="advance">{t('Scroll to explore','ஸ்க்ரோல் செய்யவும்')}</button><a href="#contact">{t('Skip to shop details','கடை விவரங்கள்')}</a></footer><div id="progress"></div></div>
 <div class="road"></div>
 <section id="services"><div><h2>{service}</h2><p>{t('Lines on the screen, a dim picture or sound without a picture? We check the display, backlight and circuit boards.','திரையில் கோடுகள், மங்கிய படம் அல்லது ஒலி மட்டும் வருகிறதா? திரை, பேக்லைட் மற்றும் சர்க்யூட் போர்டுகளைச் சோதிக்கிறோம்.')}</p><div class="grid">{cards}</div></div></section>
 <div class="arrival"></div>
 <section id="about"><div class="spread"><div class="photos">{shots[2]}</div></div><div><small>{t('Adivaram Street','அடிவாரம் தெரு')}</small><h2>{t('Keerthi Electronics','கீர்த்தி எலக்ட்ரானிக்ஸ்')}</h2><p>{t('Visit us on Adivaram Street in Tirukazhukundram. We’re open Monday to Saturday, 9 am to 9 pm, and Sunday, 9 am to 1 pm.','திருக்கழுக்குன்றம் அடிவாரம் தெருவில் எங்கள் கடை உள்ளது. திங்கள் முதல் சனி வரை காலை 9 மணி முதல் இரவு 9 மணி வரையும், ஞாயிறு காலை 9 மணி முதல் மதியம் 1 மணி வரையும் திறந்திருக்கும்.')}</p></div></div>
 <div class="spread"><div class="photos">{shots[0]}</div>{shots[1]}</div>{shots[3]}</div></div><div><h2>{t('Inside the shop','கடையின் உள்ளே')}</h2><p>{about}</p><p>{t('Tell us your TV brand, model and what you see when you switch it on. If the fault comes and goes, a short video can help us see it too.','டிவியின் பிராண்ட், மாடல் மற்றும் அதை இயக்கும்போது என்ன தெரிகிறது என்று சொல்லுங்கள். அவ்வப்போது வரும் கோளாறைக் காணொளியாகப் பதிவு செய்து காட்டலாம்.')}</p>{call}</div></div></section>
 <div class="entry"></div></div>
 <section id="help" aria-labelledby="help-title">
 <div class="helper">
 <div class="sample"><div class="tv"><canvas id="example" aria-hidden="true" width="900" height="580"></canvas></div>
 <span id="sample-label">{t('Normal picture','இயல்பான படம்')}</span></div>
 <div class="questions">
 <h2 id="help-title">{t('What’s wrong with your TV?','உங்கள் டிவியில் என்ன பிரச்சினை?')}</h2>
 <div id="step"></div>
 <div class="help-links">{call}<a href="#contact">{t('Visit the shop','கடை முகவரி')}</a></div>
 </div></div></section>
 <section id="contact">{contact}<div class="map">{loc}</div></section>
 <div class="return"><a href="#film">{t('Back to top','மேலே செல்லவும்')}</a></div></main>
 <script src="/app.js"></script><script src="/help.js"></script><script src="/story.js" onerror="document.body.classList.add('basic')"></script></body></html>'''
