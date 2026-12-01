
(function(){
  // Staggered reveal on scroll
  var els = document.querySelectorAll('.rs-reveal');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('rs-visible'); io.unobserve(e.target); }
    });
  },{threshold:0.12});
  els.forEach(function(el){ io.observe(el); });

  // Parallax hero
  var heroBg = document.getElementById('rs-parallax-hero');
  if(heroBg){
    window.addEventListener('scroll',function(){
      var s = window.pageYOffset;
      heroBg.style.transform = 'scale(1.08) translateY('+(s*0.25)+'px)';
    },{passive:true});
  }

  // Stat counter animation
  function animateCounter(el){
    var target = parseFloat(el.getAttribute('data-target'));
    var suffix = el.getAttribute('data-suffix')||'';
    var duration = 1800;
    var start = null;
    function step(ts){
      if(!start) start=ts;
      var p = Math.min((ts-start)/duration,1);
      var ease = 1-Math.pow(1-p,4);
      var val = target*ease;
      el.textContent = (Number.isInteger(target)?Math.round(val):val.toFixed(1))+suffix;
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var statEls = document.querySelectorAll('[data-target]');
  var statIo = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animateCounter(e.target); statIo.unobserve(e.target); }
    });
  },{threshold:0.5});
  statEls.forEach(function(el){ statIo.observe(el); });
})();
