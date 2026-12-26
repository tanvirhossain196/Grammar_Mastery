const Sync=(()=>{
 const client=crypto.getRandomValues(new Uint32Array(4)).join('-')
 let writeId=''
 let account,dirty=false,busy,conflict=false,latest='',key
 const status=msg=>document.querySelectorAll('.sync-status').forEach(x=>x.textContent=msg)
 async function api(op,data={}){
   const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json','X-Ninja':'1'},body:JSON.stringify({op,...data})})
   if(!r.ok)throw Error(r.status)
   return r.json()
 }
 function cache(){
   try{localStorage.setItem(key,JSON.stringify({rev:account.rev,writeId,state:latest}))}catch{status('Storage full · keep this page open until synced')}
 }
 function save(json){
   if(!account||json===latest)return
   latest=json;dirty=true;cache();pump()
 }
 async function pump(){
   if(busy||!dirty||conflict)return busy
   status('Saving…')
   busy=(async()=>{
    while(dirty){
     const sent=latest;writeId=client+"-"+account.rev;cache()
     try{
      const {rev}=await api('save',{id:account.id,rev:account.rev,writeId,state:JSON.parse(sent)})
      account.rev=rev;dirty=sent!==latest
      if(!dirty){if(JSON.parse(localStorage.getItem(key)||'null')?.writeId===writeId)localStorage.removeItem(key);status('Saved · '+(account.name||'Guest'))}
      else cache()
     }catch(e){
      conflict=e.message==='409'
      status(conflict?'Another session changed progress · reload to use server copy':'Offline · retrying')
      if(conflict){
        const m=TM_UI.modal('<h2>Progress changed in another session</h2><p>Saving paused to protect submitted answers. Reload to open the server copy. Unsynced changes here will be discarded.</p><button class="btn">Reload</button>',{sticky:true})
        m.el.querySelector('button').onclick=()=>location.reload()
      }
      else setTimeout(pump,4000)
      break
     }
    }
   })()
   await busy;busy=null
 }
 async function load(){
   TM_STORE.load()
   try{account=await api('load')}catch{return}
   key='ng-pending-'+account.id
   const p=JSON.parse(localStorage.getItem(key)||'null')
   if(account.state)TM_STORE.S=account.state
   if(p&&(p.rev===account.rev||(p.writeId&&p.writeId===account.writeId))){TM_STORE.S=JSON.parse(p.state);save(p.state)}
   else if(account.state)latest=JSON.stringify(account.state)
   localStorage.removeItem('tm12_state_v1')
 }
 function controls(el){
   el.innerHTML=account?'<span class="sync-status muted"></span><button class="btn ghost sm">'+(account.name?'Log out':'Sign in / Create account')+'</button>':'Local only · run the Ninja Grammar server for account sync'
   if(!account)return
   status((dirty?'Saving…':'Saved · ')+(account.name||'Guest'))
   el.querySelector('button').onclick=()=>{
    const mo=TM_UI.modal(account.name?'<h2>Log out?</h2><button class="btn" data-account="logout">Log out</button>':'<h2>Sync your progress</h2><p>Create an account to keep this guest history. Signing in opens the other account instead.</p><label>Username (3–40 letters, numbers, . _ -)<input id="user" autocomplete="username"></label><label>Password (8–128 characters)<input id="pw" type="password" autocomplete="current-password"></label><div class="row"><button class="btn" data-account="login">Sign in</button><button class="btn ghost" data-account="register">Create account</button></div>')
    mo.el.querySelectorAll('[data-account]').forEach(b=>b.onclick=async()=>{
      b.disabled=true;TM_STORE.flush();await pump()
      try{
       if(dirty)throw Error('sync')
       await api(b.dataset.account,{name:mo.el.querySelector('#user')?.value,password:mo.el.querySelector('#pw')?.value})
       location.replace(location.pathname+'?account='+Date.now()+'#home')
      }catch(e){b.disabled=false;TM_UI.toast(e.message==='409'?'Username unavailable':dirty?'Wait for sync before switching accounts':'Check username and password')}
    })
   }
 }
 return {save,load,controls,get pending(){return !!(dirty||busy||conflict)},get identity(){return account?.id},get online(){return !!account}}
})()
addEventListener('pagehide',()=>TM_STORE.flush())
