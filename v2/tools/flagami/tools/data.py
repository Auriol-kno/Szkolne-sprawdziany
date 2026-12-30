"""Run from flagami-web with unpacked Natural Earth 5.1.1 in the directory in argv[1]."""
import sys,json,shapefile,glob,math
from pathlib import Path
from shapely.geometry import shape
folder=Path(sys.argv[1])
db=list(shapefile.Reader(str(folder/'ne_50m_admin_0_countries.shp')).iterShapeRecords())
def paths(geo):
 if geo.geom_type=='Polygon':
  if geo.area<0.003:return ''
  return ''.join('M'+' '.join('%g,%g'%(round(x,2),round(-y,2)) for x,y in ring.coords)+'Z' for ring in [geo.exterior,*geo.interiors])
 return ''.join(paths(g) for g in getattr(geo,'geoms',[]))
atlas={};regions={}
keys=Path('codes').read_text().split()
a3='POL JPN SWE ITA CZE FRA DEU ESP GBR PRT NOR DNK FIN ISL IRL AUT CHE HUN SVK HRV GRC BGR ROU LTU EST CHN IND KOR THA VNM EGY MAR KEN TZA TUN CAN USA MEX CUB CRI BRA ARG PER CHL COL AUS NZL NPL KHM MNG'.split()
targets=dict(zip(a3,keys,strict=True))
for i,s in enumerate(db):
 code=s.record.ADM0_A3
 k=targets.get(code,'x'+str(i))
 g=shape(s.shape.__geo_interface__)
 path=paths(g.simplify(.035))
 if path:atlas[k]=path
 if code in targets:
  r=s.record
  main=max(getattr(g,'geoms',[g]),key=lambda a:a.area)
  x1,y1,x2,y2=main.bounds
  cx=(x1+x2)/2;cy=(y1+y2)/2
  h=max(7,(y2-y1)*1.5,(x2-x1)*math.cos(math.radians(cy))*.8)
  regions[k]=[round(cx,2),round(cy,2),round(h,2)]
regions.update(jp=[137,36,26],nz=[172,-41,20],it=[12,42,16],dk=[10,56,8],gr=[23,38,12],no=[15,64,23],gb=[-3,54,15],ca=[-100,59,57],cl=[-72,-36,53],au=[134,-27,46],us=[-99,39,45],se=[16,62,20],pt=[-8,39,11],fr=[2,46,16],hr=[16,45,9],ma=[-7,31,16])
regions['is']=[-19,65,8]
alts=dict(r.split(' ',1) for r in Path('flag-descriptions.txt').read_text().splitlines())
data=[]
for i,(k,r) in enumerate(zip(keys,Path('countries.txt').read_text().splitlines(),strict=True)):
 name,cap,site,fact,question,a,b,c=r.split('|')
 zone='Europa' if i<25 else 'Azja' if i<30 or i>=47 else 'Afryka' if i<35 else 'Ameryka Północna' if i<40 else 'Ameryka Południowa' if i<45 else 'Australia i Oceania'
 if k=='jp':zone='Azja'
 data.append(dict(id=k,flagAlt=alts[k],iso3=a3[i],level=1+i//5,name=name,capital=cap,region=zone,view=regions[k],fact=fact,source='https://whc.unesco.org/en/list/'+site+'/',flagSource='https://flagcdn.com/'+k+'.svg',review='draft'))
assert len(set(i['id'] for i in data))==len(data)==50
qs=[]
for i,(d,r) in enumerate(zip(data,Path('countries.txt').read_text().splitlines())):
 k=d['id'];q,a,b,c=r.split('|')[-4:]
 for kind,label,answer,wrong in [('flag','Do którego kraju należy ta flaga?',d['name'],[data[i//5*5+(i+1)%5]['name'],data[i//5*5+(i+4)%5]['name']]),('capital','Które miasto jest stolicą tego kraju?',d['capital'],[data[i//5*5+(i+2)%5]['capital'],data[i//5*5+(i+8)%5]['capital']]),('fact',q,a,[b,c]),('reverse','Który kraj ma tę stolicę?',d['name'],[data[i//5*5+(i+2)%5]['name'],data[i//5*5+(i+3)%5]['name']])]:
  qs.append(dict(id=k+'-'+kind,country=k,kind=kind,prompt=label,answer=answer,wrong=wrong))
Path('src/atlas.json').write_text(json.dumps(atlas,separators=(',',':')))
Path('src/countries.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
Path('src/questions.json').write_text(json.dumps(qs,ensure_ascii=False,indent=2))
