/* Efectos complementarios: no modifica script.js original. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas || reduced) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width = 0, height = 0, dpr = 1, particles = [], animationId = null;
  const pointer = {x: 0, y: 0};
  const random = (min,max) => Math.random() * (max-min) + min;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count = Math.min(85, Math.max(22, Math.floor(width*height/17000)));
    particles = Array.from({length: count}, () => ({x:random(0,width),y:random(0,height),r:random(.6,2.1),vx:random(-.24,.24),vy:random(-.28,.28),a:random(.2,.75)}));
  }
  function frame() {
    ctx.clearRect(0,0,width,height);
    for (const p of particles) {
      p.x += p.vx + pointer.x*.06; p.y += p.vy + pointer.y*.06;
      if (p.x < -5) p.x=width+5; if (p.x > width+5) p.x=-5;
      if (p.y < -5) p.y=height+5; if (p.y > height+5) p.y=-5;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(204,190,255,${p.a})`; ctx.fill();
    }
    animationId = requestAnimationFrame(frame);
  }
  const onMove = (event) => {
    pointer.x = (event.clientX/window.innerWidth-.5)*2;
    pointer.y = (event.clientY/window.innerHeight-.5)*2;
    document.documentElement.style.setProperty('--pointer-x',`${event.clientX}px`);
    document.documentElement.style.setProperty('--pointer-y',`${event.clientY}px`);
  };
  window.addEventListener('pointermove',onMove,{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(animationId); animationId=null; }
    else if (animationId === null) frame();
  });
  resize(); frame();
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('.video-section, #paratigel, footer');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('reveal-visible'); observer.unobserve(entry.target); }
    }), {threshold:.08});
    sections.forEach(el => {el.classList.add('reveal-ready'); observer.observe(el);});
  }
})();
