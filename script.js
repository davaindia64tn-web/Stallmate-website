/* ============================================================
   STALLMATE OFFICIAL WEBSITE JAVASCRIPT
   Interactions, Mobile Drawer, FAQ Accordion & APK Download Helper
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. STICKY NAVBAR SCROLL ELEVATION
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. MOBILE NAVIGATION DRAWER TOGGLE
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // 3. FAQ ACCORDION EXPAND / COLLAPSE
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close other items for single-open behavior
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 4. APK DOWNLOAD FILE EXISTENCE CHECK & GRACEFUL FALLBACK
  const downloadButtons = document.querySelectorAll('.apk-dl-btn');
  const toastModal = document.getElementById('toastModal');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');
  const toastClose = document.getElementById('toastClose');

  downloadButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const apkUrl = btn.getAttribute('href');

      if (apkUrl && apkUrl.includes('.apk')) {
        try {
          const response = await fetch(apkUrl, { method: 'HEAD' });
          if (!response.ok) {
            // File not found on server yet
            e.preventDefault();
            showToast('APK Coming Soon', 'Stallmate APK will be available for download soon. Please manually place Stallmate.apk inside the ./downloads/ folder.');
          }
        } catch (err) {
          // Local file protocol or network check fallback
          // Allow default download behavior or handle missing file
        }
      }
    });
  });

  function showToast(title, message) {
    if (toastModal) {
      toastTitle.textContent = title;
      toastMessage.textContent = message;
      toastModal.classList.add('show');

      // Auto-hide after 6 seconds
      setTimeout(() => {
        toastModal.classList.remove('show');
      }, 6000);
    }
  }

  if (toastClose) {
    toastClose.addEventListener('click', () => {
      toastModal.classList.remove('show');
    });
  }

  // 5. SMOOTH SCROLLING FOR ANCHOR LINKS
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});
