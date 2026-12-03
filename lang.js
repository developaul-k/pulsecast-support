(function(){
  var langs=['ko','en','ja'];
  var pick=function(l){
    document.querySelectorAll('[data-lang]').forEach(function(el){el.hidden=el.getAttribute('data-lang')!==l});
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-set')===l)});
    document.documentElement.lang=l;
    try{localStorage.setItem('pulsecast-lang',l)}catch(e){}
  };
  var saved=null;try{saved=localStorage.getItem('pulsecast-lang')}catch(e){}
  var sys=(navigator.language||'').slice(0,2);
  pick(langs.indexOf(saved)>=0?saved:(langs.indexOf(sys)>=0?sys:"en"));
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){pick(b.getAttribute('data-set'))})});
})();
