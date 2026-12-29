(function(){
  var root=document.documentElement, pages=[].slice.call(document.querySelectorAll('.page'));
  var titles='Alejandro Blasco · Tech Lead .NET';
  document.querySelectorAll('[data-set]').forEach(function(b){
    b.addEventListener('click',function(){setLang(b.dataset.set)});
  });
  function setLang(l){
    root.lang=l; try{localStorage.setItem('lang',l)}catch(e){}
    document.querySelectorAll('[data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});
  }
  setLang(root.lang);
  function show(focus){
    var id=location.hash.slice(1);
    var page=pages.filter(function(p){return p.id===id})[0]||pages[0];
    pages.forEach(function(p){p.classList.toggle('active',p===page)});
    window.scrollTo(0,0);
    if(focus)page.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',function(){show(true)});
  show(false);
  var stations=document.querySelectorAll('.station'), caps=document.querySelectorAll('.cap');
  function select(i){
    stations.forEach(function(s,k){s.classList.toggle('sel',k===i)});
    caps.forEach(function(c,k){c.classList.toggle('sel',k===i)});
  }
  stations.forEach(function(s,i){
    s.addEventListener('mouseenter',function(){select(i)});
    s.addEventListener('focus',function(){select(i)});
  });
  select(0);
  var path=document.getElementById('ruta'), dot=document.querySelector('.traveller'), svg=path&&path.ownerSVGElement;
  var still=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(path&&dot){
    var len=path.getTotalLength();
    (function move(now){
      if(still.matches){dot.style.display='none'}else if(svg.clientWidth){
        dot.style.display='';
        var p=path.getPointAtLength((now%9000)/9000*len);
        dot.style.left=(p.x/1440*100)+'%'; dot.style.top=(30+p.y*svg.getBoundingClientRect().height/240)+'px';
      }
      requestAnimationFrame(move);
    })(0);
  }
})();
