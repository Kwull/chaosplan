// Builds the contact link in the browser, so the address is not in the page source for scrapers.
// Without JavaScript (for example inside the app) the readable "kwull (at) kwull (dot) com" stays.
document.querySelectorAll('[data-contact]').forEach(function (el) {
  var a = atob(el.getAttribute('data-contact')).split('').reverse().join('');
  var link = document.createElement('a');
  link.href = 'mailto:' + a;
  link.textContent = a;
  el.replaceWith(link);
});
