import { research } from './research.js';
import { render } from './scenes.js';

const projects = [
  {
    title: 'Слежение за заготовками',
    summary: 'Разработал систему, которая находит стальные заготовки на видео и сохраняет идентификатор каждой из них при перемещении по линии.',
    details: [
      'Задача системы — сохранить идентификатор каждой заготовки на всём пути по линии. Для распознавания я обучил модель с помощью Ultralytics, а для сопровождения связал обнаружения на последовательных кадрах.',
      'Спроектировал структуру базы данных, написал функции и процедуры. Сделал веб-интерфейс, в котором оператор может запустить систему, следить за движением заготовок и разбирать нештатные ситуации.'
    ],
    tags: ['Ultralytics', 'Трекинг', 'SQL']
  },
  {
    title: 'Геометрия стальных листов',
    summary: 'Реализовал измерение длины и ширины стального листа прямо на рольганге, пока лист движется в поле зрения камеры.',
    details: [
      'Камера смотрит на рольганг под углом. Поэтому один и тот же отрезок на разных участках кадра занимает разное число пикселей. Для пересчёта координат в миллиметры я откалибровал изображение по опорным точкам.',
      'По маске листа определил продольную ось и построил поперечные сечения. Это позволяет измерять ширину в нескольких местах, даже если лист идёт под углом к рольгангу.'
    ],
    tags: ['OpenCV', 'Сегментация', 'Калибровка']
  },
  {
    title: 'Учёт транспорта',
    summary: 'Связал данные с пяти камер, чтобы отслеживать грузовики от ворот до участка погрузки. Система распознаёт номера и ведёт журнал перемещений.',
    details: [
      'На въезде модель находит номерной знак, а OCR считывает символы. При переходе между четырьмя участками цеха система сохраняет идентификатор машины. Маршрут можно посмотреть на схеме цеха или выгрузить из журнала в Excel.',
      'Для весовой я реализовал проверку положения грузовика по перекрытию зоны весов. Система определяет момент заезда и фиксирует событие в журнале.'
    ],
    tags: ['OCR', 'Трекинг', 'Видеоаналитика']
  },
  {
    title: 'Диагностика аглотележек',
    summary: 'Разработал контроль вращения колёс по видео с двух камер. Если колесо заклинило, система отправляет оператору кадр и короткий ролик.',
    details: [
      'Камеры снимают тележку с двух сторон. Модель выделяет борта и колёса, а алгоритм оптического потока оценивает вращение каждого колеса. Номер на борту считывается с помощью OCR.',
      'Я связал историю проходов с номером тележки и положением колеса. Оповещение формируется после двух последовательных подтверждений заклинивания одного и того же колеса.'
    ],
    tags: ['Ultralytics', 'Оптический поток', 'OCR']
  },
  {
    title: 'Подсчёт продукции при погрузке',
    summary: 'Разработал систему, которая по видео с камеры определяет, сколько единиц продукции кран опустил в кузов каждого грузовика.',
    details: [
      'Мостовой кран переносит сразу несколько единиц продукции. Чтобы посчитать их за один подъём, я выделил на видео грузовик, кран и груз над кузовом.',
      'Алгоритм находит видимые кромки отдельных изделий и по ним определяет количество продукции в грузе. Результат связывается с машиной, которую загружают.'
    ],
    tags: ['Детекция кромок', 'Видеоаналитика', 'Учёт продукции']
  }
];

const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const cards = $('#cards');
const scene = (p,i) => `<canvas width="1200" height="600" class="scene" data-id="${i}" role="img" aria-label="Схема работы проекта «${p.title}»"></canvas>`;
const labels = p => '<div class="labels">' + p.tags.map(t => '<span>'+t+'</span>').join('') + '</div>';

projects.forEach((p,i) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = scene(p,i) + `<div class="copy">
    <h3><button aria-haspopup="dialog">${p.title}<svg aria-hidden="true"><use href="#external"/></svg></button></h3>
    <p>${p.summary}</p>${labels(p)}</div>`;
  card.querySelector('button').onclick = () => {
    $('#detail').innerHTML = scene(p,i) + `<div class="copy">
      <h2 id="detail-title">${p.title}</h2>${p.details.map(s=>'<p>'+s+'</p>').join('')}${labels(p)}</div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
    paint();
  };
  cards.append(card);
});
for (const paper of research) {
  const article = document.createElement('article');
  article.className = 'card paper';
  const action = paper.url
    ? `<a href="${paper.url}" target="_blank" rel="noopener" class="text-link" title="${paper.publication || paper.title}" aria-label="${paper.link} — ${paper.publication || paper.title}">${paper.link}<svg aria-hidden="true"><use href="#external"/></svg></a>`
    : '<span class="pending" aria-disabled="true">DOI пока нет</span>';
  article.innerHTML = scene(paper,paper.animation) + `<div class="copy">
    <div class="paper-status">${paper.status}</div>
    <h3>${paper.title}</h3><p>${paper.summary}</p>${action}</div>`;
  $('#papers').append(article);
}
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => { $('#detail').replaceChildren(); paint(); };

const menu = $('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('nav').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!$('nav').classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('.menu')) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const current = atEnd ? (location.hash === '#skills' ? links.at(-2) : links.at(-1))
    : links.filter(a => $(a.hash).getBoundingClientRect().top <= 130).at(-1);
  links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
addEventListener('hashchange',highlight);
highlight();

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const reveal = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) if (isIntersecting) {
    target.classList.add('revealed');
    reveal.unobserve(target);
  }
});
if (!reduced.matches) document.querySelectorAll('.card,#skills,footer').forEach(el => {
  if (el.getBoundingClientRect().top > innerHeight) {
    reveal.observe(el);
  }
});

const controls = document.querySelectorAll('.section-title button');
let paused = reduced.matches;
const visible = new Set();
const viewport = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) {
    if (isIntersecting) visible.add(target);
    else visible.delete(target);
  }
  paint();
});
document.querySelectorAll('.scene').forEach(el => {
  render(el,0);
  viewport.observe(el);
});
let time = 0, last = 0, frame;
function paint() {
  cancelAnimationFrame(frame);
  const screens = dialog.open ? [$('#detail canvas')] : visible;
  for (const canvas of screens) render(canvas,time);
  if (!paused && (dialog.open || visible.size)) frame = requestAnimationFrame(tick);
}
function tick(now) {
  if (now-last < 1000/30) {
    frame = requestAnimationFrame(tick);
    return;
  }
  time += Math.min(now-last,60)/1000;
  last = now;
  paint();
}
function updateMotion(value) {
  paused = value;
  for (const motion of controls) {
    motion.title = paused ? 'Включить анимации' : 'Приостановить анимации';
    motion.setAttribute('aria-label', motion.title);
    motion.querySelector('path').setAttribute('d',paused ? 'M6 4v16l13-8Z' : 'M8 5v14m8-14v14');
  }
  paint();
}
controls.forEach(button => button.onclick = () => updateMotion(!paused));
reduced.onchange = () => updateMotion(reduced.matches);
updateMotion(paused);
