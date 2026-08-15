/**
 * Octo Code - File Manager Web App JavaScript
 * Fast, lightweight, zero-dependency
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Gallery & Showcase Lightbox Modal
  const modal = document.getElementById('octoLightboxModal');
  const modalImg = document.getElementById('octoModalImg');
  const modalClose = document.getElementById('octoModalClose');
  const zoomableElements = document.querySelectorAll('.octo-showcase-img-wrap, .octo-gallery-thumb');

  zoomableElements.forEach(elem => {
    elem.addEventListener('click', () => {
      const src = elem.getAttribute('data-src') || elem.querySelector('img')?.src;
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

  // 2. FAQ Accordion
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

  // 3. Copy to Clipboard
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

  // 4. Smooth Scrolling for Table of Contents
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
