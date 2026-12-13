// Builds the Matrix contact link in the browser, so the address is not in the page source for scrapers.
// The link goes to matrix.to, which opens the visitor's Matrix client (Element and others) or offers one.
// A bare matrix: link fails in browsers when no app registered the scheme (Element does not).
// Without JavaScript (for example inside the app) the readable hint in the page stays.
document.querySelectorAll('[data-matrix]').forEach(function (el) {
  var parts = atob(el.getAttribute('data-matrix')).split('').reverse().join('').split(':');
  var link = document.createElement('a');
  link.href = 'https://matrix.to/#/@' + parts[0] + ':' + parts[1];
  link.textContent = '@' + parts[0] + ':' + parts[1];
  el.replaceWith(link);
});
