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
for v in versions[:6]:
    a=attrs(v)
    info('version',a['versionString'],a.get('appStoreState'),a.get('appVersionState'),a['releaseType'])
builds=api('builds',**{'filter[app]':app,'filter[version]':'92.1'})
for b in builds:
    info('build',attrs(b)['version'],attrs(b)['processingState'],attrs(b)['expired'],attrs(b).get('usesNonExemptEncryption'),attrs(api('builds/'+b['id']+'/preReleaseVersion'))['version'])
for v in versions[:2]:
    prefix='appStoreVersions/'+v['id']+'/'
    for loc in api(prefix+'appStoreVersionLocalizations'):
        sets=api('appStoreVersionLocalizations/'+loc['id']+'/appScreenshotSets')
        info('locale',attrs(v)['versionString'],attrs(loc)['locale'],[attrs(s)['screenshotDisplayType'] for s in sets])
    detail=api(prefix+'appStoreReviewDetail')
    if detail:info('review fields present',[k for k,x in attrs(detail).items() if x])
