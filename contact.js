// Builds the Matrix contact link in the browser, so the address is not in the page source for scrapers.
// The link uses the matrix: URI scheme, which opens the visitor's Matrix client.
// Without JavaScript (for example inside the app) the readable hint in the page stays.
document.querySelectorAll('[data-matrix]').forEach(function (el) {
  var parts = atob(el.getAttribute('data-matrix')).split('').reverse().join('').split(':');
  var link = document.createElement('a');
  link.href = 'matrix:u/' + parts[0] + ':' + parts[1] + '?action=chat';
  link.textContent = '@' + parts[0] + ':' + parts[1];
  el.replaceWith(link);
});
