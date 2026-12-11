/**
 * SM&C Legal Services - Interactive UX & Bilingual Support (ES / EN)
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Shadow on Scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile / Tablet Drawer Toggle
  const mobileBtn = document.querySelector('.mobile-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 3. IntersectionObserver for Smooth Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // 4. Bilingual ES / EN Switcher (persists across pages via localStorage)
  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = localStorage.getItem('smc_lang') || 'es';

  const applyLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es][data-en]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text !== null) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = text;
        } else {
          el.innerHTML = text;
        }
      }
    });
    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'es' ? 'EN | English' : 'ES | Español';
    }
  };

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      localStorage.setItem('smc_lang', currentLang);
      applyLanguage(currentLang);
    });
  }
  applyLanguage(currentLang);

  // 5. Contact Form Submission Handler (Opens prefilled email or WhatsApp confirmation)
  const contactForm = document.getElementById('smcContactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('serviceArea').value;
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent(`Consulta Legal (${service}) - ${name}`);
      const body = encodeURIComponent(`Nombre: ${name}
Correo: ${email}
Área: ${service}

Consulta:
${message}`);
      window.location.href = `mailto:info@smcpanama.com?cc=dcastro@grupostagg.com&subject=${subject}&body=${body}`;

      if (formFeedback) {
        formFeedback.style.display = 'block';
        formFeedback.textContent = currentLang === 'es'
          ? 'Su cliente de correo se ha abierto para enviar su consulta directamente a nuestro equipo legal.'
          : 'Your email client has opened to send your inquiry directly to our legal team.';
      }
    });
  }
});
