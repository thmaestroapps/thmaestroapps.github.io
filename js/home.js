// Página inicial da TH Maestro Apps: notas musicais subindo devagar pelo palco (16/12/2026)
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var box=document.getElementById('notas'); if(!box) return;
  var leve=document.documentElement.classList.contains('leve');
  var simbolos=['♪','♫','♩','♬','𝄞'];
  var n=(window.innerWidth<600?8:14)/(leve?2:1);
  for(var i=0;i<n;i++){
    var s=document.createElement('span'); s.className='nota';
    s.textContent=simbolos[i%simbolos.length];
    s.style.left=(4+Math.random()*92)+'%';
    s.style.fontSize=(16+Math.random()*22).toFixed(0)+'px';
    s.style.setProperty('--t',(12+Math.random()*10).toFixed(1)+'s');
    s.style.setProperty('--a',(-Math.random()*20).toFixed(1)+'s');
    s.style.setProperty('--x',(Math.random()*120-60).toFixed(0)+'px');
    s.style.setProperty('--r',(Math.random()*60-30).toFixed(0)+'deg');
    box.appendChild(s);
  }
})();

// Abertura fora da tela: a batuta e o logo param (a classe .parada pausa as animações no home.css), 18/12/2026
(function(){
  var hero=document.querySelector('.home .hero'); if(!hero||!('IntersectionObserver' in window)) return;
  // pelo menos 15% à vista: no modo cenas a borda de baixo dela fica escondida atrás do cabeçalho e ainda contava como visível
  new IntersectionObserver(function(es){ hero.classList.toggle('parada',es[0].intersectionRatio<.15); },{threshold:[0,.15,.3]}).observe(hero);
})();
