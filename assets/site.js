'use strict';
document.documentElement.classList.add('js');

  // ============ WhatsApp — configuração ============
  // Troque o número abaixo pelo WhatsApp da empresa (formato: código do país + DDD + número, sem espaços/símbolos)
  const WHATSAPP_NUMBER = window.NOIR_CONFIG.whatsapp;
  const WHATSAPP_GENERIC_MSG = 'Olá! Gostaria de solicitar um orçamento para criação de site.';

  function buildWhatsAppLink(message){
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  const validWhatsApp = /^55\d{10,11}$/.test(WHATSAPP_NUMBER || '');
  document.querySelectorAll('.wa-btn-generic, .wa-btn').forEach(el => {
    if (validWhatsApp) {
      const msg = el.dataset.plan ? `Olá! Tenho interesse no ${el.dataset.plan} de R$ ${el.dataset.price}. Gostaria de solicitar um orçamento.` : WHATSAPP_GENERIC_MSG;
      el.href = buildWhatsAppLink(msg);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    } else {
      el.href = '#contato';
      el.removeAttribute('target');
    }
  });
  const instagram = window.NOIR_CONFIG.instagram;
  if (/^[a-zA-Z0-9._]{1,30}$/.test(instagram || '')) {
    document.querySelectorAll('.instagram-pending').forEach(el => {
      const a = document.createElement('a');
      a.href = `https://www.instagram.com/${instagram}/`;
      a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = 'Instagram ↗'; el.replaceWith(a);
    });
  }
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  if (validWhatsApp) {
    document.getElementById('contactSubmit').textContent = 'Continuar no WhatsApp →';
    status.textContent = 'Você revisa e envia a mensagem pelo WhatsApp. Nenhum dado é salvo neste site.';
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const message = `Olá, Noir! Meu nome é ${values.get('name')}.\nEmail: ${values.get('email')}\nProjeto: ${values.get('message')}`;
    if (validWhatsApp) { window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer'); return; }
    try {
      await navigator.clipboard.writeText(message);
      status.textContent = 'Resumo copiado. Ele ainda não foi enviado. Os canais oficiais da Noir estarão disponíveis em breve.';
    } catch {
      status.textContent = 'Não foi possível copiar automaticamente. Selecione seu texto e copie. Nenhuma mensagem foi enviada.';
    }
  });

  // Generate night-sky star field
  (function generateStars(){
    const field = document.getElementById('starsField');
    if(!field) return;
    const count = window.innerWidth < 820 ? 45 : 80;
    let html = '';
    for(let i = 0; i < count; i++){
      const top = (Math.random() * 100).toFixed(2);
      const left = (Math.random() * 100).toFixed(2);
      const size = (Math.random() * 1.6 + 0.6).toFixed(2);
      const duration = (Math.random() * 3 + 2.5).toFixed(2);
      const delay = (Math.random() * 5).toFixed(2);
      const opacity = (Math.random() * 0.4 + 0.4).toFixed(2);
      html += `<span class="star" style="top:${top}%;left:${left}%;width:${size}px;height:${size}px;opacity:${opacity};animation-duration:${duration}s;animation-delay:${delay}s;"></span>`;
    }
    field.innerHTML = html;
  })();

  // Navbar scroll state
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
  revealEls.forEach(el => io.observe(el));

  const burger = document.getElementById('burger');
  const navLinks = document.querySelector('.nav-links');
  function setMenu(open) {
    navLinks.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 980) setMenu(false); });

  // ============ Parallax: floating background elements ============
  const floatWraps = Array.from(document.querySelectorAll('.float-wrap'));
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let mouseX = 0, mouseY = 0;      // -1 to 1
  let curX = 0, curY = 0;          // eased values
  let scrollParallax = 0;

  if(!isTouch && !reduceMotion){
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    function animateParallax(){
      curX += (mouseX - curX) * 0.05;
      curY += (mouseY - curY) * 0.05;

      floatWraps.forEach(el => {
        const depth = parseFloat(el.dataset.depth) || 0.03;
        const moveX = curX * 100 * depth;
        const moveY = curY * 100 * depth + scrollParallax * depth * 3;
        el.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      requestAnimationFrame(animateParallax);
    }
    requestAnimationFrame(animateParallax);

    window.addEventListener('scroll', () => {
      scrollParallax = window.scrollY * 0.04;
    }, {passive:true});

    // Ambient glows drift gently opposite to cursor for depth
    const glow = document.querySelector('.ambient .glow');
    const glow2 = document.querySelector('.ambient .glow2');
    function animateGlow(){
      if(glow) glow.style.transform = `translate(${curX * -30}px, ${curY * -20}px)`;
      if(glow2) glow2.style.transform = `translate(${curX * 24}px, ${curY * 16}px)`;
      requestAnimationFrame(animateGlow);
    }
    requestAnimationFrame(animateGlow);
  }

  // ============ 3D tilt on cards ============
  if(!isTouch && !reduceMotion){
    const tiltEls = document.querySelectorAll('.service-card');
    tiltEls.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = px * 10;
        const rotateX = py * -10;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Audio is opt-in and only reflects successful playback.
  const bgAudio = document.getElementById('bgAudio');
  const audioBtn = document.getElementById('audioToggle');
  const track = window.NOIR_CONFIG.audio;
  if (typeof track === 'string' && /^assets\/[a-zA-Z0-9_/-]+\.(mp3|ogg|m4a)$/.test(track) && !track.includes('..')) {
    bgAudio.src = track; bgAudio.volume = 0.25; audioBtn.hidden = false;
  }
  function updateAudio() {
    const playing = !bgAudio.paused;
    audioBtn.classList.toggle('playing', playing);
    audioBtn.setAttribute('aria-pressed', String(playing));
    audioBtn.setAttribute('aria-label', playing ? 'Pausar música de fundo' : 'Tocar música de fundo');
  }
  bgAudio.addEventListener('play', updateAudio);
  bgAudio.addEventListener('pause', updateAudio);
  audioBtn.addEventListener('click', async () => {
    if (!bgAudio.paused) { bgAudio.pause(); return; }
    try { await bgAudio.play(); } catch { bgAudio.pause(); updateAudio(); audioBtn.setAttribute('aria-label', 'Áudio indisponível. Tentar novamente'); }
  });
