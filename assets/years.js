'use strict';
// รายการปีงบประมาณ: เพิ่มปีใหม่ไว้บนสุด ปีบนสุดคือปีปัจจุบัน (index.html)
const PA_YEARS = [
  { year: 2570, file: 'index.html' },
  { year: 2569, file: '2569.html' },
  { year: 2568, file: '2568.html' },
  { year: 2567, file: '2567.html' },
  { year: 2566, file: '2566.html' }
];
(() => {
  const box = document.querySelector('.year-switch');
  if (!box) return;
  const here = Number(document.body.dataset.year);
  const label = document.createElement('span');
  label.textContent = 'ปีงบประมาณ';
  box.append(label);
  PA_YEARS.forEach((item, index) => {
    const link = document.createElement('a');
    link.href = item.file;
    link.textContent = index === 0 ? item.year + ' (ปัจจุบัน)' : item.year;
    if (item.year === here) link.setAttribute('aria-current', 'page');
    box.append(link);
  });
})();
