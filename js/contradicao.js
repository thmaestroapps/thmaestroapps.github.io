// Show da Contradição: brasas subindo do fogo e relâmpagos de vez em quando (16/12/2026)
(function(){
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduz) return;
  var leve=document.documentElement.classList.contains('leve');
  var box=document.getElementById('brasas');
  if(box){
    var n=(window.innerWidth<600?10:18)/(leve?2:1);
    for(var i=0;i<n;i++){
      var b=document.createElement('span'); b.className='brasa';
      b.style.left=(Math.random()*100)+'%';
      b.style.setProperty('--t',(5+Math.random()*5).toFixed(2)+'s');
      b.style.setProperty('--a',(-Math.random()*10).toFixed(2)+'s');
      b.style.setProperty('--x',(Math.random()*80-40).toFixed(0)+'px');
      box.appendChild(b);
    }
  }
  var raio=document.querySelector('.raio');
  if(!raio) return;
  // o desenho do raio (zigue-zague) muda a cada vez
  function desenho(){
    var x=45, y=0, d='M'+x+' 0';
    while(y<100){ y+=8+Math.random()*12; x=Math.max(8,Math.min(82,x+(Math.random()*36-18))); d+=' L'+x.toFixed(0)+' '+Math.min(100,y).toFixed(0); }
    return '<svg viewBox="0 0 90 100" preserveAspectRatio="none" aria-hidden="true"><path d="'+d+'" fill="none" stroke="rgba(170,180,255,.35)" stroke-width="9"/><path d="'+d+'" fill="none" stroke="#f4f6ff" stroke-width="2.6" stroke-linejoin="bevel"/></svg>';
  }
  function cai(){
    if(!document.hidden){
      raio.style.setProperty('--rx',(15+Math.random()*70).toFixed(0)+'%');
      raio.innerHTML=desenho();
      raio.classList.remove('on'); void raio.offsetWidth; raio.classList.add('on');
    }
    setTimeout(cai,5000+Math.random()*9000);
  }
  setTimeout(cai,1800);
})();
