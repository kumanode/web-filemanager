/**
 * Octo Code - File Manager Web App JavaScript
 * Fast, lightweight, zero-dependency
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Screenshot & Feature Selector
  const screenshotCards = document.querySelectorAll('.octo-screen-selector-card');
  const showcaseImages = document.querySelectorAll('.octo-showcase-phone-wrapper .octo-mockup-img');
  const showcaseLiveCaption = document.getElementById('showcaseLiveCaption');
  const heroMockupImages = document.querySelectorAll('.hero-repo-banner .octo-mockup-img');
  const heroCaption = document.getElementById('screenshotCaption');

  screenshotCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      const caption = card.getAttribute('data-caption');

      // Update card active state
      screenshotCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      // Update active showcase phone image
      showcaseImages.forEach((img, i) => {
        if (i === index) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });

      // Update hero mockup image if present
      heroMockupImages.forEach((img, i) => {
        if (i === index) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });

      if (showcaseLiveCaption && caption) {
        showcaseLiveCaption.textContent = caption;
      }
      if (heroCaption && caption) {
        heroCaption.textContent = caption;
      }
    });
  });

  // 2. Gallery Lightbox Modal
  const modal = document.getElementById('octoLightboxModal');
  const modalImg = document.getElementById('octoModalImg');
  const modalClose = document.getElementById('octoModalClose');
  const galleryThumbs = document.querySelectorAll('.octo-gallery-thumb');

  galleryThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const src = thumb.getAttribute('data-src') || thumb.querySelector('img')?.src;
      if (src && modal && modalImg) {
        modalImg.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // 3. FAQ Accordion
  const accordionItems = document.querySelectorAll('.octo-accordion-item');
  accordionItems.forEach(item => {
    const btn = item.querySelector('.octo-accordion-btn');
    btn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      accordionItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 4. Copy to Clipboard
  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = btn.innerHTML;
          btn.innerHTML = '<span>✓ Copied</span>';
          setTimeout(() => {
            btn.innerHTML = originalText;
          }, 2000);
        });
      }
    });
  });

  // 5. Smooth Scrolling for Table of Contents
  const tocLinks = document.querySelectorAll('.octo-legal-toc a[href^="#"]');
  tocLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
