// Stands in for the original site's scripts: the phone menu, the photo
// viewer, the registry's sort, filters and fund notes, and the RSVP note.
// Nothing here sends data anywhere.
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const menuButton = $('.menu-button');
if (menuButton) {
  menuButton.addEventListener('click', () => {
    const open = $('#menu').classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
}

const photos = $$('img[data-full]');
if (photos.length) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Photo');
  viewer.innerHTML =
    '<button class="close" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous photo">◀</button>' +
    '<img alt="">' +
    '<button class="next" aria-label="Next photo">▶</button>';
  document.body.append(viewer);
  const picture = viewer.querySelector('img');
  let current = 0;
  const show = (index) => {
    current = index;
    picture.src = photos[index].dataset.full;
    picture.alt = photos[index].alt;
    viewer.querySelector('.prev').hidden = index === 0;
    viewer.querySelector('.next').hidden = index === photos.length - 1;
  };
  const step = (by) => {
    if (photos[current + by]) show(current + by);
  };
  photos.forEach((photo, index) => {
    const open = () => {
      show(index);
      viewer.showModal();
    };
    photo.addEventListener('click', open);
    photo.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      open();
    });
  });
  viewer.querySelector('.prev').addEventListener('click', () => step(-1));
  viewer.querySelector('.next').addEventListener('click', () => step(1));
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
}

const gifts = $$('.gift');
if (gifts.length) {
  const ranges = { '$0-49': [0, 50], '$50-99': [50, 100], '$100-149': [100, 150], '$150+': [150, Infinity] };
  const statuses = ['Available', 'Purchased'];
  const boxes = $$('aside input[type=checkbox]');
  const price = (gift) => Number(gift.dataset.price);
  const inRange = (gift, [from, to]) => price(gift) >= from && price(gift) < to;

  const update = () => {
    const picked = boxes.filter((box) => box.checked).map((box) => box.value);
    const prices = picked.filter((value) => ranges[value]);
    const status = picked.filter((value) => statuses.includes(value));
    const stores = picked.filter((value) => !ranges[value] && !statuses.includes(value));
    gifts.forEach((gift) => {
      gift.hidden = !(
        (!prices.length || prices.some((value) => inRange(gift, ranges[value]))) &&
        (!stores.length || stores.includes(gift.dataset.store)) &&
        (!status.length || status.includes(gift.dataset.status))
      );
    });
    const left = gifts.filter((gift) => !gift.hidden && gift.dataset.status === 'Available').length;
    $('#count').textContent = `${left} ${left === 1 ? 'gift' : 'gifts'} available`;
  };
  boxes.forEach((box) => box.addEventListener('change', update));

  // As on the original: funds first, gifts already bought last.
  $('#sort').addEventListener('change', (event) => {
    const way = { 'Price low to high': 1, 'Price high to low': -1 }[event.target.value];
    const group = (gift) =>
      gift.dataset.note ? 0 : gift.dataset.status === 'Purchased' ? 3 : gift.dataset.price ? 1 : 2;
    const sorted = way
      ? [...gifts].sort((a, b) => group(a) - group(b) || (price(a) - price(b)) * way || 0)
      : gifts;
    gifts[0].parentElement.append(...sorted);
  });

  // On phones the filters and the sorting open as a panel of their own.
  const filters = $('aside input').closest('aside');
  const panel = document.createElement('dialog');
  panel.className = 'filters';
  panel.setAttribute('aria-label', 'Filter and sort');
  const choices = [...$('#sort').options]
    .map(({ value }) => `<label><input type="radio" name="sort" value="${value}">${value}</label>`)
    .join('');
  panel.innerHTML =
    `<button class="shut" aria-label="Close">×</button><h2>Filter/Sort</h2><div></div>` +
    `<fieldset><legend>Sort by</legend>${choices}</fieldset>` +
    '<div class="ends"><button class="clear">Clear</button><button class="apply">Apply</button></div>';
  document.body.append(panel);
  const sortBy = (value) => {
    $('#sort').value = value;
    $('#sort').dispatchEvent(new Event('change'));
  };
  const radios = [...panel.querySelectorAll('input[type=radio]')];
  $('#filter-open').addEventListener('click', () => {
    panel.querySelector('div').append(...filters.childNodes);
    radios.forEach((radio) => { radio.checked = radio.value === $('#sort').value; });
    panel.showModal();
  });
  panel.addEventListener('close', () => filters.append(...panel.querySelector('div').childNodes));
  radios.forEach((radio) => radio.addEventListener('change', () => sortBy(radio.value)));
  panel.querySelector('.clear').addEventListener('click', () => {
    boxes.forEach((box) => { box.checked = false; });
    update();
    sortBy('Featured');
    radios.forEach((radio) => { radio.checked = radio.value === 'Featured'; });
  });
  panel.querySelector('.shut').addEventListener('click', () => panel.close());
  panel.querySelector('.apply').addEventListener('click', () => panel.close());

  const fund = document.createElement('dialog');
  fund.className = 'fund';
  fund.innerHTML =
    '<div><button aria-label="Close">×</button><img alt=""><section>Cash fund<h2></h2><p></p></section></div>';
  document.body.append(fund);
  fund.querySelector('button').addEventListener('click', () => fund.close());
  fund.addEventListener('click', (event) => {
    if (event.target === fund) fund.close();
  });
  gifts.filter((gift) => gift.dataset.note).forEach((gift) => {
    gift.style.cursor = 'pointer';
    gift.addEventListener('click', () => {
      fund.querySelector('img').src = gift.querySelector('[style*=background-image]').style.backgroundImage.slice(5, -2);
      fund.querySelector('h2').textContent = gift.querySelector('h3').textContent;
      fund.querySelector('p').textContent = gift.dataset.note;
      fund.showModal();
    });
  });
}

const form = $('form');
if (form) {
  const submit = form.querySelector('button');
  form.querySelector('input').addEventListener('input', (event) => {
    submit.disabled = !event.target.value.trim();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    $('#closed').hidden = false;
  });
}
