// Show da Contradição: brasas subindo do fogo e relâmpagos de vez em quando (16/12/2026)
(function(){
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var leve=document.documentElement.classList.contains('leve');
  // fogo e brasas iguais aos do jogo (StormBackdrop.kt), 18/12/2026
  var cv=document.getElementById('fogo');
  if(cv&&cv.getContext){
    var cx=cv.getContext('2d'), W=0, H=0, dpr=1, chamas=[], brasas=[];
    function rnd(seed){ return function(){ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }; }
    function medir(){
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      W=cv.clientWidth; H=cv.clientHeight; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
      var Hs=H/.45; cv._hs=Hs; // altura da tela inteira: as contas são as do jogo
      var r=rnd(5), alto=Math.max(Hs*.11,70), larg=alto*.5, n=Math.ceil(W/(larg*.62))+1; chamas=[];
      for(var i=0;i<n;i++) chamas.push({x:i/(n-1), alt:.75+r()*.5, vel:3+r()*3, fase:r()*6});
      var r2=rnd(9), nb=Math.round(Math.min(40,22*W/600)/(leve?2:1)); brasas=[];
      for(var k=0;k<nb;k++) brasas.push({x:r2(), tam:.6+r2()*.8, fase:r2(), vel:1+r2()*1.5});
      cv._alto=alto; cv._larg=larg;
    }
    function quadro(t){
      var s=t/1000, Hs=cv._hs, u=Math.min(W,Hs)/360, base=H, alto=cv._alto, larg0=cv._larg;
      cx.setTransform(dpr,0,0,dpr,0,0); cx.clearRect(0,0,W,H);
      var topo=base-Hs*.28, g=cx.createLinearGradient(0,topo,0,base); // brilho subindo da base
      g.addColorStop(0,'rgba(255,106,26,0)'); g.addColorStop(.5,'rgba(255,106,26,.33)'); g.addColorStop(1,'rgba(184,50,14,.67)');
      cx.fillStyle=g; cx.fillRect(0,topo,W,Hs*.28);
      [['#C2361A',1],['#F07A1C',.72],['#FFC94A',.45]].forEach(function(cam){
        cx.fillStyle=cam[0]; var esc=cam[1];
        chamas.forEach(function(c){
          var alt=alto*c.alt*esc*(.82+.18*Math.sin(s*c.vel+c.fase)), larg=larg0*esc;
          var x=c.x*W+Math.sin(s*c.vel*.7+c.fase)*4*u;
          cx.beginPath(); cx.moveTo(x-larg/2,base);
          cx.bezierCurveTo(x-larg/2,base-alt*.5, x-larg*.1+Math.sin(s*3+c.fase)*larg*.15,base-alt*.8, x+Math.sin(s*2.4+c.fase)*larg*.2,base-alt);
          cx.bezierCurveTo(x+larg*.1,base-alt*.7, x+larg/2,base-alt*.45, x+larg/2,base);
          cx.closePath(); cx.fill();
        });
      });
      brasas.forEach(function(b){ // brasas subindo, piscando e sumindo
        var f=(s*.18*b.vel+b.fase)%1, y=base-f*Hs*.4, x=b.x*W+Math.sin(s*b.vel*1.3+b.fase*9)*10*u;
        var a=(1-f)*(.5+.5*Math.abs(Math.sin(s*6+b.fase*20)));
        cx.globalAlpha=a; cx.fillStyle='#FFB347'; cx.beginPath(); cx.arc(x,y,1.6*u*b.tam,0,6.2832); cx.fill();
      });
      cx.globalAlpha=1;
    }
    var visivel=true, pedido=0;
    function laco(t){ pedido=0; if(document.hidden||!visivel) return; quadro(t); pedido=requestAnimationFrame(laco); }
    function seguir(){ if(!reduz&&!pedido&&!document.hidden&&visivel) pedido=requestAnimationFrame(laco); }
    medir(); quadro(performance.now());
    var tm; window.addEventListener('resize',function(){ clearTimeout(tm); tm=setTimeout(function(){ medir(); quadro(performance.now()); },120); });
    document.addEventListener('visibilitychange',seguir);
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ visivel=es[0].isIntersecting; seguir(); }).observe(cv);
    if(!reduz) seguir(); // reduzir animações: fica só o quadro parado
    else visivel=false;
  }
  if(reduz) return;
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
