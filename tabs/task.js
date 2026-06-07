const navigations = document.querySelectorAll('.tab__navigation');

navigations.forEach(navigation => {
  const tabs = Array.from(navigation.querySelectorAll('.tab'));
  const contents = Array.from(navigation.parentElement.querySelectorAll('.tab__content'));

  navigation.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;

    const index = tabs.indexOf(tab);

    tabs.forEach(t => t.classList.remove('tab_active'));
    contents.forEach(c => c.classList.remove('tab__content_active'));

    tab.classList.add('tab_active');
    contents[index].classList.add('tab__content_active');
  });
});