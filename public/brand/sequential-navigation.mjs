const pages = [...document.querySelectorAll('#cover, #spreads > .page, #value, #booking')];
const position = document.getElementById('position');

for (const link of document.querySelectorAll('.reader-language a')) {
  link.addEventListener('click', event => {
    if (link.getAttribute('aria-current') === 'page') {
      event.preventDefault();
      return;
    }
    const currentPage = Number.parseInt(position.value, 10) - 1;
    const target = new URL(link.href);
    if (currentPage > 0 && pages[currentPage]?.id) target.hash = pages[currentPage].id;
    link.href = target.href;
  });
}
