/* ============================================
   كورس لاهوت العقيدة - JavaScript موحد
   ============================================ */

(function () {
  'use strict';

  // ===== إنشاء النجوم =====
  function createStars(count) {
    const container = document.getElementById('stars');
    if (!container) return;
    container.innerHTML = '';
    const n = count || 120;
    for (let i = 0; i < n; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 2.5 + 0.6;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDuration = (Math.random() * 5 + 3) + 's';
      star.style.animationDelay = (Math.random() * 5) + 's';
      container.appendChild(star);
    }
  }

  // ===== شريط التقدم =====
  function updateProgress() {
    const bar = document.getElementById('progressBar');
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const s = window.scrollY || document.documentElement.scrollTop;
    const pct = h > 0 ? Math.min(100, Math.max(0, (s / h) * 100)) : 0;
    bar.style.width = pct + '%';
  }

  // ===== زر العودة للأعلى =====
  function handleBackToTop() {
    const btn = document.getElementById('backToTop') || document.querySelector('.back-to-top');
    if (!btn) return;
    if (window.scrollY > 280) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }

  // ===== تأثير الظهور التدريجي =====
  function initFadeIn() {
    const els = document.querySelectorAll('.fade-in');
    if (!els.length) return;
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { observer.observe(el); });
  }

  // ===== زر الطباعة =====
  function initPrint() {
    const btn = document.getElementById('printButton') || document.querySelector('.print-btn') || document.querySelector('.print-button');
    if (btn) {
      btn.addEventListener('click', function () { window.print(); });
    }
  }

  // ===== تهيئة عند التحميل =====
  document.addEventListener('DOMContentLoaded', function () {
    createStars(130);
    initFadeIn();
    initPrint();
    updateProgress();
    handleBackToTop();

    // إظهار العناصر المرئية فورًا
    document.querySelectorAll('.fade-in').forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  });

  window.addEventListener('scroll', function () {
    updateProgress();
    handleBackToTop();
  }, { passive: true });

  // زر العودة للأعلى
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('#backToTop, .back-to-top');
    if (btn) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
})();
