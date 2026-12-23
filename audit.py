from pathlib import Path
from html.parser import HTMLParser
import re,json,xml.etree.ElementTree as ET,gzip
base='https://road-to-keerthi.woollyisle16384.chatgpt.site'
root=Path('dist')
paths=list(root.rglob('index.html'))
urls={base+'/'+str(p.parent.relative_to(root)).replace('.','')+('/' if p.parent!=root else '') for p in paths}
assert len(urls)==16 and urls=={i.text for i in ET.parse(root/'sitemap.xml').findall('.//{*}loc')}
titles=set()
descriptions=set()
class H(HTMLParser):
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:ids.append(a['id'])
  for k in ['src','href']:
   if k in a: links.append(a[k])
for p in paths:
 html=p.read_text()
 ids=[];links=[]
 H().feed(html)
 assert len(ids)==len(set(ids))
 for l in links:
  if l.startswith('#'):assert l[1:] in ids,l
  if l.startswith('/'):
   target=root/l[1:]
   assert target.is_file() or (target/'index.html').is_file(),l
  if l.startswith('tel:'): assert l=='tel:+919443597316'
 title=re.search('<title>(.*?)</title>',html)[1]
 desc=re.search('name="description" content="([^"]+)',html)[1]
 assert desc not in descriptions and '94435 97316' in desc
 descriptions.add(desc)
 assert html.count('https://wa.me/919443597316?text=')>=2
 expected=base+'/'+p.relative_to(root).as_posix().removesuffix('index.html')
 assert f'rel="canonical" href="{expected}"' in html
 assert title not in titles
 titles.add(title)
 schema=json.loads(re.search('ld\\+json">(.*?)</script>',html)[1])
 assert schema['@type'] in ('LocalBusiness','Service')
 assert schema.get("provider",schema)["telephone"]=="+919443597316"
 assert schema.get("provider",schema)["geo"]["latitude"]==12.6077865
 assert html.count('<h1>')==1 and 'og:image' in html and html.count('<link rel="alternate" hreflang=')==3 and 'noindex' not in html
 assert re.search('rel="canonical" href="([^"]+)',html)[1] in urls
print(len(paths),'pages passed local checks')
for name in ['index.html','style.css','story.css','story.js','app.js','street.js']:
 data=(root/name).read_bytes();print(name,len(data),len(gzip.compress(data)))
for path in paths:
 page=path.read_text()
 data=json.loads(re.search('ld[+]json">(.*?)</script>',page)[1])
 shop=data.get('provider',data)
 assert shop['hasMap']=='https://maps.app.goo.gl/vVaq1JgrASf9URKm6'
 assert 'href="'+shop['hasMap']+'"' in page
 assert shop['openingHoursSpecification'][1]=={'@type':'OpeningHoursSpecification','dayOfWeek':['Sunday'],'opens':'09:00','closes':'13:00'}
 assert ('ஞாயிறு · காலை 9 – மதியம் 1' if 'ta' in path.parts else 'Sunday · 9 am – 1 pm') in page
print('Verified Maps and Sunday hours on all pages')
