from test import *
ev("TM_STORE.S.studyMs={'2023-05-01':[1000,2000,3000],[TM_STORE.dk()]:[600000,300000,240000,120000,360000]}")
go('progress')
print(p.inner_text('.time-summary'))
assert '00:21:00' in p.inner_text('.time-summary')
with p.expect_download(timeout=4000) as a:
 p.locator('.time-report button').last.click()
 p.click("#fb-dl")
a.value.save_as('NG-Time.png')
p.click("#fb-x")
with p.expect_download(timeout=4000) as a:
 p.locator('.time-report button').first.click()
print(a.value.path().read_text())
go('insights')
assert 'NaN' not in p.inner_text('#main')
