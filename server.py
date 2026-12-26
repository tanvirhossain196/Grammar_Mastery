import os,sqlite3,json,secrets,re,time
from flask import Flask,request,jsonify,abort,send_from_directory
from werkzeug.security import generate_password_hash, check_password_hash
from contextlib import closing
app=Flask(__name__,static_folder=None)
app.config['MAX_CONTENT_LENGTH']=32000000
db=os.getenv('NINJA_DB','ninja.sqlite')
with closing(sqlite3.connect(db)) as c:
    c.executescript("""
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT UNIQUE,password TEXT,rev INTEGER DEFAULT 0,state TEXT);
    CREATE TABLE IF NOT EXISTS writes(uid INTEGER PRIMARY KEY,last_id TEXT);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid INTEGER,expires INTEGER);
    """)
from pathlib import Path
import hashlib
root=Path(app.root_path)
release=hashlib.sha256(b''.join(p.read_bytes() for p in [root/'index.html',*sorted(root.glob('js/*.js')),root/'css/style.css'])).hexdigest()[:20]
@app.after_request
def fresh(response):
    if request.path.endswith(('.js','.css','.html','.webmanifest')) or request.path=='/':
        response.headers['Cache-Control']='no-cache, must-revalidate'
    return response
@app.get('/index.html')
@app.get('/')
def index():return (root/'index.html').read_text().replace('content="studio16"',f'content="{release}"')
@app.get('/<path:path>')
def static_file(path):
    if not re.fullmatch(r'(app[.]webmanifest|icon(?:192|512)[.]png|source/\d+-\d+\.webp|bangla\.pdf|words40[.]pdf|covers\.png|book/[aq]?\d+\.webp|manual/\w+\.webp|js/[\w-]+\.js|logo\.svg|css/style\.css|normal\.pdf|grammar\.pdf|index\.html)',path):abort(404)
    return send_from_directory(app.root_path,path)

def validate(old,new):
    completed={e.get('attempt'):e for e in new.get('exams',[]) if e.get('attempt')}
    if new.get('profile'):
        for rec in old.get('exams',[]):
            if rec.get('attempt') and completed.get(rec['attempt'])!=rec:abort(409)
    for item in new.get('pending',{}).values():
        if item.get('kind')=='Exam':
            s=item['state']
            if item['attempt'] in completed or not 0<=s['idx']<len(item['questions']):abort(409)
            if any(str(i) not in s['resp'] for i in range(s['idx'])):abort(409)
    for key,item in old.get('pending',{}).items():
        if item.get('kind')!='Exam':continue
        current=new.get('pending',{}).get(key)
        if not current:
            current=next((e for e in new.get('exams',[]) if e.get('attempt')==item['attempt']),None)
            if not current or current['state']['idx']!=len(item['questions']):abort(409)
        if current['attempt']!=item['attempt'] or current['questions']!=item['questions']:abort(409)
        s=item['state']
        if current['state']['idx']<s['idx']:abort(409)
        locked=s['idx']+int(bool(s.get('submitted') and item['questions'][s['idx']].get('type')=='bangla'))
        if locked>s['idx'] and current['state']['idx']==s['idx'] and not current['state'].get('submitted'):abort(409)
        for i in range(locked):
            if current['state']['resp'][str(i)]!=s['resp'][str(i)]:abort(409)

@app.post('/api')
def api():
    if request.headers.get('X-Ninja')!='1':abort(403)
    body=request.get_json()
    op=body['op']
    token=request.cookies.get('ng','')
    with closing(sqlite3.connect(db,timeout=10)) as c,c:
        c.row_factory=sqlite3.Row
        c.execute('BEGIN IMMEDIATE')
        user=c.execute('select * from users join sessions on users.id=sessions.uid where token=? and expires>?',(token,time.time())).fetchone()
        if op=='save':
            if not user or user['id']!=body['id'] or user['rev']!=body['rev']:abort(409)
            validate(json.loads(user['state'] or '{}'),body['state'])
            c.execute('update users set rev=rev+1,state=? where id=?',(json.dumps(body['state'],ensure_ascii=False),user['id']))
            c.execute('insert or replace into writes values(?,?)',(user['id'],body.get('writeId','')))
            return jsonify(rev=user['rev']+1)
        if op in ('register','login'):
            name=body['name'].lower().strip()
            pw=body['password']
            if not re.fullmatch('[a-z0-9._-]{3,40}',name) or not 8<=len(pw)<=128:abort(400)
            if op=='register':
                if not user or user['name']:abort(403)
                try:c.execute('update users set name=?, password=? where id=?',(name,generate_password_hash(pw),user['id']))
                except sqlite3.IntegrityError:abort(409)
                user=c.execute('select * from users where id=?',(user['id'],)).fetchone()
            else:
                user=c.execute('select * from users where name=?',(name,)).fetchone()
                if not user or not check_password_hash(user['password'],pw):abort(401)
        if op=='logout':user=None
        if not user:
            uid=c.execute('insert into users default values').lastrowid
            user=c.execute('select * from users where id=?',(uid,)).fetchone()
        last=c.execute('select last_id from writes where uid=?',(user['id'],)).fetchone()
        r=jsonify(writeId=last[0] if last else None,id=user['id'],name=user['name'],rev=user['rev'],state=json.loads(user['state'] or 'null'))
        r.headers['Cache-Control']='no-store'
        if op!='load' or not token or 'token' not in user.keys():
            c.execute('delete from sessions where token=? or expires<?',(token,time.time()))
            token=secrets.token_urlsafe(32)
            c.execute('insert into sessions values(?,?,?)',(token,user['id'],time.time()+2592000))
            r.set_cookie('ng',token,max_age=2592000,httponly=True,samesite='Lax',secure=request.is_secure or os.getenv('HTTPS_ONLY')=='1')
        return r
if __name__=='__main__':
    from waitress import serve
    serve(app,host=os.getenv('HOST','127.0.0.1'),port=int(os.getenv('PORT','8080')))
