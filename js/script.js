/* =====================================================================
   Spider-Verse Hub — script.js (Versão Corrigida)
   ===================================================================== */

// 1. REGISTRO DE PLUGINS
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/* ─── 1. LENIS SMOOTH SCROLL ────────────────────────────────────────── */
// Inicialização do Lenis
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 2,
});

// Sincronização Lenis + ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);



/* ─── 2. TRILHA DA TEIA ────────────────────────────────────────────── */
const trailEl = document.getElementById('spider-trail');
if (trailEl) {
    const trailLen = trailEl.getTotalLength();
    // Corrigido: trailLen com L maiúsculo para combinar com a variável acima
    gsap.set(trailEl, { 
        strokeDasharray: trailLen, 
        strokeDashoffset: trailLen 
    });

    gsap.to(trailEl, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
            trigger: '.journey-section',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
        },
    });
}

/* ─── 3. ARANHA — MOVIMENTO RETO ─── */
const spiderEl = document.getElementById('spider');

if (spiderEl) {
    // Remove qualquer rastro de movimento X que o GSAP tenha guardado
    gsap.set(spiderEl, { x: 0, xPercent: 0 }); 

    ScrollTrigger.create({
        trigger: '.journey-section',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate(self) {
            const p = self.progress;
            const wH = document.querySelector('.web-path-wrapper').offsetHeight;
            const y = p * (wH - -20);
            
            // AQUI ESTÁ O SEGREDO: 
            // Só mandamos o 'y'. O 'x' o JS vai parar de mexer.
            gsap.set(spiderEl, { y: y }); 
        },
    });
}

/* ─── 4. TRANSIÇÃO DOS CARDS ───────────────────────────────────────── */
const films = gsap.utils.toArray('.film-item');
if (films.length > 0) {
    gsap.set(films, { opacity: 0, yPercent: 0 });
    gsap.set(films[0], { opacity: 1 });

    const cardTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.journey-section',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
        },
    });

    films.forEach((film, i) => {
        if (i < films.length - 1) {
            const pos =i + 0.65;
            cardTl.to(film, { yPercent: -115, opacity: 0, duration: 0.35, ease: 'power2.in' }, pos);
            cardTl.fromTo(films[i + 1], 
                { opacity: 0, yPercent: 14 }, 
                { opacity: 1, yPercent: 0, duration: 0.35, ease: 'power2.out' }, 
                pos + 0.15
            );
        }
    });
}

/* ─── 5. REFRESH ───────────────────────────────────────────────────── */
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});
// Garante que o site sempre comece no topo ao dar F5
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

/* ─── EFEITO DE ENTRADA DA SEÇÃO DE FILMES ─────────────────────────── */
gsap.from('.journey-section', {
    yPercent: 8,
    opacity: 0,
    duration: 1.2,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.journey-section',
        start: 'top 90%',
        end: 'top 30%',
        scrub: 1,
    }
});


/* ─── SCROLL REVEAL DAS NOVAS SEÇÕES ───────────────────────────────── */
gsap.utils.toArray('.sp-section').forEach(section => {
    gsap.from(section.querySelector('.sp-title'), {
        y: 40, opacity: 0, duration: 1, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 75%' }
    });
    gsap.from(section.querySelector('.sp-label'), {
        y: 20, opacity: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 75%' }
    });
});


/* ─── PARALLAX + GLITCH NOS CARDS ──────────────────────────────────── */
document.querySelectorAll('.cine-card').forEach(card => {
    const img = card.querySelector('.cine-img');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const dx   = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
        const dy   = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);

        gsap.to(card, {
            rotateY:  dx * 10,
            rotateX: -dy * 10,
            duration: 0.4,
            ease: 'power2.out',
            transformPerspective: 800,
        });
        gsap.to(img, {
            x: dx * -12,
            y: dy * -12,
            duration: 0.5,
            ease: 'power2.out',
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateY: 0, rotateX: 0,
            duration: 0.6, ease: 'elastic.out(1, 0.6)',
        });
        gsap.to(img, {
            x: 0, y: 0,
            duration: 0.6, ease: 'elastic.out(1, 0.6)',
        });
    });
});

/* ─── REFRESH FINAL ─────────────────────────────────────────────────── */
window.addEventListener('load', () => {
    ScrollTrigger.refresh();
});
// Força o recálculo de todas as posições de scroll
setTimeout(() => {
    ScrollTrigger.refresh();
}, 500);

window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) return;
    const header = document.getElementById('main-header');
    if (window.scrollY > window.innerHeight) {
        header.style.opacity = '0';
        header.style.pointerEvents = 'none';
    } else {
        header.style.opacity = '1';
        header.style.pointerEvents = 'auto';
    }
});