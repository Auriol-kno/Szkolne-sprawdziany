import os,sys,time,json,requests,jwt
from pathlib import Path
base='https://api.appstoreconnect.apple.com/v1/'
def api(path,method='GET',body=None,**params):
    now=int(time.time())
    token=jwt.encode(dict(iss=os.environ['ASC_ISSUER_ID'],aud='appstoreconnect-v1',iat=now-10,exp=now+600),os.environ['ASC_PRIVATE_KEY'].replace('\\n','\n'),algorithm='ES256',headers={'kid':os.environ['ASC_KEY_ID']})
    r=requests.request(method,base+path,params=params,json=body,headers={'Authorization':'Bearer '+token},timeout=60,allow_redirects=False)
    if not r.ok:
        print('ASC_ERROR',method,path.split('/')[0],r.status_code,flush=True)
        for e in r.json().get('errors',[]):
            print(e.get('code'),e.get('title'),e.get('source'),str(e.get('detail',''))[:300],flush=True)
        sys.exit(1)
    return r.json()['data'] if r.content else None
def attrs(item):
    return item['attributes']
def info(*args):
    print('STORE121',*args,flush=True)
app='6841369480'
assert attrs(api('apps/'+app))['bundleId']=='com.tomekkno.level4'
root='apps/'+app+'/'

versions=api(root+'appStoreVersions',**{'filter[platform]':'IOS','limit':20})
v=next(x for x in versions if attrs(x)['versionString']=='1.2.1')
info('version',attrs(v)['appStoreState'],attrs(v)['releaseType'])
assert attrs(v)['releaseType']=='MANUAL'
subs=api('reviewSubmissions',**{'filter[app]':app,'filter[platform]':'IOS'})
for r in subs:
 if attrs(r)['state'] in ['WAITING_FOR_REVIEW','IN_REVIEW']:
  items=api('reviewSubmissions/'+r['id']+'/items',include='appStoreVersion')
  ids=[x['relationships']['appStoreVersion']['data']['id'] for x in items]
  if v['id'] not in ids:continue
  assert ids==[v['id']]
  api('reviewSubmissions/'+r['id'],'PATCH',{'data':{'type':'reviewSubmissions','id':r['id'],'attributes':{'canceled':True}}})
  info('CANCELED',attrs(api('reviewSubmissions/'+r['id']))['state'])
info('version final',attrs(api('appStoreVersions/'+v['id']))['appStoreState'])
