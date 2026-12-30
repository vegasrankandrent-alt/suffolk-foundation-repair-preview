(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }
})();

// Quote forms without a Web3Forms key: send nothing, say so, and open the phone link.
document.querySelectorAll('form[data-tel]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = form.querySelector('.form-status');
    s.textContent = 'Your request was not sent. Online requests are not open yet, so please call.';
    s.classList.add('show');
    window.location.href = 'tel:' + form.dataset.tel;
  });
});
