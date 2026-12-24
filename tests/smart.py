from test import *
p.set_default_timeout(5000)
errors=[]
p.on('pageerror',lambda e:errors.append(str(e)))
p.on('dialog',lambda d:d.accept())
def btn(k):p.locator('[data-do="'+k+'"]').first.click()
def setup(mode,count,mins=0):
 btn('test');p.select_option('select[name=pool]',str(mode))
 assert int(p.input_value('[name=qty]'))==count
 p.fill('[name=mins]',str(mins));p.fill('[name=fee]','0.25')
 p.click('button:text("Start test")')
 p.wait_for_selector('#watch')
go('bank-bn0')
btn('mark')
assert ev('Smart.stats("bn0")[0]')==1
btn('mark')
assert ev('Smart.stats("bn0")[0]')==0
btn('mark');btn('star')
p.locator('#reading textarea').first.fill('my note')
btn('bookmarked')
assert p.locator('[data-q]').count()==1
btn('all')
p.locator('[data-q] input').nth(1).check()
setup(3,1)
assert ev('Smart.state().live.questions[0].id')=='bn0q1'
btn('flag')
p.click('[data-opt="0"]');btn('submit')
p.wait_for_selector('[data-do=retry]')
assert ev('Smart.state().results[0].score')==-.25
go('bank-bn0');setup(2,5)
assert ev('Smart.state().live.questions.every(q=>!Smart.state().read[q.id])')
btn('next');btn('prev');p.click('[data-opt="1"]');btn('clear')
btn('submit');p.wait_for_selector('[data-do=retry]')
assert ev('Smart.state().results[0].skipped')==5
go('bank-bn0');setup(1,1,1)
ev('Smart.state().live.start-=62000')
p.wait_for_selector('[data-do=retry]')
assert ev('Smart.state().results[0].auto')
go('notebook');btn('fix');btn('star');btn('ask')
p.wait_for_selector('#ask')
p.click('#ask button')
assert 'Draft' in p.inner_text('#messages')
go('cards')
p.select_option('#stack','Formula')
btn('need')
p.select_option('#due','Upcoming')
btn('again')
p.select_option('#due','Due Today')
btn('know')
p.select_option('#due','Completed')
assert 'Formula' in p.inner_text('#flip')
go('studio-students')
btn('add');p.fill('.modal [name=name]','Alias');p.click('.modal button:text("Save")')
assert 'Alias' in p.inner_text('#workspace')
go('studio-plans');btn('add')
p.fill('.modal [name=name]','Scheduled')
p.fill('.modal [name=at]','2035-01-01T11:30')
p.click('.modal button:text("Save")')
go('study');assert 'Scheduled' in p.inner_text('#main')
go('bank-bn0')
p.reload();p.wait_for_selector('[data-q]')
assert p.locator('#reading textarea').first.input_value()=='my note'
assert ev('Smart.stats("bn0")[0]')==1
assert not errors,errors
print('Smart checks passed')
