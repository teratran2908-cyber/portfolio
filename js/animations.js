/**
 * ĐỘNG CƠ CHUYỂN ĐỘNG & TƯƠNG TÁC (60FPS)
 * ------------------------------------------------------------------
 * Con trỏ chuột tùy chỉnh, reveal khi cuộn, thị sai (parallax),
 * thanh tiến trình cuộn trang & hiệu ứng từ tính cho nút chính.
 */

window.TeraAnimations = (function () {
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  class CustomCursor {
    constructor() {
      this.enabled = window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion();
      if (!this.enabled) return;

      this.el = document.createElement('div');
      this.el.className = 'custom-cursor';
      this.el.innerHTML = `<span class="custom-cursor__label"></span>`;
      this.labelEl = this.el.querySelector('.custom-cursor__label');
      document.body.appendChild(this.el);

      this.targetX = -100;
      this.targetY = -100;
      this.curX = -100;
      this.curY = -100;
      this.visible = false;

      this._bindEvents();
      this._loop();
    }

    _bindEvents() {
      document.addEventListener('mousemove', (e) => {
        this.targetX = e.clientX;
        this.targetY = e.clientY;
        if (!this.visible) {
          this.visible = true;
          this.el.classList.add('is-visible');
        }

        const hoverTarget = e.target.closest('[data-cursor]');
        const interactive = e.target.closest('a, button, input, textarea, select, [role="button"]');

        if (hoverTarget) {
          const text = hoverTarget.dataset.cursor || '';
          this.labelEl.textContent = text;
          this.el.classList.toggle('has-label', Boolean(text));
          this.el.classList.add('is-active');
        } else if (interactive) {
          this.labelEl.textContent = '';
          this.el.classList.remove('has-label');
          this.el.classList.add('is-link');
          this.el.classList.remove('is-active');
        } else {
          this.labelEl.textContent = '';
          this.el.classList.remove('has-label', 'is-active', 'is-link');
        }
      });

      document.addEventListener('mouseleave', () => {
        this.visible = false;
        this.el.classList.remove('is-visible');
      });
    }

    reset() {
      if (!this.enabled) return;
      this.labelEl.textContent = '';
      this.el.classList.remove('has-label', 'is-active', 'is-link');
    }

    _loop() {
      this.curX += (this.targetX - this.curX) * 0.18;
      this.curY += (this.targetY - this.curY) * 0.18;
      this.el.style.transform = `translate3d(${this.curX}px, ${this.curY}px, 0)`;
      requestAnimationFrame(() => this._loop());
    }
  }

  function initScrollReveals(scope = document) {
    const els = scope.querySelectorAll('[data-reveal]:not(.is-revealed)');
    if (!els.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            window.setTimeout(() => {
              entry.target.classList.add('is-revealed');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  function initParallaxController() {
    if (prefersReducedMotion()) return { refresh: () => {} };

    let items = [];
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;

      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const speed = parseFloat(el.dataset.parallax || '0.08');
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const offset = progress * -120 * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
    };

    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });

    return {
      refresh(scope = document) {
        items = Array.from(scope.querySelectorAll('[data-parallax]'));
        requestUpdate();
      },
    };
  }

  function initScrollProgressBar(barEl) {
    if (!barEl) return;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      barEl.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initMagneticButtons(scope = document) {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return;

    scope.querySelectorAll('[data-magnetic]').forEach((btn) => {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = 'true';

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  return {
    CustomCursor,
    initScrollReveals,
    initParallaxController,
    initScrollProgressBar,
    initMagneticButtons,
  };
})();
