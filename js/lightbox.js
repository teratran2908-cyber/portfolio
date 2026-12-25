/**
 * CHẾ ĐỘ XEM ẢNH TOÀN MÀN HÌNH (LIGHTBOX)
 * ------------------------------------------------------------------
 * Hỗ trợ: phóng to/thu nhỏ, chuyển ảnh trước/sau, phím mũi tên/ESC/+/-,
 * thao tác vuốt (swipe) trên điện thoại, hiển thị video, GIF và Animated WebP.
 */

const { createMediaElement } = window.TeraMedia;

window.TeraLightbox = class Lightbox {
  constructor() {
    this.items = [];
    this.currentIndex = 0;
    this.scale = 1;
    this.panX = 0;
    this.panY = 0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.isOpen = false;
    this.lastFocused = null;
    this._buildDOM();
    this._bindEvents();
  }

  _buildDOM() {
    const root = document.createElement('div');
    root.className = 'lightbox';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Trình xem ảnh toàn màn hình');
    root.hidden = true;

    root.innerHTML = `
      <div class="lightbox__backdrop"></div>
      <div class="lightbox__topbar">
        <div class="lightbox__meta">
          <span class="lightbox__album"></span>
          <span class="lightbox__counter">01 / 01</span>
        </div>
        <div class="lightbox__controls">
          <button type="button" class="lightbox__btn" data-action="zoom-out" aria-label="Thu nhỏ" title="Thu nhỏ (-)">−</button>
          <span class="lightbox__zoom-label">100%</span>
          <button type="button" class="lightbox__btn" data-action="zoom-in" aria-label="Phóng to" title="Phóng to (+)">+</button>
          <button type="button" class="lightbox__btn lightbox__btn--close" data-action="close" aria-label="Đóng trình xem ảnh" title="Đóng (ESC)">
            <span>Đóng</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <button type="button" class="lightbox__nav lightbox__nav--prev" data-action="prev" aria-label="Ảnh trước">
        <span aria-hidden="true">←</span>
      </button>

      <div class="lightbox__stage" data-stage>
        <div class="lightbox__media-wrap" data-media-wrap></div>
      </div>

      <button type="button" class="lightbox__nav lightbox__nav--next" data-action="next" aria-label="Ảnh tiếp theo">
        <span aria-hidden="true">→</span>
      </button>

      <div class="lightbox__footer">
        <p class="lightbox__caption"></p>
        <p class="lightbox__hint">Dùng phím ← → để chuyển ảnh · Nhấn ESC để đóng · Chạm hai lần để phóng to</p>
      </div>
    `;

    document.body.appendChild(root);
    this.root = root;
    this.stage = root.querySelector('[data-stage]');
    this.mediaWrap = root.querySelector('[data-media-wrap]');
    this.albumEl = root.querySelector('.lightbox__album');
    this.counterEl = root.querySelector('.lightbox__counter');
    this.captionEl = root.querySelector('.lightbox__caption');
    this.zoomLabelEl = root.querySelector('.lightbox__zoom-label');
  }

  _bindEvents() {
    this.root.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (btn) {
        const action = btn.dataset.action;
        if (action === 'close') this.close();
        if (action === 'prev') this.prev();
        if (action === 'next') this.next();
        if (action === 'zoom-in') this.setZoom(this.scale + 0.5);
        if (action === 'zoom-out') this.setZoom(this.scale - 0.5);
        return;
      }
      if (e.target.classList.contains('lightbox__backdrop') || e.target === this.stage) {
        this.close();
      }
    });

    // Nhấn đúp để phóng to / đưa về mặc định
    this.stage.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      if (this.scale > 1) {
        this.resetTransform();
      } else {
        this.setZoom(2);
      }
    });

    // Cuộn chuột để phóng to / thu nhỏ
    this.stage.addEventListener(
      'wheel',
      (e) => {
        if (!this.isOpen) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        this.setZoom(this.scale + delta);
      },
      { passive: false }
    );

    // Kéo ảnh khi đã phóng to
    this.mediaWrap.addEventListener('pointerdown', (e) => {
      if (this.scale <= 1) return;
      this.isDragging = true;
      this.startX = e.clientX - this.panX;
      this.startY = e.clientY - this.panY;
      this.mediaWrap.setPointerCapture?.(e.pointerId);
      this.mediaWrap.classList.add('is-dragging');
    });

    this.mediaWrap.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.startX;
      this.panY = e.clientY - this.startY;
      this._applyTransform();
    });

    const endDrag = () => {
      this.isDragging = false;
      this.mediaWrap.classList.remove('is-dragging');
    };
    this.mediaWrap.addEventListener('pointerup', endDrag);
    this.mediaWrap.addEventListener('pointercancel', endDrag);

    // Vuốt chuyển ảnh trên điện thoại / cảm ứng
    this.stage.addEventListener(
      'touchstart',
      (e) => {
        if (this.scale > 1 || e.touches.length !== 1) return;
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    this.stage.addEventListener(
      'touchend',
      (e) => {
        if (this.scale > 1 || !this.touchStartX) return;
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        const dy = e.changedTouches[0].clientY - this.touchStartY;
        this.touchStartX = 0;
        this.touchStartY = 0;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx < 0) this.next();
          else this.prev();
        }
      },
      { passive: true }
    );

    // Phím tắt bàn phím
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowRight') this.next();
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === '+' || e.key === '=') this.setZoom(this.scale + 0.5);
      if (e.key === '-') this.setZoom(this.scale - 0.5);
      if (e.key === '0') this.resetTransform();
    });
  }

  open(items, startIndex = 0, albumTitle = '') {
    if (!items || !items.length) return;
    this.lastFocused = document.activeElement;
    this.items = items;
    this.currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    this.albumTitle = albumTitle;
    this.isOpen = true;
    this.root.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      this.root.classList.add('is-open');
      this.root.querySelector('[data-action="close"]')?.focus?.({ preventScroll: true });
    });
    this._render();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.root.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    this.resetTransform();
    const toRestore = this.lastFocused;
    this.lastFocused = null;
    window.setTimeout(() => {
      if (!this.isOpen) {
        this.root.hidden = true;
        this.mediaWrap.innerHTML = '';
        if (toRestore && typeof toRestore.focus === 'function' && document.contains(toRestore)) {
          toRestore.focus({ preventScroll: true });
        }
      }
    }, 320);
  }

  prev() {
    if (this.items.length <= 1) return;
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this._render();
  }

  next() {
    if (this.items.length <= 1) return;
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this._render();
  }

  setZoom(nextScale) {
    const clamped = Math.max(1, Math.min(3.5, Number(nextScale.toFixed(2))));
    this.scale = clamped;
    if (clamped === 1) {
      this.panX = 0;
      this.panY = 0;
    }
    this._applyTransform();
  }

  resetTransform() {
    this.scale = 1;
    this.panX = 0;
    this.panY = 0;
    this._applyTransform();
  }

  _applyTransform() {
    this.mediaWrap.style.transform = `translate3d(${this.panX}px, ${this.panY}px, 0) scale(${this.scale})`;
    this.mediaWrap.classList.toggle('is-zoomed', this.scale > 1);
    this.zoomLabelEl.textContent = `${Math.round(this.scale * 100)}%`;
  }

  _render() {
    this.resetTransform();
    const item = this.items[this.currentIndex];
    const total = this.items.length;
    this.albumEl.textContent = this.albumTitle;
    this.counterEl.textContent = `${String(this.currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    this.captionEl.textContent = item.caption || item.alt || `${this.albumTitle} — Khung hình ${this.currentIndex + 1}`;

    this.mediaWrap.classList.remove('is-ready');
    this.mediaWrap.innerHTML = '';

    const el = createMediaElement(item, {
      size: 2000,
      eager: true,
      controls: item.type === 'video',
      autoplay: item.type === 'video',
      muted: false,
      loop: true,
      alt: item.alt || `${this.albumTitle} — ảnh ${this.currentIndex + 1}`,
      className: 'lightbox__media',
    });

    if (el.tagName === 'IMG') {
      el.addEventListener('load', () => this.mediaWrap.classList.add('is-ready'));
      if (el.complete) this.mediaWrap.classList.add('is-ready');
    } else {
      this.mediaWrap.classList.add('is-ready');
    }

    this.mediaWrap.appendChild(el);
  }
}
