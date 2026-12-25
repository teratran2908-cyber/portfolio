/**
 * ỨNG DỤNG CHÍNH: PORTFOLIO TERA TRẦN (TRẦN HƯƠNG LY) — V2 ART DIRECTION
 * ------------------------------------------------------------------
 * Cấu trúc 8 chương mạch lạc trên Trang chủ:
 * 1. Mở đầu (Hero) — hình ảnh chiến dịch & định vị rõ trong 3 giây
 * 2. Bộ ảnh — vào thẳng tác phẩm; hỗ trợ chuyển Lưới tạp chí ↔ Mục lục tương tác
 * 3. Điểm nhấn tỷ lệ — chương toàn màn hình tôn vinh một bộ ảnh nổi bật
 * 4. Tuyên ngôn hình ảnh — cảm hứng sáng tạo sau khi tác phẩm đã gây ấn tượng
 * 5. Về tôi — câu chuyện cá nhân bất đối xứng
 * 6. Thẻ thông số — hồ sơ casting nhanh có nút sao chép
 * 7. Lĩnh vực hợp tác — chữ lớn tương tác liên kết thẳng xuống biểu mẫu đặt lịch
 * 8. Chương kết liên hệ — nền đỏ rượu vang trầm tương phản cao & biểu mẫu booking
 */

(function () {
  'use strict';

  const profile = window.TERA_MODEL_PROFILE;
  const filters = window.TERA_ALBUM_FILTERS;
  const albums = [...window.TERA_ALBUMS].sort((a, b) => (a.order || 0) - (b.order || 0));
  const { createMediaElement, getImageUrl } = window.TeraMedia;
  const {
    CustomCursor,
    initScrollReveals,
    initParallaxController,
    initScrollProgressBar,
  } = window.TeraAnimations;

  const DARK_THEMES = new Set(['nocturne', 'oriental', 'crimson', 'vintage']);

  const appRoot = document.getElementById('app');
  const header = document.getElementById('site-header');
  const curtain = document.getElementById('page-curtain');
  const audioBtn = document.getElementById('audio-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const toastEl = document.getElementById('toast');

  const lightbox = new window.TeraLightbox();
  const audioPlayer = new window.AmbientAudioPlayer(profile.audio);
  const parallax = initParallaxController();
  const customCursor = new CustomCursor();
  initScrollProgressBar(document.getElementById('scroll-progress'));

  let activeFilter = 'tat-ca';
  let galleryViewMode = 'grid'; // 'grid' (Lưới tạp chí) | 'index' (Mục lục danh sách)
  let heroIntervalId = null;
  let currentRouteKey = '';
  let toastTimer = null;

  /* ---------------------- TIỆN ÍCH CHUNG ---------------------- */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`Đã sao chép ${label}`);
      });
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast(`Đã sao chép ${label}`);
    }
  }

  function updateHeaderStyle() {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  function setActiveNav(route) {
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const key = link.dataset.nav;
      const isMatch = key === route || (route === 'album' && key === 'bo-anh');
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function closeMobileMenu() {
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function clearHeroTimer() {
    if (heroIntervalId) {
      window.clearInterval(heroIntervalId);
      heroIntervalId = null;
    }
  }

  function removeFloatingPreview() {
    document.querySelectorAll('.index-preview').forEach((el) => el.remove());
  }

  /* ---------------------- CHƯƠNG 1: HERO ---------------------- */
  function buildHeroSection() {
    const section = document.createElement('section');
    section.className = 'hero';
    section.setAttribute('aria-label', 'Mở đầu portfolio Tera Trần');

    const mediaLayer = document.createElement('div');
    mediaLayer.className = 'hero__media';

    profile.heroSlides.forEach((slide, idx) => {
      const slideEl = document.createElement('div');
      slideEl.className = `hero__slide${idx === 0 ? ' is-active' : ''}`;

      const img = createMediaElement(
        { driveId: slide.driveId, objectPosition: slide.objectPosition },
        {
          size: 1800,
          eager: idx === 0,
          alt: `${profile.stageName} — ${slide.caption}`,
          className: 'hero__slide-img',
        }
      );
      slideEl.appendChild(img);
      mediaLayer.appendChild(slideEl);
    });

    const scrim = document.createElement('div');
    scrim.className = 'hero__scrim';

    const content = document.createElement('div');
    content.className = 'hero__content';
    content.innerHTML = `
      <div>
        <h1 class="hero__title">Tera Trần</h1>
        <p class="hero__tagline">Người mẫu ảnh tự do tại ${escapeHTML(profile.location)} — Thời trang, Chân dung, Cổ phục và Nghệ thuật.</p>
        <div class="hero__actions">
          <a href="#bo-anh" class="btn-editorial btn-editorial--light">Xem bộ ảnh</a>
          <a href="#lien-he" class="btn-editorial btn-editorial--light">Đặt lịch hợp tác</a>
        </div>
      </div>
      <div class="hero__aside">
        <a href="#album/${escapeHTML(profile.heroSlides[0].albumId)}" class="hero__slide-caption" id="hero-slide-caption">
          ${escapeHTML(profile.heroSlides[0].caption)}
        </a>
        <div class="hero__dots" role="tablist" aria-label="Chuyển ảnh mở đầu">
          ${profile.heroSlides
            .map(
              (s, i) =>
                `<button type="button" class="hero__dot${i === 0 ? ' is-active' : ''}" data-hero-dot="${i}" aria-label="Ảnh ${i + 1}: ${escapeHTML(s.caption)}"></button>`
            )
            .join('')}
        </div>
      </div>
    `;

    const scrollCue = document.createElement('a');
    scrollCue.href = '#thu-vien-bo-anh';
    scrollCue.className = 'hero__scroll';
    scrollCue.innerHTML = `
      <span>Cuộn xuống</span>
      <span class="hero__scroll-line" aria-hidden="true"></span>
    `;
    scrollCue.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('thu-vien-bo-anh');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });

    section.append(mediaLayer, scrim, content, scrollCue);

    let current = 0;
    const slides = () => section.querySelectorAll('.hero__slide');
    const dots = () => section.querySelectorAll('.hero__dot');
    const captionLink = content.querySelector('#hero-slide-caption');

    const goToSlide = (idx) => {
      current = (idx + profile.heroSlides.length) % profile.heroSlides.length;
      slides().forEach((el, i) => el.classList.toggle('is-active', i === current));
      dots().forEach((el, i) => {
        el.classList.toggle('is-active', i === current);
        el.setAttribute('aria-selected', String(i === current));
      });
      const data = profile.heroSlides[current];
      captionLink.textContent = data.caption;
      captionLink.href = `#album/${data.albumId}`;
    };

    const restartAuto = () => {
      clearHeroTimer();
      heroIntervalId = window.setInterval(() => goToSlide(current + 1), 6500);
    };

    dots().forEach((btn) => {
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(btn.classList.contains('is-active')));
      btn.addEventListener('click', () => {
        goToSlide(Number(btn.dataset.heroDot));
        restartAuto();
      });
    });

    // Vuốt trái/phải đổi ảnh bìa trên màn hình cảm ứng
    let heroTouchX = 0;
    section.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length === 1) heroTouchX = e.touches[0].clientX;
      },
      { passive: true }
    );
    section.addEventListener(
      'touchend',
      (e) => {
        if (!heroTouchX) return;
        const dx = e.changedTouches[0].clientX - heroTouchX;
        heroTouchX = 0;
        if (Math.abs(dx) > 60) {
          goToSlide(current + (dx < 0 ? 1 : -1));
          restartAuto();
        }
      },
      { passive: true }
    );

    restartAuto();

    return section;
  }

  /* ---------------------- CHƯƠNG 2: BỘ ẢNH (LƯỚI + MỤC LỤC) ---------------------- */
  function buildAlbumCard(album, index) {
    const card = document.createElement('a');
    card.href = `#album/${album.id}`;
    card.className = [
      'album-card',
      `album-card--${album.cardSpan || 'third'}`,
      album.cardAspect === 'editorial' ? 'album-card--editorial' : '',
      album.cardOffset === 'offset' ? 'album-card--offset' : '',
      album.cardOffset === 'offset-sm' ? 'album-card--offset-sm' : '',
    ]
      .filter(Boolean)
      .join(' ');
    card.dataset.reveal = 'clip';
    card.dataset.delay = String((index % 3) * 55);
    card.dataset.cursor = 'Xem bộ ảnh';
    card.setAttribute('aria-label', `Mở bộ ảnh ${album.title} — ${album.category}`);

    const frame = document.createElement('div');
    frame.className = 'album-card__frame';

    const img = createMediaElement(album.cover, {
      size: album.cardSpan === 'wide' ? 1400 : 1000,
      alt: album.cover.alt || album.title,
      className: 'album-card__img',
    });
    frame.appendChild(img);

    if (album.previewVideo) {
      const video = document.createElement('video');
      video.className = 'album-card__video';
      video.src = album.previewVideo;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      frame.appendChild(video);

      card.addEventListener('mouseenter', () => {
        video.classList.add('is-ready');
        video.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        video.classList.remove('is-ready');
        video.pause();
      });
    }

    const meta = document.createElement('div');
    meta.className = 'album-card__meta';
    meta.innerHTML = `
      <div class="album-card__top">
        <span>${escapeHTML(album.category)}</span>
        <span>${escapeHTML(album.year)}</span>
      </div>
      <h3 class="album-card__title">${escapeHTML(album.title)}</h3>
      <p class="album-card__excerpt">${escapeHTML(album.excerpt)}</p>
      <span class="album-card__action">Xem triển lãm</span>
    `;

    card.append(frame, meta);
    return card;
  }

  function buildAlbumIndexList(list) {
    removeFloatingPreview();
    const shell = document.createElement('div');
    shell.className = 'album-index-shell';

    const listEl = document.createElement('div');
    listEl.className = 'album-index';

    const preview = document.createElement('div');
    preview.className = 'index-preview';
    preview.setAttribute('aria-hidden', 'true');
    document.body.appendChild(preview);

    list.forEach((album) => {
      const row = document.createElement('a');
      row.href = `#album/${album.id}`;
      row.className = 'index-row';
      row.innerHTML = `
        <span class="index-row__num">${pad2(album.order)}</span>
        <span class="index-row__title">${escapeHTML(album.title)}</span>
        <span class="index-row__cat">${escapeHTML(album.category)}</span>
        <span class="index-row__year">${escapeHTML(album.year)}</span>
        <span class="index-row__cta">Mở bộ ảnh</span>
      `;

      row.addEventListener('mouseenter', () => {
        const nextImg = createMediaElement(album.cover, {
          size: 700,
          alt: album.cover.alt || album.title,
          eager: true,
        });
        preview.innerHTML = '';
        preview.appendChild(nextImg);
        preview.classList.add('is-visible');
      });
      row.addEventListener('mousemove', (e) => {
        const halfW = 130;
        const halfH = 173;
        const rawX = e.clientX + 160;
        const clampedX =
          rawX + halfW > window.innerWidth - 20
            ? Math.max(halfW + 20, e.clientX - 160)
            : rawX;
        const clampedY = Math.max(
          halfH + 84,
          Math.min(window.innerHeight - halfH - 20, e.clientY)
        );
        preview.style.left = `${clampedX}px`;
        preview.style.top = `${clampedY}px`;
      });
      row.addEventListener('mouseleave', () => {
        preview.classList.remove('is-visible');
      });

      listEl.appendChild(row);
    });

    shell.appendChild(listEl);
    return shell;
  }

  function buildGallerySection({ standalone = false } = {}) {
    const section = document.createElement('section');
    section.id = 'thu-vien-bo-anh';
    section.className = `gallery-section${standalone ? ' gallery-section--standalone' : ''}`;

    const container = document.createElement('div');
    container.className = 'container';

    const headerEl = document.createElement('div');
    headerEl.className = 'section-header';
    headerEl.innerHTML = `
      <div>
        <span class="section-kicker">Tuyển tập chọn lọc — ${pad2(albums.length)} ấn phẩm</span>
        <h2 class="section-header__title">Bộ ảnh</h2>
      </div>
      <div class="section-header__right">
        <p class="section-header__desc">
          Mỗi bộ ảnh chỉ hiển thị một ảnh bìa đại diện. Chọn từng tác phẩm để mở không gian triển lãm trọn vẹn.
        </p>
      </div>
    `;

    const toolbar = document.createElement('div');
    toolbar.className = 'gallery-toolbar';

    const filterBar = document.createElement('div');
    filterBar.className = 'filter-bar';
    filterBar.setAttribute('role', 'tablist');
    filterBar.setAttribute('aria-label', 'Lọc bộ ảnh theo thể loại');

    const viewSwitch = document.createElement('div');
    viewSwitch.className = 'view-switch';
    viewSwitch.setAttribute('role', 'group');
    viewSwitch.setAttribute('aria-label', 'Chế độ hiển thị thư viện');

    const gridBtn = document.createElement('button');
    gridBtn.type = 'button';
    gridBtn.className = `view-switch__btn${galleryViewMode === 'grid' ? ' is-active' : ''}`;
    gridBtn.textContent = 'Lưới ảnh';

    const indexBtn = document.createElement('button');
    indexBtn.type = 'button';
    indexBtn.className = `view-switch__btn${galleryViewMode === 'index' ? ' is-active' : ''}`;
    indexBtn.textContent = 'Mục lục';

    viewSwitch.append(gridBtn, indexBtn);
    toolbar.append(filterBar, viewSwitch);

    const mount = document.createElement('div');

    const renderContent = () => {
      removeFloatingPreview();
      const list =
        activeFilter === 'tat-ca'
          ? albums
          : albums.filter((a) => a.filterGroup === activeFilter);

      mount.innerHTML = '';
      if (galleryViewMode === 'index') {
        mount.appendChild(buildAlbumIndexList(list));
      } else {
        const grid = document.createElement('div');
        grid.className = 'album-grid';
        list.forEach((album, idx) => grid.appendChild(buildAlbumCard(album, idx)));
        mount.appendChild(grid);
        initScrollReveals(grid);
      }
    };

    filters.forEach((f) => {
      const count =
        f.id === 'tat-ca'
          ? albums.length
          : albums.filter((a) => a.filterGroup === f.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${activeFilter === f.id ? ' is-active' : ''}`;
      btn.innerHTML = `${escapeHTML(f.label)}<span class="filter-count">${count}</span>`;
      btn.addEventListener('click', () => {
        activeFilter = f.id;
        filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderContent();
      });
      filterBar.appendChild(btn);
    });

    gridBtn.addEventListener('click', () => {
      galleryViewMode = 'grid';
      gridBtn.classList.add('is-active');
      indexBtn.classList.remove('is-active');
      renderContent();
    });

    indexBtn.addEventListener('click', () => {
      galleryViewMode = 'index';
      indexBtn.classList.add('is-active');
      gridBtn.classList.remove('is-active');
      renderContent();
    });

    container.append(headerEl, toolbar, mount);
    section.appendChild(container);
    renderContent();
    return section;
  }

  /* ---------------------- CHƯƠNG 3: ĐIỂM NHẤN TỶ LỆ ---------------------- */
  function buildSpotlightChapter() {
    const featured = albums.find((a) => a.id === 'huyen-anh') || albums[albums.length - 1];
    const section = document.createElement('section');
    section.className = 'spotlight-chapter';
    section.setAttribute('aria-label', `Bộ ảnh tiêu điểm: ${featured.title}`);

    const media = document.createElement('a');
    media.href = `#album/${featured.id}`;
    media.className = 'spotlight-chapter__media';
    media.dataset.cursor = 'Mở bộ ảnh';

    const img = createMediaElement(featured.cover, {
      size: 1600,
      alt: featured.cover.alt || featured.title,
      className: 'spotlight-chapter__img',
    });
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'spotlight-chapter__body';
    body.innerHTML = `
      <div>
        <span class="spotlight-chapter__label">Ấn phẩm tiêu điểm</span>
        <h2 class="spotlight-chapter__title">${escapeHTML(featured.title)}</h2>
        <p class="spotlight-chapter__text">${escapeHTML(featured.description)}</p>
        <a href="#album/${escapeHTML(featured.id)}" class="btn-editorial btn-editorial--light">Khám phá trọn bộ ảnh</a>
      </div>
      <div class="spotlight-chapter__meta">
        <div>
          Thể loại
          <strong>${escapeHTML(featured.category)}</strong>
        </div>
        <div>
          Số khung hình
          <strong>${pad2(featured.media.length)} ảnh</strong>
        </div>
        <div>
          Năm thực hiện
          <strong>${escapeHTML(featured.year)}</strong>
        </div>
      </div>
    `;

    section.append(media, body);
    return section;
  }

  /* ---------------------- CHƯƠNG 4: TUYÊN NGÔN ---------------------- */
  function buildManifestoSection() {
    const section = document.createElement('section');
    section.className = 'manifesto';
    section.innerHTML = `
      <div class="container">
        <div class="manifesto__grid">
          <div data-reveal>
            <span class="section-kicker">${escapeHTML(profile.manifesto.eyebrow)}</span>
            <blockquote class="manifesto__quote">“${escapeHTML(profile.manifesto.quote)}”</blockquote>
          </div>
          <div data-reveal data-delay="90">
            <p class="manifesto__body">${escapeHTML(profile.manifesto.body)}</p>
          </div>
        </div>
      </div>
    `;
    return section;
  }

  /* ---------------------- CHƯƠNG 5: VỀ TÔI ---------------------- */
  function buildAboutSection({ standalone = false } = {}) {
    const section = document.createElement('section');
    section.id = 'gioi-thieu';
    section.className = `about-section${standalone ? ' about-section--standalone' : ''}`;

    const container = document.createElement('div');
    container.className = 'container';

    const grid = document.createElement('div');
    grid.className = 'about-grid';

    const portraitCol = document.createElement('div');
    portraitCol.className = 'about-portrait';
    portraitCol.dataset.reveal = 'clip';

    const frame = document.createElement('div');
    frame.className = 'about-portrait__frame';
    const img = createMediaElement(profile.aboutPortrait, {
      size: 1400,
      alt: profile.aboutPortrait.alt,
      className: 'about-portrait__img',
    });
    img.dataset.parallax = '0.04';
    frame.appendChild(img);

    const caption = document.createElement('div');
    caption.className = 'about-portrait__caption';
    caption.innerHTML = `
      <span>${escapeHTML(profile.stageName)}</span>
      <span>${escapeHTML(profile.location)}</span>
    `;
    portraitCol.append(frame, caption);

    const infoCol = document.createElement('div');
    infoCol.dataset.reveal = '';
    infoCol.dataset.delay = '80';

    const strengthsHTML = profile.about.strengths
      .map(
        (st) => `
        <div class="strength-row">
          <h3 class="strength-row__title">${escapeHTML(st.title)}</h3>
          <p class="strength-row__desc">${escapeHTML(st.description)}</p>
        </div>
      `
      )
      .join('');

    const fieldsHTML =
      Array.isArray(profile.about.fields) && profile.about.fields.length
        ? `
      <div class="about-fields">
        <span class="section-kicker">Các lĩnh vực tham gia</span>
        <ul class="about-fields__list">
          ${profile.about.fields.map((f) => `<li class="about-fields__item">${escapeHTML(f)}</li>`).join('')}
        </ul>
      </div>
    `
        : '';

    infoCol.innerHTML = `
      <span class="section-kicker">Giới thiệu bản thân</span>
      <h2 class="about-headline">${escapeHTML(profile.about.headline)}</h2>
      <div class="about-copy">
        ${profile.about.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join('')}
      </div>
      <div class="strengths-list">
        ${strengthsHTML}
      </div>
      ${fieldsHTML}
    `;

    grid.append(portraitCol, infoCol);
    container.appendChild(grid);
    section.appendChild(container);
    return section;
  }

  /* ---------------------- CHƯƠNG 6: THẺ THÔNG SỐ (MODEL COMP CARD) ---------------------- */
  function buildCompCardSection() {
    const section = document.createElement('section');
    section.className = 'comp-section';
    section.setAttribute('aria-label', 'Thông số người mẫu');

    const specsHTML = profile.specs
      .map(
        (s) => `
        <div class="specs-row">
          <span class="specs-row__label">${escapeHTML(s.label)}</span>
          <span class="specs-row__value${s.accent ? ' specs-row__value--accent' : ''}">${escapeHTML(s.value)}</span>
        </div>
      `
      )
      .join('');

    const castingText = [
      `HỒ SƠ NGƯỜI MẪU — ${profile.stageName} (${profile.fullName})`,
      `Năm sinh: ${profile.birthYear}`,
      `Chiều cao: ${profile.height} | Cân nặng: ${profile.weight}`,
      `Số đo: ${profile.measurements}`,
      `Khu vực: ${profile.location}`,
      `Email: ${profile.contact.email}`,
      `SĐT: ${profile.contact.phoneDisplay || profile.contact.phone}`,
      profile.contact.facebook ? `Facebook: ${profile.contact.facebook}` : '',
      profile.contact.instagram ? `Instagram: ${profile.contact.instagram}` : '',
      profile.contact.tiktok ? `TikTok: ${profile.contact.tiktok}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    section.innerHTML = `
      <div class="container">
        <div class="comp-card" data-reveal>
          <div>
            <span class="section-kicker">Thông tin dành cho ê-kíp</span>
            <h2 class="comp-card__title">Hồ sơ người mẫu</h2>
            <p class="comp-card__note">Thông số chính thức để thương hiệu, stylist và nhiếp ảnh gia thuận tiện lên ý tưởng trang phục và lịch chụp.</p>
            <button type="button" class="btn-editorial" id="copy-comp-card">Sao chép hồ sơ nhanh</button>
          </div>
          <div class="specs-grid">
            ${specsHTML}
          </div>
        </div>
      </div>
    `;

    section.querySelector('#copy-comp-card').addEventListener('click', () => {
      copyText(castingText, 'hồ sơ người mẫu');
    });

    return section;
  }

  /* ---------------------- CHƯƠNG 7: LĨNH VỰC HỢP TÁC (CHỮ LỚN DẪN DẮT) ---------------------- */
  function buildCapabilitiesSection() {
    const section = document.createElement('section');
    section.className = 'capabilities-section';
    section.setAttribute('aria-label', 'Lĩnh vực nhận hợp tác');

    const rowsHTML = profile.bookingTypes
      .slice(0, 5)
      .map(
        (type) => `
        <button type="button" class="capability-link" data-select-booking="${escapeHTML(type)}">
          <span class="capability-link__name">${escapeHTML(type)}</span>
          <span class="capability-link__hint">Chọn cho yêu cầu đặt lịch</span>
        </button>
      `
      )
      .join('');

    section.innerHTML = `
      <div class="container">
        <div class="capabilities-intro">
          <span class="section-kicker">Lĩnh vực nhận chụp</span>
          <span class="section-kicker">Nhấn vào một lĩnh vực để điền sẵn vào biểu mẫu bên dưới</span>
        </div>
        <div class="capabilities-list">
          ${rowsHTML}
        </div>
      </div>
    `;

    section.querySelectorAll('[data-select-booking]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.selectBooking;
        const select = document.getElementById('bf-type');
        if (select) {
          select.value = chosen;
        }
        const contact = document.getElementById('lien-he-hop-tac');
        if (contact) {
          contact.scrollIntoView({ behavior: 'smooth' });
        }
        showToast(`Đã chọn: ${chosen}`);
      });
    });

    return section;
  }

  /* ---------------------- CHƯƠNG 8: LIÊN HỆ & ĐẶT LỊCH ---------------------- */
  function buildContactSection({ standalone = false } = {}) {
    const section = document.createElement('section');
    section.id = 'lien-he-hop-tac';
    section.className = `contact-section${standalone ? ' contact-section--standalone' : ''}`;

    const c = profile.contact;
    const extraSocials = [];
    if (c.facebook) {
      extraSocials.push(`
        <div class="contact-row">
          <div>
            <span class="contact-row__label">Facebook</span>
            <a class="contact-row__value" href="${escapeHTML(c.facebook)}" target="_blank" rel="noopener noreferrer">
              ${escapeHTML(c.facebookLabel || c.facebook)}
            </a>
          </div>
          <a class="copy-btn" href="${escapeHTML(c.facebook)}" target="_blank" rel="noopener noreferrer">Mở trang</a>
        </div>
      `);
    }
    if (c.instagram) {
      extraSocials.push(`
        <div class="contact-row">
          <div>
            <span class="contact-row__label">Instagram</span>
            <a class="contact-row__value" href="${escapeHTML(c.instagram)}" target="_blank" rel="noopener noreferrer">
              ${escapeHTML(c.instagram)}
            </a>
          </div>
        </div>
      `);
    }
    if (c.tiktok) {
      extraSocials.push(`
        <div class="contact-row">
          <div>
            <span class="contact-row__label">TikTok</span>
            <a class="contact-row__value" href="${escapeHTML(c.tiktok)}" target="_blank" rel="noopener noreferrer">
              ${escapeHTML(c.tiktok)}
            </a>
          </div>
        </div>
      `);
    }

    const bookingOptionsHTML = profile.bookingTypes
      .map((type) => `<option value="${escapeHTML(type)}">${escapeHTML(type)}</option>`)
      .join('');

    section.innerHTML = `
      <div class="container">
        <div class="contact-grid">
          <div data-reveal>
            <span class="section-kicker">Liên hệ và hợp tác</span>
            <h2 class="contact-title">Đặt lịch chụp cho dự án tiếp theo</h2>
            <p class="contact-closing">“${escapeHTML(profile.closingLine)}”</p>

            <div class="contact-channels">
              <div class="contact-row">
                <div>
                  <span class="contact-row__label">Email</span>
                  <a class="contact-row__value" href="mailto:${escapeHTML(c.email)}">${escapeHTML(c.email)}</a>
                </div>
                <button type="button" class="copy-btn" data-copy="${escapeHTML(c.email)}" data-copy-label="email">Sao chép</button>
              </div>
              <div class="contact-row">
                <div>
                  <span class="contact-row__label">Số điện thoại</span>
                  ${
                    c.phone
                      ? `<a class="contact-row__value" href="tel:${escapeHTML(c.phone)}">${escapeHTML(c.phoneDisplay || c.phone)}</a>`
                      : `<span class="contact-row__value">${escapeHTML(c.phoneDisplay || 'Đang cập nhật')}</span>`
                  }
                </div>
                ${
                  c.phone
                    ? `<button type="button" class="copy-btn" data-copy="${escapeHTML(c.phone)}" data-copy-label="số điện thoại">Sao chép</button>`
                    : ''
                }
              </div>
              ${extraSocials.join('')}
              <div class="contact-row">
                <div>
                  <span class="contact-row__label">Khu vực hoạt động</span>
                  <span class="contact-row__value">${escapeHTML(profile.location)}</span>
                </div>
              </div>
            </div>
          </div>

          <form class="booking-form" id="booking-form" novalidate data-reveal data-delay="80">
            <h3 class="booking-form__title">Gửi lời mời hợp tác</h3>
            <p class="booking-form__sub">Điền thông tin dự án bên dưới để tạo thư mời gửi trực tiếp cho ${escapeHTML(profile.stageName)}.</p>

            <div class="form-grid">
              <div class="form-field">
                <label for="bf-name">Tên người liên hệ <span>*</span></label>
                <input id="bf-name" name="name" type="text" placeholder="Ví dụ: Nguyễn Minh Anh" required />
                <span class="form-error" data-err="name"></span>
              </div>

              <div class="form-field">
                <label for="bf-brand">Thương hiệu / Đơn vị</label>
                <input id="bf-brand" name="brand" type="text" placeholder="Studio, nhãn hàng hoặc cá nhân" />
                <span class="form-error"></span>
              </div>

              <div class="form-field">
                <label for="bf-contact">Email hoặc số điện thoại <span>*</span></label>
                <input id="bf-contact" name="contact" type="text" placeholder="email@tenmien.vn hoặc số điện thoại" required />
                <span class="form-error" data-err="contact"></span>
              </div>

              <div class="form-field">
                <label for="bf-type">Loại hình hợp tác</label>
                <select id="bf-type" name="type">
                  ${bookingOptionsHTML}
                </select>
                <span class="form-error"></span>
              </div>

              <div class="form-field form-field--full">
                <label for="bf-date">Ngày dự kiến thực hiện</label>
                <input id="bf-date" name="date" type="date" />
                <span class="form-error"></span>
              </div>

              <div class="form-field form-field--full">
                <label for="bf-desc">Mô tả dự án <span>*</span></label>
                <textarea id="bf-desc" name="description" placeholder="Chia sẻ ngắn gọn về ý tưởng, địa điểm, phong cách hoặc thời lượng buổi chụp..." required></textarea>
                <span class="form-error" data-err="description"></span>
              </div>
            </div>

            <div class="booking-form__submit">
              <button type="submit" class="btn-editorial btn-editorial--primary">Gửi lời mời hợp tác</button>
            </div>
            <div id="booking-result" aria-live="polite"></div>
          </form>
        </div>
      </div>
    `;

    section.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel));
    });

    const form = section.querySelector('#booking-form');
    const resultEl = section.querySelector('#booking-result');
    ['name', 'contact', 'description'].forEach((field) => {
      const inputEl = form.elements[field];
      if (!inputEl) return;
      inputEl.addEventListener('input', () => {
        const errEl = form.querySelector(`[data-err="${field}"]`);
        if (errEl && inputEl.value.trim()) errEl.textContent = '';
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const brand = String(data.get('brand') || '').trim();
      const contact = String(data.get('contact') || '').trim();
      const type = String(data.get('type') || '').trim();
      const date = String(data.get('date') || '').trim();
      const description = String(data.get('description') || '').trim();

      const errs = { name: '', contact: '', description: '' };
      if (!name) errs.name = 'Vui lòng nhập tên người liên hệ.';
      if (!contact) errs.contact = 'Vui lòng nhập email hoặc số điện thoại liên hệ.';
      if (!description) errs.description = 'Vui lòng chia sẻ ngắn gọn về dự án.';

      let hasError = false;
      Object.entries(errs).forEach(([k, msg]) => {
        const errEl = form.querySelector(`[data-err="${k}"]`);
        if (errEl) errEl.textContent = msg;
        if (msg) hasError = true;
      });
      if (hasError) return;

      const summary = [
        `LỜI MỜI HỢP TÁC — ${profile.stageName.toUpperCase()}`,
        `Người liên hệ: ${name}`,
        brand ? `Thương hiệu / Đơn vị: ${brand}` : '',
        `Liên hệ: ${contact}`,
        `Loại hình: ${type}`,
        date ? `Ngày dự kiến: ${date}` : '',
        ``,
        `Mô tả dự án:`,
        description,
      ]
        .filter(Boolean)
        .join('\n');

      const subject = encodeURIComponent(`[Đặt lịch hợp tác] ${type} — ${name}`);
      const body = encodeURIComponent(summary);
      const mailtoHref = `mailto:${c.email}?subject=${subject}&body=${body}`;

      resultEl.innerHTML = `
        <div class="booking-success">
          <strong>Đã tạo lời mời hợp tác cho ${escapeHTML(name)}</strong>
          Bạn có thể mở ứng dụng email để gửi trực tiếp tới ${escapeHTML(c.email)} hoặc sao chép nhanh bản tóm tắt để nhắn qua Facebook / Zalo.
          <div class="booking-success__actions">
            <a class="btn-editorial btn-editorial--primary" href="${mailtoHref}">Mở email gửi ngay</a>
            <button type="button" class="btn-editorial" id="copy-booking-brief">Sao chép nội dung</button>
          </div>
        </div>
      `;

      const copyBriefBtn = resultEl.querySelector('#copy-booking-brief');
      if (copyBriefBtn) {
        copyBriefBtn.addEventListener('click', () => copyText(summary, 'nội dung đặt lịch'));
      }

      form.reset();
      showToast('Đã tạo lời mời hợp tác thành công');
    });

    return section;
  }

  /* ---------------------- TRIỂN LÃM CHI TIẾT ALBUM ---------------------- */
  function createExhibitFigure(album, item, index, extraClass = '') {
    const fig = document.createElement('figure');
    fig.className = `exhibit-item ${extraClass}`.trim();
    fig.dataset.reveal = 'clip';
    fig.dataset.delay = String((index % 3) * 50);
    fig.dataset.cursor = item.type === 'video' ? 'Phát video' : 'Phóng to';

    const frame = document.createElement('div');
    frame.className = 'exhibit-item__frame';

    const mediaEl = createMediaElement(item, {
      size: 1600,
      alt: item.alt || `${album.title} — ảnh ${index + 1}`,
      className: 'exhibit-item__media',
      controls: false,
      autoplay: item.type === 'video',
      muted: true,
      loop: true,
    });

    frame.appendChild(mediaEl);

    if (item.type === 'video') {
      const playIcon = document.createElement('div');
      playIcon.className = 'exhibit-play-indicator';
      playIcon.innerHTML = '<span aria-hidden="true">▶</span>';
      frame.appendChild(playIcon);

      const badge = document.createElement('span');
      badge.className = 'exhibit-media-badge';
      badge.textContent = 'Video';
      frame.appendChild(badge);
    } else if (item.type === 'gif' || item.type === 'animated-webp') {
      const badge = document.createElement('span');
      badge.className = 'exhibit-media-badge';
      badge.textContent = item.type === 'gif' ? 'GIF' : 'Ảnh động';
      frame.appendChild(badge);
    }

    const caption = document.createElement('figcaption');
    caption.className = 'exhibit-item__caption';
    caption.innerHTML = `
      <span>${escapeHTML(item.caption || '')}</span>
      <span class="exhibit-item__num">${pad2(index + 1)} / ${pad2(album.media.length)}</span>
    `;

    fig.append(frame, caption);
    fig.addEventListener('click', () => lightbox.open(album.media, index, album.title));
    return fig;
  }

  function buildAlbumMediaLayout(album) {
    const wrapper = document.createElement('div');
    const items = album.media || [];
    const layout = album.layout || 'cinematic-full';

    if (layout === 'horizontal-reel') {
      wrapper.className = 'reel-shell';
      wrapper.innerHTML = `
        <div class="reel-controls">
          <span>Cuộn ngang hoặc dùng nút điều hướng (${pad2(items.length)} khung hình)</span>
          <div class="reel-buttons">
            <button type="button" class="reel-btn" data-reel-dir="-1" aria-label="Cuộn sang trái">←</button>
            <button type="button" class="reel-btn" data-reel-dir="1" aria-label="Cuộn sang phải">→</button>
          </div>
        </div>
      `;

      const track = document.createElement('div');
      track.className = 'layout-horizontal-reel';
      items.forEach((item, idx) => {
        track.appendChild(createExhibitFigure(album, item, idx));
      });

      const progress = document.createElement('div');
      progress.className = 'reel-progress';
      const fill = document.createElement('div');
      fill.className = 'reel-progress__fill';
      progress.appendChild(fill);

      wrapper.append(track, progress);

      const updateFill = () => {
        const max = track.scrollWidth - track.clientWidth;
        if (max <= 0) {
          fill.style.width = '100%';
          fill.style.transform = 'translateX(0)';
          return;
        }
        const ratio = track.clientWidth / track.scrollWidth;
        const pct = Math.max(18, ratio * 100);
        const move = (track.scrollLeft / max) * (100 - pct);
        fill.style.width = `${pct}%`;
        fill.style.transform = `translateX(${(move / pct) * 100}%)`;
      };

      track.addEventListener('scroll', updateFill, { passive: true });
      wrapper.querySelectorAll('[data-reel-dir]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const dir = Number(btn.dataset.reelDir);
          track.scrollBy({ left: dir * Math.min(540, track.clientWidth * 0.78), behavior: 'smooth' });
        });
      });
      window.setTimeout(updateFill, 120);
      return wrapper;
    }

    if (layout === 'magazine-spread') {
      wrapper.className = 'layout-magazine-spread';
      items.forEach((item, idx) => {
        const slot = idx < 5 ? `spread-slot-${idx}` : 'spread-slot-extra';
        wrapper.appendChild(createExhibitFigure(album, item, idx, slot));
      });
      return wrapper;
    }

    if (layout === 'staggered-gallery') {
      wrapper.className = 'layout-staggered-gallery';
      items.forEach((item, idx) => {
        const cls = idx === 0 ? 'exhibit-item--lead' : '';
        const fig = createExhibitFigure(album, item, idx, cls);
        if (idx > 0 && idx % 2 === 1) fig.dataset.parallax = '0.035';
        wrapper.appendChild(fig);
      });
      return wrapper;
    }

    if (layout === 'diptych-story') {
      wrapper.className = 'layout-diptych-story';
      let i = 0;
      let pairToggle = false;
      while (i < items.length) {
        if (!pairToggle || i === items.length - 1) {
          const solo = document.createElement('div');
          solo.className = 'diptych-solo';
          solo.appendChild(createExhibitFigure(album, items[i], i));
          wrapper.appendChild(solo);
          i += 1;
        } else {
          const pair = document.createElement('div');
          pair.className = 'diptych-pair';
          pair.appendChild(createExhibitFigure(album, items[i], i));
          pair.appendChild(createExhibitFigure(album, items[i + 1], i + 1));
          wrapper.appendChild(pair);
          i += 2;
        }
        pairToggle = !pairToggle;
      }
      return wrapper;
    }

    wrapper.className = 'layout-cinematic-full';
    if (items[0]) {
      wrapper.appendChild(createExhibitFigure(album, items[0], 0, 'exhibit-item--hero'));
    }
    for (let i = 1; i < items.length; i += 2) {
      if (i + 1 < items.length) {
        const row = document.createElement('div');
        row.className = 'exhibit-row';
        row.appendChild(createExhibitFigure(album, items[i], i));
        row.appendChild(createExhibitFigure(album, items[i + 1], i + 1));
        wrapper.appendChild(row);
      } else {
        wrapper.appendChild(createExhibitFigure(album, items[i], i, 'exhibit-item--hero'));
      }
    }
    return wrapper;
  }

  function buildAlbumDetailView(albumId) {
    const idx = albums.findIndex((a) => a.id === albumId);
    const album = albums[idx >= 0 ? idx : 0];
    const prevAlbum = albums[(idx - 1 + albums.length) % albums.length];
    const nextAlbum = albums[(idx + 1) % albums.length];

    const view = document.createElement('article');
    view.className = `album-view album-theme--${album.theme || 'pure'}`;

    const hero = document.createElement('header');
    hero.className = 'album-hero';
    const bgImg = createMediaElement(album.cover, {
      size: 1800,
      eager: true,
      alt: album.cover.alt || album.title,
      className: 'album-hero__bg',
    });
    const scrim = document.createElement('div');
    scrim.className = 'album-hero__scrim';

    const heroInner = document.createElement('div');
    heroInner.className = 'album-hero__inner';
    heroInner.innerHTML = `
      <a href="#bo-anh" class="album-back">Quay lại thư viện bộ ảnh</a>
      <div class="album-hero__meta">
        <span>Bộ ảnh ${pad2(album.order)}</span>
        <span>${escapeHTML(album.category)}</span>
        <span>${escapeHTML(album.year)}</span>
        <span>${pad2(album.media.length)} khung hình</span>
      </div>
      <h1 class="album-hero__title">${escapeHTML(album.title)}</h1>
      <p class="album-hero__lead">${escapeHTML(album.excerpt)}</p>
    `;
    hero.append(bgImg, scrim, heroInner);

    const story = document.createElement('section');
    story.className = 'album-story';

    const crewEntries = [
      { label: 'Thời gian', value: album.dateLabel || album.year },
      { label: 'Địa điểm', value: album.location || 'Đang cập nhật' },
      { label: 'Nhiếp ảnh gia', value: (album.crew && album.crew.photographer) || 'Đang cập nhật' },
      { label: 'Stylist', value: (album.crew && album.crew.stylist) || 'Đang cập nhật' },
      { label: 'Trang điểm', value: (album.crew && album.crew.makeup) || 'Đang cập nhật' },
    ];
    if (album.crew && album.crew.other) {
      crewEntries.push({ label: 'Ê-kíp khác', value: album.crew.other });
    }

    story.innerHTML = `
      <div class="container">
        <div class="album-story__grid">
          <div data-reveal>
            <div class="album-story__label">Câu chuyện và cảm hứng</div>
            <p class="album-story__text">${escapeHTML(album.description)}</p>
            <div class="album-story__label" style="margin-top: 1.8rem;">Ý tưởng thực hiện</div>
            <p class="album-story__concept">${escapeHTML(album.concept)}</p>
          </div>
          <div data-reveal data-delay="80">
            <div class="album-story__label">Thông tin thực hiện</div>
            <div class="crew-table">
              ${crewEntries
                .map(
                  (row) => `
                  <div class="crew-row">
                    <span class="crew-row__label">${escapeHTML(row.label)}</span>
                    <span class="crew-row__value">${escapeHTML(row.value)}</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    const galleryWrap = document.createElement('section');
    galleryWrap.className = 'album-gallery-wrap';
    const galleryContainer = document.createElement('div');
    galleryContainer.className = 'container';
    galleryContainer.appendChild(buildAlbumMediaLayout(album));
    galleryWrap.appendChild(galleryContainer);

    const pagination = document.createElement('nav');
    pagination.className = 'album-pagination';
    pagination.setAttribute('aria-label', 'Chuyển đổi bộ ảnh');
    pagination.innerHTML = `
      <div class="container">
        <div class="album-pagination__grid">
          <a href="#album/${escapeHTML(prevAlbum.id)}" class="album-page-link">
            <span class="album-page-link__eyebrow">Bộ ảnh trước</span>
            <span class="album-page-link__title">${escapeHTML(prevAlbum.title)}</span>
          </a>
          <a href="#bo-anh" class="album-page-back">Tất cả ${pad2(albums.length)} bộ ảnh</a>
          <a href="#album/${escapeHTML(nextAlbum.id)}" class="album-page-link album-page-link--next">
            <span class="album-page-link__eyebrow">Bộ ảnh tiếp theo</span>
            <span class="album-page-link__title">${escapeHTML(nextAlbum.title)}</span>
          </a>
        </div>
      </div>
    `;

    view.append(hero, story, galleryWrap, pagination);
    return { view, album };
  }

  function buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="site-footer__inner">
          <div>
            <span class="site-footer__brand">${escapeHTML(profile.stageName)}</span>
            <span style="margin-left: 0.9rem;">© ${new Date().getFullYear()} ${escapeHTML(profile.fullName)}</span>
          </div>
          <nav class="site-footer__links" aria-label="Liên kết chân trang">
            <a href="#trang-chu">Trang chủ</a>
            <a href="#bo-anh">Bộ ảnh</a>
            <a href="#ve-toi">Về tôi</a>
            <a href="#lien-he">Liên hệ</a>
          </nav>
        </div>
      </div>
    `;
    return footer;
  }

  /* ---------------------- BỘ ĐỊNH TUYẾN ---------------------- */
  function parseRoute() {
    const raw = (window.location.hash || '#trang-chu').replace(/^#/, '');
    if (raw.startsWith('album/')) {
      return { page: 'album', id: raw.slice('album/'.length) };
    }
    if (['bo-anh', 've-toi', 'lien-he', 'trang-chu'].includes(raw)) {
      return { page: raw };
    }
    return { page: 'trang-chu' };
  }

  function renderRoute(route) {
    clearHeroTimer();
    lightbox.close();
    closeMobileMenu();
    removeFloatingPreview();
    customCursor.reset();

    appRoot.innerHTML = '';
    header.classList.remove('is-hero-light', 'is-dark-view');

    if (route.page === 'album') {
      const { view, album } = buildAlbumDetailView(route.id);
      appRoot.appendChild(view);
      appRoot.appendChild(buildFooter());
      header.classList.add('is-hero-light');
      if (DARK_THEMES.has(album.theme)) header.classList.add('is-dark-view');
      document.title = `${album.title} — ${profile.stageName} | Portfolio Người Mẫu Ảnh`;
    } else if (route.page === 'bo-anh') {
      appRoot.appendChild(buildGallerySection({ standalone: true }));
      appRoot.appendChild(buildFooter());
      document.title = `Bộ ảnh — ${profile.stageName} | Portfolio Người Mẫu Ảnh`;
    } else if (route.page === 've-toi') {
      appRoot.appendChild(buildAboutSection({ standalone: true }));
      appRoot.appendChild(buildCompCardSection());
      appRoot.appendChild(buildFooter());
      document.title = `Về tôi — ${profile.stageName} | Portfolio Người Mẫu Ảnh`;
    } else if (route.page === 'lien-he') {
      appRoot.appendChild(buildContactSection({ standalone: true }));
      appRoot.appendChild(buildFooter());
      document.title = `Liên hệ — ${profile.stageName} | Portfolio Người Mẫu Ảnh`;
    } else {
      // 8 chương trọn vẹn: Hero → Bộ ảnh → Điểm nhấn → Tuyên ngôn → Về tôi → Hồ sơ → Lĩnh vực → Liên hệ kết thúc
      appRoot.appendChild(buildHeroSection());
      appRoot.appendChild(buildGallerySection({ standalone: false }));
      appRoot.appendChild(buildSpotlightChapter());
      appRoot.appendChild(buildManifestoSection());
      appRoot.appendChild(buildAboutSection({ standalone: false }));
      appRoot.appendChild(buildCompCardSection());
      appRoot.appendChild(buildCapabilitiesSection());
      appRoot.appendChild(buildContactSection({ standalone: false }));
      appRoot.appendChild(buildFooter());
      header.classList.add('is-hero-light');
      document.title = `${profile.stageName} (${profile.fullName}) — Portfolio Người Mẫu Ảnh`;
    }

    setActiveNav(route.page);
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateHeaderStyle();
    initScrollReveals(appRoot);
    parallax.refresh(appRoot);
  }

  function handleRouteChange({ animate = true } = {}) {
    const route = parseRoute();
    const key = route.page === 'album' ? `album:${route.id}` : route.page;
    if (key === currentRouteKey) return;
    currentRouteKey = key;

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      renderRoute(route);
      return;
    }

    curtain.classList.remove('is-leaving');
    curtain.classList.add('is-entering');
    window.setTimeout(() => {
      renderRoute(route);
      curtain.classList.remove('is-entering');
      curtain.classList.add('is-leaving');
      window.setTimeout(() => {
        curtain.classList.remove('is-leaving');
      }, 500);
    }, 360);
  }

  window.addEventListener('scroll', updateHeaderStyle, { passive: true });
  window.addEventListener('hashchange', () => handleRouteChange({ animate: true }));

  audioBtn.addEventListener('click', async () => {
    const playing = await audioPlayer.toggle();
    audioBtn.classList.toggle('is-playing', playing);
    audioBtn.setAttribute('aria-pressed', String(playing));
    const textEl = audioBtn.querySelector('.audio-toggle__text');
    if (textEl) textEl.textContent = playing ? 'Nhạc: Bật' : 'Nhạc: Tắt';
    showToast(playing ? `Đang phát: ${profile.audio.trackTitle}` : 'Đã tắt nhạc nền');
  });

  menuToggle.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('is-open');
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  handleRouteChange({ animate: false });
})();
