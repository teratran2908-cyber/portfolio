/**
 * XỬ LÝ ĐƯỜNG DẪN HÌNH ẢNH, VIDEO & ẢNH ĐỘNG (GIF / ANIMATED WEBP)
 * ------------------------------------------------------------------
 * Hỗ trợ song song ảnh cục bộ, Google Drive (với nguồn dự phòng tự động),
 * Video (.mp4/.webm), GIF và Animated WebP.
 */

window.TeraMedia = (function () {
  function getImageUrl(item, size = 1600) {
    if (!item) return '';
    if (typeof item === 'string') return item;
    if (item.localSrc && item.localSrc.trim()) return item.localSrc.trim();
    if (item.src && item.src.trim()) return item.src.trim();
    if (item.driveId) {
      return `https://drive.google.com/thumbnail?id=${item.driveId}&sz=w${size}`;
    }
    return '';
  }

  function getFallbackUrls(item, size = 1600) {
    if (!item || typeof item === 'string' || !item.driveId) return [];
    const id = item.driveId;
    return [
      `https://lh3.googleusercontent.com/d/${id}=w${size}`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w${Math.min(size, 1200)}`,
      `https://drive.google.com/uc?export=view&id=${id}`,
    ];
  }

  function attachImageFallback(img, item, size = 1600) {
    const fallbacks = getFallbackUrls(item, size);
    let attempt = 0;

    img.addEventListener('error', () => {
      if (attempt < fallbacks.length) {
        const nextUrl = fallbacks[attempt++];
        if (img.src !== nextUrl) {
          img.src = nextUrl;
        }
      } else {
        img.classList.add('img-load-failed', 'is-loaded');
      }
    });
  }

  function createMediaElement(item, options = {}) {
    const {
      size = 1600,
      alt = '',
      className = '',
      eager = false,
      controls = false,
      autoplay = true,
      muted = true,
      loop = true,
    } = options;

    const type = (item && item.type) || 'image';

    if (type === 'video') {
      const video = document.createElement('video');
      video.className = className;
      video.src = item.localSrc || item.src || '';
      if (item.poster) video.poster = item.poster;
      video.playsInline = true;
      video.muted = muted;
      video.loop = loop;
      video.controls = controls;
      video.preload = eager ? 'auto' : 'metadata';
      if (autoplay) video.autoplay = true;
      return video;
    }

    const img = document.createElement('img');
    img.className = className;
    img.src = getImageUrl(item, size);
    img.alt = (item && item.alt) || alt;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = eager ? 'sync' : 'async';
    img.referrerPolicy = 'no-referrer';
    if (item && item.objectPosition) {
      img.style.objectPosition = item.objectPosition;
    }
    const markLoaded = () => img.classList.add('is-loaded');
    img.addEventListener('load', markLoaded, { once: true });
    attachImageFallback(img, item, size);
    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    }
    return img;
  }

  return { getImageUrl, getFallbackUrls, attachImageFallback, createMediaElement };
})();
