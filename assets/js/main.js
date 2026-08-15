/**
 * Octo Code - File Manager Web App JavaScript
 * Fast, lightweight, zero-dependency
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Screenshot Tab Switcher
  const screenshotRows = document.querySelectorAll('.octo-screen-selector');
  const screenshotImages = document.querySelectorAll('.octo-mockup-img');
  const screenshotCaption = document.getElementById('screenshotCaption');

  screenshotRows.forEach(row => {
    row.addEventListener('click', () => {
      const targetId = row.getAttribute('data-target');
      const caption = row.getAttribute('data-caption');

      screenshotRows.forEach(r => r.classList.remove('active'));
      row.classList.add('active');

      screenshotImages.forEach(img => {
        if (img.id === targetId) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });

      if (screenshotCaption && caption) {
        screenshotCaption.textContent = caption;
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

  // 5. Storage Simulator
  const simulateBtn = document.getElementById('octoSimulateBtn');
  const storageSummary = document.getElementById('octoStorageSummary');
  const junkRow = document.getElementById('octoJunkRow');

  if (simulateBtn && storageSummary && junkRow) {
    let isCleaned = false;
    simulateBtn.addEventListener('click', () => {
      if (!isCleaned) {
        junkRow.style.display = 'none';
        storageSummary.innerHTML = '<span style="color:var(--color-success)">✓ 48.6 GB available</span> of 128 GB (+18.4 GB recovered)';
        simulateBtn.textContent = 'Reset Disk State';
        simulateBtn.classList.replace('btn-octo-primary', 'btn-octo-outline');
        isCleaned = true;
      } else {
        junkRow.style.display = 'flex';
        storageSummary.innerHTML = '<span style="color:var(--color-warning)">30.2 GB available</span> of 128 GB';
        simulateBtn.textContent = 'Run Garbage Collection / Clean';
        simulateBtn.classList.replace('btn-octo-outline', 'btn-octo-primary');
        isCleaned = false;
      }
    });
  }

  // 6. Smooth Scrolling for Table of Contents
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
