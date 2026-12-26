from test import *
p.set_default_timeout(3500)
go('tap')
for l in range(3):
 for t in range(7):
  p.select_option('#level14',str(l))
  p.select_option('#kind14',str(t))
  assert p.locator('#split14').count()
p.select_option('#kind14','4')
p.locator('.lab14 nav button').nth(1).click()
p.fill('#size14','1')
p.click('.lab14 form button.btn:not(.sm)')
ev("""()=>{const s=document.querySelector('.pass14').innerText.trim()
 const ans=[['prevents','from'],['objected','to'],['succeeded','in'],['congratulated','on'],['accused','of'],['attributes','to'],['hinges','on'],['refrained','from']].find(([x])=>s.includes(x))
 const choices=()=>[...document.querySelectorAll('#choices14 button')]
 choices().find(x=>x.textContent.endsWith('　'+ans[1])).click()
 document.querySelector('.pass14 button').click()
 choices().find(x=>x.textContent.includes(({prevents:'prevent ',objected:'object ',succeeded:'succeed ',congratulated:'congratulate ',accused:'accuse ',attributes:'attribute ',hinges:'hinge ',refrained:'refrain '})[ans[0]])).click()
}""")
p.wait_for_selector("#next15")
p.wait_for_timeout(1100)
p.click("#next15")
p.wait_for_selector("#again14")
assert ev('TM_STORE.S.skills12.exam14[0].points')==2
p.click('#again14')
ev('Date.now=()=>new Date().getTime()+400000')
p.wait_for_selector('#again14')
assert ev('TM_STORE.S.skills12.exam14[0].points')==0
assert ev('TM_STORE.S.skills12.exam14[0].sec')==300
