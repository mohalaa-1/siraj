from pathlib import Path
from playwright.sync_api import sync_playwright
from playwright.sync_api import expect
import json
root=Path(__file__).resolve().parents[1]
checks=[]
def check(name): checks.append(name);print('PASS',name,flush=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':1000});page.set_default_timeout(2500);errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 page.evaluate("Object.defineProperty(window,'localStorage',{value:{data:{},getItem(k){return this.data[k]??null},setItem(k,v){this.data[k]=String(v)}}})")
 page.set_content((root/'Siraj-Demo.html').read_text());expect(page.locator('.hero')).to_be_visible();expect(page.locator('html')).to_have_attribute('dir','rtl');check('Arabic homepage')
 page.get_by_role('button',name='EN',exact=True).click();expect(page.locator('html')).to_have_attribute('dir','ltr');expect(page.locator('.hero h1')).to_contain_text('A brighter path');check('English language and LTR')
 def route(path,selector):
  page.evaluate('(path)=>location.hash="#"+path',path);expect(page.locator(selector).first).to_be_visible()
 route('/courses','.marketplace');expect(page.locator('.course-card')).to_have_count(8);page.get_by_role('button',name='Languages',exact=True).click();expect(page.locator('.course-card')).to_have_count(2);page.get_by_role('button',name='All',exact=True).click();page.get_by_role('textbox',name='Search courses').fill('Python');expect(page.locator('.course-card')).to_have_count(1);check('Course catalog, category filter, search')
 route('/teachers','.teacher-grid');expect(page.locator('.teacher-card')).to_have_count(4);route('/teacher/t1','.teacher-profile');check('Teacher list and profile')
 route('/course/web','.purchase-card');expect(page.locator('.purchase-card')).to_contain_text('Log in to enroll');route('/dashboard/admin','.empty');check('Course details and unauthenticated route guard')
 route('/login','.auth-card');page.get_by_role('button',name='Student',exact=True).click();expect(page.locator('.dashboard-welcome')).to_contain_text('Student workspace');route('/course/web','.purchase-card');page.get_by_role('button',name='Enroll now').click();expect(page.locator('.learning-content')).to_be_visible();page.get_by_role('button',name='Mark complete').click();expect(page.locator('.progress')).to_have_attribute('aria-valuenow','33');route('/dashboard/student','.dashboard-welcome');expect(page.locator('.enrolled-info')).to_contain_text('33%');check('Student login, enrollment, lesson completion, dashboard progress')
 page.screenshot(path='/mnt/data/Siraj_student.png')
 page.get_by_role('button',name='Logout',exact=True).click();route('/login','.auth-card');page.get_by_role('button',name='Teacher',exact=True).click();expect(page.locator('.dashboard-welcome')).to_contain_text('Teacher workspace');page.get_by_role('button',name='Create course',exact=True).first.click();page.get_by_label('Course title (Arabic)',exact=True).fill('دورة اختبار');page.get_by_label('Title (English)',exact=True).fill('Demo Test Course');page.get_by_label('Description (Arabic)',exact=True).fill('محتوى تجريبي');page.get_by_label('Lesson title',exact=True).fill('درس');page.get_by_label('Lesson body',exact=True).fill('تجربة');page.get_by_role('button',name='Save course').click();expect(page.locator('.success')).to_contain_text('saved');route('/courses','.marketplace');expect(page.locator('.course-card')).to_have_count(9);check('Teacher login and course creation reflected in catalog')
 route('/dashboard/teacher','.dashboard-welcome');page.get_by_role('button',name='Edit Demo Test Course').click();page.get_by_label('Title (English)',exact=True).fill('Updated Test Course');page.get_by_role('button',name='Save course').click();expect(page.locator('table')).to_contain_text('Updated Test Course');check('Teacher course edit')
 page.screenshot(path='/mnt/data/Siraj_teacher.png');page.get_by_role('button',name='Logout',exact=True).click();route('/login','.auth-card');page.get_by_role('button',name='Admin',exact=True).click();expect(page.locator('.dashboard-welcome')).to_contain_text('Admin workspace');expect(page.locator('.panel').first).to_contain_text('Web Development Essentials');page.get_by_role('button',name='Delete Updated Test Course').click();expect(page.locator('table')).not_to_contain_text('Updated Test Course');check('Admin login, enrollment visibility and course deletion');page.screenshot(path='/mnt/data/Siraj_admin.png')
 page.get_by_role('button',name='Logout',exact=True).click();route('/register','.auth-card');page.get_by_label('Full name').fill('Demo Student');page.get_by_label('Email',exact=True).fill('new@example.com');page.get_by_role('button',name='Create account',exact=True).click();expect(page.locator('.dashboard-welcome')).to_contain_text('Demo Student');check('Registration')
 saved=page.evaluate("JSON.parse(localStorage.getItem('siraj.mvp.v1'))");assert saved['session'] and saved['completed']['student-demo:web']==['web-1'] and len(saved['courses'])==8;check('Storage service writes correct persisted state (injected test storage)')
 for w in (390,768,1024,1440):
  page.set_viewport_size({'width':w,'height':844});route('/','.hero');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),w
  if w==390: page.screenshot(path='/mnt/data/Siraj_mobile.png')
 check('Responsive homepage: 390, 768, 1024, 1440 px, no horizontal overflow')
 assert not errors,errors;check('No uncaught browser errors in tested workflows');b.close()
(root/'TEST_RESULTS.json').write_text(json.dumps({'passed':checks,'limitations':'Browser navigation policy blocked localhost/file URL. Standalone HTML executed via Chromium set_content, with in-memory localStorage stand-in. Standard Vite dependency installation/build untested.'},indent=2))
