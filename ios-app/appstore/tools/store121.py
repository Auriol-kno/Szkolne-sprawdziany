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
build_number=os.environ.get('STORE_BUILD','93.1')
for attempt in range(90):
    builds=api('builds',**{'filter[app]':app,'filter[version]':build_number})
    if any(attrs(b)['processingState']=='VALID' for b in builds):break
    if attempt%4==0:info('waiting for build',build_number)
    time.sleep(10)
for b in builds:
    info('build',attrs(b)['version'],attrs(b)['processingState'],attrs(b)['expired'],attrs(b).get('usesNonExemptEncryption'),attrs(api('builds/'+b['id']+'/preReleaseVersion'))['version'])
for v in versions[:2]:
    prefix='appStoreVersions/'+v['id']+'/'
    for loc in api(prefix+'appStoreVersionLocalizations'):
        sets=api('appStoreVersionLocalizations/'+loc['id']+'/appScreenshotSets')
        info('locale',attrs(v)['versionString'],attrs(loc)['locale'],[attrs(s)['screenshotDisplayType'] for s in sets])
    detail=api(prefix+'appStoreReviewDetail')
    if detail:info('review fields present',[k for k,x in attrs(detail).items() if x])
mode=sys.argv[1]
if mode=='inspect':sys.exit()
assert mode in ('prepare','submit','replace')
ver='1.2.1'
folder=Path('ios-app/appstore')
def rel(t,id):
    return {'data':{'type':t,'id':id}}
def change(t,fields,refs=None,id=None):
    data={'type':t,'attributes':fields}
    if refs:data['relationships']=refs
    if id:data['id']=id
    return api(t+('/'+id if id else ''),'PATCH' if id else 'POST',{'data':data})
def one(items):
    assert len(items)==1,len(items)
    return items[0]
build=one([b for b in builds if attrs(b)['processingState']=='VALID' and not attrs(b)['expired'] and attrs(api('builds/'+b['id']+'/preReleaseVersion'))['version']==ver])
def findVer(v):
    return one([x for x in versions if attrs(x)['versionString']==v])
previous=findVer('1.1.0')
if not any(attrs(x)['versionString']==ver for x in versions):
    assert mode in ('prepare','replace')
    v=change('appStoreVersions',dict(versionString=ver,platform='IOS',releaseType='MANUAL'),dict(app=rel('apps',app)))
else:v=findVer(ver)
vid=v['id']
assert vid!=previous['id'] and attrs(v)['releaseType']=='MANUAL'
v=api('appStoreVersions/'+vid)
assert attrs(v)['appStoreState'] in ['PREPARE_FOR_SUBMISSION','READY_FOR_REVIEW','DEVELOPER_REJECTED']
vp='appStoreVersions/'+vid+'/'
if mode in ('prepare','replace'):change('appStoreVersions',{'releaseType':'MANUAL'},dict(build=rel('builds',build['id'])),vid)
assert api(vp+'build')['id']==build['id']
info('attached',ver,build_number,'MANUAL')
loc=one([l for l in api(vp+'appStoreVersionLocalizations') if attrs(l)['locale']=='pl'])
def read(name):return (folder/'metadata'/(name+'.txt')).read_text().strip()
fields={k:read('pl/'+f) for k,f in [('description','description'),('whatsNew','release_notes'),('keywords','keywords'),('promotionalText','promotional_text')]}
if mode in ('prepare','replace'):change('appStoreVersionLocalizations',fields,id=loc['id'])
saved=attrs(api('appStoreVersionLocalizations/'+loc['id']))
assert all(saved[k].strip()==value for k,value in fields.items())
info('metadata confirmed')
ref=attrs(api('appStoreVersions/'+previous['id']+'/appStoreReviewDetail'))
contact={k:ref[k] for k in ['contactFirstName','contactLastName','contactPhone','contactEmail']}
detail=api(vp+'appStoreReviewDetail')
note=read('review_information/notes')
if mode in ('prepare','replace'):
    if detail:change('appStoreReviewDetails',dict(notes=note,**{k:x for k,x in contact.items() if not attrs(detail).get(k)}),id=detail['id'])
    else:change('appStoreReviewDetails',dict(notes=note,**contact),dict(appStoreVersion=rel('appStoreVersions',vid)))
saved=attrs(api(vp+'appStoreReviewDetail'))
assert all(saved.get(k) for k in contact) and saved['notes'].strip()==note
info('review info confirmed')
import hashlib,concurrent.futures
sets=api('appStoreVersionLocalizations/'+loc['id']+'/appScreenshotSets')
def upload(file,sid):
    raw=file.read_bytes()
    item=change('appScreenshots',dict(fileName=file.name,fileSize=len(raw)),dict(appScreenshotSet=rel('appScreenshotSets',sid)))
    for op in attrs(item)['uploadOperations']:
        start=op['offset']
        assert op['url'].startswith('https://') and op['method']=='PUT'
        headers={h['name']:h['value'] for h in op['requestHeaders']}
        try:
            res=requests.put(op['url'],data=raw[start:start+op['length']],headers=headers,timeout=100,allow_redirects=False)
        except requests.RequestException:raise RuntimeError('Asset transfer failed') from None
        assert 200<=res.status_code<300,res.status_code
    change('appScreenshots',dict(uploaded=True,sourceFileChecksum=hashlib.md5(raw).hexdigest()),id=item['id'])
def sync(display,pattern):
    files=sorted((folder/'screenshots/pl').glob(pattern))
    assert len(files)==10
    hashes={f.name:hashlib.md5(f.read_bytes()).hexdigest() for f in files}
    existing=[s for s in sets if attrs(s)['screenshotDisplayType']==display]
    if not existing:
        assert mode in ('prepare','replace')
        existing=[change('appScreenshotSets',dict(screenshotDisplayType=display),dict(appStoreVersionLocalization=rel('appStoreVersionLocalizations',loc['id'])))]
    sid=one(existing)['id']
    url='appScreenshotSets/'+sid+'/appScreenshots'
    def shots():return api(url,limit=50)
    def state(s):return attrs(s)['assetDeliveryState']['state']
    ok={}
    for s in shots():
        a=attrs(s)
        if a['fileName'] not in ok and state(s)=='COMPLETE' and a.get('sourceFileChecksum')==hashes.get(a['fileName']) and a['fileName'] in hashes:
            ok[a['fileName']]=s
        else:
            assert mode in ('prepare','replace')
            api('appScreenshots/'+s['id'],'DELETE')
    if mode in ('prepare','replace'):
        with concurrent.futures.ThreadPoolExecutor(1) as pool:
            list(pool.map(lambda f:upload(f,sid),[f for f in files if f.name not in ok]))
    for _ in range(35):
        batch=shots()
        if len(batch)==10 and all(state(s)=='COMPLETE' for s in batch):break
        info(display,[state(s) for s in batch])
        time.sleep(5)
    assert len(batch)==10 and all(state(s)=='COMPLETE' for s in batch)
    assert {attrs(s)['fileName']:attrs(s)['sourceFileChecksum'] for s in batch}==hashes
    if [attrs(s)['fileName'] for s in batch]!=list(hashes):
        assert mode in ('prepare','replace')
        order=sorted(batch,key=lambda s:attrs(s)['fileName'])
        api('appScreenshotSets/'+sid+'/relationships/appScreenshots','PATCH',{'data':[rel('appScreenshots',s['id'])['data'] for s in order]})
    assert [attrs(s)['fileName'] for s in shots()]==list(hashes)
    info(display,'10 COMPLETE verified')
sync('APP_IPHONE_67','[0-9]*.jpg')
sync('APP_IPAD_PRO_3GEN_129','ipad-*.jpg')
if mode in ('submit','replace'):
    # The version has already passed all metadata, build and screenshot checks above.
    pending=api('reviewSubmissions',**{'filter[app]':app,'filter[platform]':'IOS'})
    active=[r for r in pending if attrs(r)['state'] in ['WAITING_FOR_REVIEW','IN_REVIEW']]
    if active:
        assert len(active)==1
        items=api('reviewSubmissions/'+active[0]['id']+'/items',include='appStoreVersion')
        assert any(x['relationships']['appStoreVersion']['data']['id']==vid for x in items)
        info('SUBMITTED',ver,attrs(active[0])['state'],'MANUAL')
    else:
        ready=[r for r in pending if attrs(r)['state']=='READY_FOR_REVIEW']
        submission=one(ready) if ready else change('reviewSubmissions',{'platform':'IOS'},dict(app=rel('apps',app)))
        rid=submission['id']
        items=api('reviewSubmissions/'+rid+'/items',include='appStoreVersion')
        if not items:
            change('reviewSubmissionItems',{},dict(reviewSubmission=rel('reviewSubmissions',rid),appStoreVersion=rel('appStoreVersions',vid)))
        else:
            assert len(items)==1 and items[0]['relationships']['appStoreVersion']['data']['id']==vid
        change('reviewSubmissions',{'submitted':True},id=rid)
        final=api('reviewSubmissions/'+rid)
        info('SUBMITTED',ver,attrs(final)['state'],'MANUAL')
    assert attrs(api('appStoreVersions/'+vid))['releaseType']=='MANUAL'
