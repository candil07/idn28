(function(){
  var cfg = window.SCORE808_MONETAG || {};
  if(!cfg.ZONE_ID || !cfg.SCRIPT_SRC) return;
  document.querySelectorAll('.s8-adslot').forEach(function(el){ el.classList.add('on'); });
  var s = document.createElement('script');
  s.src = cfg.SCRIPT_SRC;
  s.async = true;
  s.setAttribute('data-zone', cfg.ZONE_ID);
  s.setAttribute('data-cfasync', 'false');
  document.head.appendChild(s);
})();
