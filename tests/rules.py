"""Actual Firebase Emulator Suite REST integration test. Run only with demo project."""
import json, urllib.request, urllib.error, urllib.parse, time, random
BASE='http://127.0.0.1:9000'
AUTH='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key'
def req(url, method='GET', body=None):
    data=json.dumps(body).encode() if body is not None else None
    r=urllib.request.Request(url,data=data,method=method,headers={'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r,timeout=10) as resp: return resp.status,json.loads(resp.read())
    except urllib.error.HTTPError as e: return e.code,e.read().decode()
def new_user():
    s,v=req(AUTH,'POST',{'returnSecureToken':True})
    assert s==200,(s,v)
    return v['localId'],v['idToken']
def db(path,token,method='GET',body=None,allow=True):
    query=urllib.parse.urlencode({'ns':'demo-desafio-biblico-default-rtdb','auth':token})
    s,v=req(f'{BASE}/{path}.json?{query}',method,body)
    assert (s==200)==allow,(path,method,s,v)
    return v
host,ht=new_user(); p1,t1=new_user(); p2,t2=new_user()
pin=str(random.randrange(100000,999999)); root='rooms/'+pin; ts={'.sv':'timestamp'}
db(root,ht,'PUT',{'meta':{'host':host,'createdAt':ts,'version':1},'state':{'phase':'lobby','index':-1,'duration':30}})
assert db(root+'/meta',t1)['host']==host
db('rooms',t1,allow=False)
for uid,t,name in [(p1,t1,'Ana'),(p2,t2,'Luis')]:
    db(root+'/players/'+uid,t,'PUT',{'name':name,'joinedAt':ts})
db(root+'/players/'+p2,t1,'PUT',{'name':'Hack','joinedAt':ts},allow=False)
db(root+'/state/phase',t1,'PUT','finished',allow=False)
start=int(time.time()*1000)
db(root+'/state',ht,'PUT',{'phase':'question','index':0,'duration':30,'startedAt':start,'deadline':start+30000})
db(root+'/answers/0/'+p1,t1,'PUT',{'choice':1,'at':ts})
db(root+'/answers/0/'+p2,t2,'PUT',{'choice':2,'at':ts})
db(root+'/answers/0/'+p1,t1,'PUT',{'choice':0,'at':ts},allow=False)
db(root+'/answers/0/'+p2,t1,allow=False)
db(root+'/answers',t1,allow=False)
assert len(db(root+'/answers/0',ht))==2
db(root+'/state/phase',ht,'PUT','locked')
db(root+'/state',ht,'PUT',{'phase':'reveal','index':0,'duration':30,'startedAt':start,'deadline':start+30000,'scores':{p1:900,p2:0},'counts':[0,1,1]})
assert db(root+'/state',t1)['scores'][p1]==900
db(root+'/state',ht,'PUT',{'phase':'question','index':1,'duration':15,'startedAt':start-20000,'deadline':start-1,'scores':{p1:900,p2:0}})
db(root+'/answers/1/'+p1,t1,'PUT',{'choice':1,'at':ts},allow=False)
db(root+'/state/phase',ht,'PUT','finished')
db(root,ht,'DELETE')
assert db(root+'/meta',t1) is None
print('Firebase real (emuladores): autenticación, sala, dos jugadores, dos votos, resultados, rechazo de escrituras no autorizadas, voto vencido y cierre: OK')
