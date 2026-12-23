from test import *
go('exam-identify');p.click('#ex-go')
for i in range(4):
 p.wait_for_selector('.qhead')
 print(p.inner_text('.qhead')[:18])
 assert str(i+1)+' /' in p.inner_text('.qhead')
 ev("()=>{document.querySelector('.opt').click();document.querySelector('.qbox .row:last-child button').click();location.reload()}")
 p.wait_for_load_state()
p.wait_for_selector('.qhead')
p.wait_for_timeout(410)
print('reload',p.inner_text('.qhead'))
print(ev("""async()=>{
 const api=async body=>await fetch('/api',{method:'POST',headers:{'X-Ninja':'1','Content-Type':'application/json'},body:JSON.stringify(body)})
 const d=await(await api({op:'load'})).json()
 const a=Object.values(d.state.pending)[0]
 a.state.resp[0].v=1
 const lock=await api({...d,op:'save'})
 const stale=await api({...d,op:'save',rev:d.rev-1})
 return [a.state.idx,lock.status,stale.status]
}"""))
