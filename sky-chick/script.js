(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5542998172477';

  /* Navbar e botão flutuante */
  const navbar = document.getElementById('navbar');
  const whatsappFloat = document.getElementById('whatsapp-float');

  const handleScroll = () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('is-scrolled', y > 24);
    if (whatsappFloat) whatsappFloat.classList.toggle('is-visible', y > 380);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* Menu mobile */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  /* Animação de entrada */
  const revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-revealed'));
  }

  /* Acordeão de dúvidas */
  const faqTriggers = document.querySelectorAll('.faq-item__trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          if (other.nextElementSibling) {
            other.nextElementSibling.style.maxHeight = null;
          }
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.style.maxHeight = !expanded ? `${panel.scrollHeight}px` : null;
      }
    });
  });

  /* Seleção de serviços e envio pelo WhatsApp */
  const serviceChips = document.querySelectorAll('#service-chips .chip');

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('is-selected');
    });
  });

  function selectServiceAndScroll(serviceName) {
    serviceChips.forEach((chip) => {
      const isMatch = chip.dataset.value === serviceName;
      chip.classList.toggle('is-selected', isMatch);
    });

    const formSection = document.getElementById('orcamento');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      const nomeInput = document.getElementById('nome');
      if (nomeInput) {
        setTimeout(() => nomeInput.focus({ preventScroll: true }), 550);
      }
    }
  }

  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectServiceAndScroll(btn.dataset.selectService);
    });
  });

  const quoteForm = document.getElementById('quote-form');
  const quoteSuccess = document.getElementById('quote-success');
  const quotePreview = document.getElementById('quote-preview');
  const whatsappDirectLink = document.getElementById('whatsapp-direct-link');
  const copyMessageBtn = document.getElementById('copy-message-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const formError = document.getElementById('form-error');

  let lastGeneratedMessage = '';

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const local = document.getElementById('local').value.trim();
      const tipoImovel = document.getElementById('tipo-imovel').value;
      const altura = document.getElementById('altura').value;
      const detalhes = document.getElementById('detalhes').value.trim();

      const selectedServices = Array.from(
        document.querySelectorAll('#service-chips .chip.is-selected')
      ).map((c) => c.dataset.value);

      if (!nome || !local) {
        formError.textContent = 'Por favor, informe seu nome e o bairro ou cidade para avaliarmos o local.';
        formError.hidden = false;
        return;
      }

      if (selectedServices.length === 0) {
        formError.textContent = 'Selecione pelo menos um serviço de interesse.';
        formError.hidden = false;
        return;
      }

      formError.hidden = true;

      const lines = [
        'Olá, equipe *Sky Chick*! Gostaria de solicitar um orçamento pelo site:',
        '',
        `*Nome:* ${nome}`,
        `*Local (Ponta Grossa/Região):* ${local}`,
        `*Tipo de imóvel:* ${tipoImovel}`,
        `*Altura aproximada:* ${altura}`,
        `*Serviço(s):* ${selectedServices.join(', ')}`
      ];

      if (detalhes) {
        lines.push(`*Detalhes:* ${detalhes}`);
      }

      lastGeneratedMessage = lines.join('\n');
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastGeneratedMessage)}`;

      if (quotePreview) quotePreview.textContent = lastGeneratedMessage;
      if (whatsappDirectLink) whatsappDirectLink.href = waUrl;

      quoteForm.hidden = true;
      quoteSuccess.hidden = false;

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (copyMessageBtn) {
    copyMessageBtn.addEventListener('click', async () => {
      if (!lastGeneratedMessage) return;
      try {
        await navigator.clipboard.writeText(lastGeneratedMessage);
        copyMessageBtn.textContent = 'Mensagem Copiada ✓';
        setTimeout(() => {
          copyMessageBtn.textContent = 'Copiar Mensagem';
        }, 2500);
      } catch {
        copyMessageBtn.textContent = 'Selecione e copie acima';
      }
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      quoteSuccess.hidden = true;
      quoteForm.hidden = false;
    });
  }
})();
