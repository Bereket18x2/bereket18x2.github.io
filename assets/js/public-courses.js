// Public curriculum and prices share the same sources as registration.
import { subjectsFor } from '@lessons';
import { PRICING } from '@config';
const copy = (am, en) => `data-am="${am}" data-en="${en}"`;
const action = `<a class="btn btn--gold" href="register.html" ${copy('የወላጅ መለያ ይክፈቱ','Create a parent account')}>የወላጅ መለያ ይክፈቱ</a>`;
const title = `<h2 ${copy('የመጽሐፍ ቅዱስ ትምህርት','Bible study')}>የመጽሐፍ ቅዱስ ትምህርት</h2>`;
const courses = document.getElementById('publicCourses');
if (courses) courses.innerHTML = `<section class="panel public-course">
  ${title}
  <p ${copy('ዕድሜ ከ፯ እስከ ፲፫','Ages 7–13')}>ዕድሜ ከ፯ እስከ ፲፫</p>
  <ul class="public-subjects">${subjectsFor('bible').map(s => `<li><span>${s.num}</span> <span ${copy(s.am,s.en)}>${s.am}</span></li>`).join('')}</ul>
  ${action}
</section>`;
const plans = document.getElementById('publicPlans');
const p = PRICING.bible;
if (plans) plans.innerHTML = `<section class="panel plan-card">
  <img class="plan-art" src="assets/manuscript.webp" alt="" width="96" height="128">
  ${title}
  <p class="plan-price">$${p.monthlyUSD} <small ${copy('/ ወር','/ month')}>/ ወር</small></p>
  <p ${copy(`ለ${p.termMonths} ወራት $${p.termPrepaidUSD} በቅድሚያ — $${p.termSavingUSD} ይቆጥቡ።`,`Prepay $${p.termPrepaidUSD} for ${p.termMonths} months and save $${p.termSavingUSD}.`)}>ለ${p.termMonths} ወራት $${p.termPrepaidUSD} በቅድሚያ — $${p.termSavingUSD} ይቆጥቡ።</p>
  <p ${copy('በቤተ ክርስቲያኑ በኩል በማስተር ካርድ መክፈል ይችላሉ።','The church accepts Mastercard directly.')}>በቤተ ክርስቲያኑ በኩል በማስተር ካርድ መክፈል ይችላሉ።</p>
  ${action}
</section>`;
// The language toggle re-queries data attributes, including these rendered rows.

if (document.documentElement.lang === 'en') {
 document.querySelectorAll('#publicPlans [data-en], #publicCourses [data-en]').forEach(el => { el.textContent = el.dataset.en; });
}
