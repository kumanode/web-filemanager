/**
 * Octo Code - File Manager Web App JavaScript
 * Fast, lightweight, zero-dependency
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Showcase Stage Tabs, Mockup & Panels
  const stageTabs = document.querySelectorAll('.octo-stage-tab');
  const stageThumbs = document.querySelectorAll('.octo-stage-thumb');
  const stageImages = document.querySelectorAll('.octo-stage-img');
  const stagePanels = document.querySelectorAll('.octo-stage-panel');

  function switchStageSlide(index) {
    // Update tabs
    stageTabs.forEach((tab, i) => {
      if (i === index) tab.classList.add('active');
      else tab.classList.remove('active');
    });

    // Update thumbs
    stageThumbs.forEach((thumb, i) => {
      if (i === index) thumb.classList.add('active');
      else thumb.classList.remove('active');
    });

    // Update phone images
    stageImages.forEach((img, i) => {
      if (i === index) img.classList.add('active');
      else img.classList.remove('active');
    });

    // Update panels
    stagePanels.forEach((panel, i) => {
      if (i === index) panel.classList.add('active');
      else panel.classList.remove('active');
    });
  }

  stageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-index'), 10);
      if (!isNaN(idx)) switchStageSlide(idx);
    });
  });

  stageThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.getAttribute('data-index'), 10);
      if (!isNaN(idx)) switchStageSlide(idx);
    });
  });

  // 2. Gallery & Showcase Lightbox Modal
  const modal = document.getElementById('octoLightboxModal');
  const modalImg = document.getElementById('octoModalImg');
  const modalClose = document.getElementById('octoModalClose');
  const zoomableElements = document.querySelectorAll('.octo-stage-img, .octo-mockup-img');

  zoomableElements.forEach(elem => {
    elem.addEventListener('click', () => {
      const src = elem.getAttribute('data-src') || elem.src;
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
