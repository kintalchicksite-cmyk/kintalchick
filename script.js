/* ==========================================================================
   KINTAL CHICK — INTERAÇÕES, PORTFÓLIO & CONVERSÃO
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5542998172477';

  // Dados dos estudos de caso do portfólio
  const CASE_STUDIES = {
    'jardim-carvalho': {
      tag: 'Residencial · Implantação Completa',
      title: 'Casa das Jabuticabeiras',
      location: 'Jardim Carvalho · Ponta Grossa - PR',
      image: 'assets/hero-paisagismo.jpg',
      alt: 'Jardim residencial contemporâneo com pisadas em travertino e jabuticabeira',
      service: 'Paisagismo & Implantação',
      challenge: 'Integrar a arquitetura horizontal da residência com a área da piscina sem bloquear a vista nem exigir manutenção excessiva no inverno dos Campos Gerais.',
      solution: 'Criamos um eixo orgânico com pisadas em travertino sobre gramado Esmeralda, posicionando uma jabuticabeira adulta como ponto focal e camadas de folhagens tropicais resistentes ao frio.',
      species: 'Jabuticabeira Sabará, Palmeira Imperial, Filodendro Xanadu, Capim-do-Texas e Bromélias.'
    },
    'vila-toscana': {
      tag: 'Residencial · Pátio & Iluminação',
      title: 'Pátio Botânico Noturno',
      location: 'Estrela · Ponta Grossa - PR',
      image: 'assets/servico-paisagismo.jpg',
      alt: 'Pátio residencial com muros em pedra natural e iluminação noturna',
      service: 'Paisagismo & Implantação',
      challenge: 'Valorizar um pátio interno sombreado entre muros altos, trazendo amplitude visual e acolhimento para uso noturno.',
      solution: 'Estruturamos canteiros elevados com pedra natural em tom creme, árvores nativas multicaules e iluminação cênica quente direcionada às copas.',
      species: 'Pitangueira Escultural, Moreia Branca, Aspargo-Pluma, Samambaia-de-Metro e Guaimbê.'
    },
    'condominio-oficinas': {
      tag: 'Poda & Topiaria · Contrato Recorrente',
      title: 'Alameda das Copas Esculpidas',
      location: 'Oficinas · Ponta Grossa - PR',
      image: 'assets/servico-poda.jpg',
      alt: 'Cercas vivas alinhadas e poda ornamental em área residencial',
      service: 'Poda Técnica',
      challenge: 'Cercas vivas antigas haviam perdido a simetria e árvores ornamentais sombreavam excessivamente o gramado central.',
      solution: 'Aplicamos poda de condução e limpeza fisiológica com cortes precisos, alinhamento geométrico das bordaduras e programa quinzenal de nutrição.',
      species: 'Buxinho (Buxus sempervirens), Podocarpo, Acer Japonês e Grama Esmeralda.'
    },
    'sede-corporativa': {
      tag: 'Corporativo & B2B · Fachada Verde',
      title: 'Fachada Verde & Recepção B2B',
      location: 'Centro / Nova Rússia · Ponta Grossa - PR',
      image: 'assets/projeto-corporativo.jpg',
      alt: 'Entrada corporativa com jardim vertical e floreiras em concreto e madeira',
      service: 'Condomínio / Corporativo',
      challenge: 'Conferir autoridade, bem-estar e presença natural imediata à fachada de concreto e vidro com espaço reduzido de solo.',
      solution: 'Executamos jardim vertical natural modular aliado a floreiras arquitetônicas em concreto e madeira nobre com irrigação controlada e manutenção programada.',
      species: 'Costela-de-Adão, Peperômia, Jiboia, Pacová, Clorofito e Pleomele.'
    }
  };

  // ------------------------------------------------------------------------
  // 1. Navbar Scroll & Botão Flutuante WhatsApp
  // ------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const whatsappFloat = document.getElementById('whatsapp-float');

  const handleScroll = () => {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('is-scrolled', y > 24);
    }
    if (whatsappFloat) {
      whatsappFloat.classList.toggle('is-visible', y > 380);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ------------------------------------------------------------------------
  // 2. Menu Mobile Drawer
  // ------------------------------------------------------------------------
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

  // ------------------------------------------------------------------------
  // 3. Scroll Reveal Animations (IntersectionObserver)
  // ------------------------------------------------------------------------
  const revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add('is-revealed');
            }, delay);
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

  // ------------------------------------------------------------------------
  // 4. Filtro de Portfólio
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-pill');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 5. Modal de Ficha Técnica do Portfólio
  // ------------------------------------------------------------------------
  const caseModal = document.getElementById('case-modal');
  const modalImg = document.getElementById('case-modal-img');
  const modalTag = document.getElementById('case-modal-tag');
  const modalTitle = document.getElementById('case-modal-title');
  const modalLocation = document.getElementById('case-modal-location');
  const modalChallenge = document.getElementById('case-modal-challenge');
  const modalSolution = document.getElementById('case-modal-solution');
  const modalSpecies = document.getElementById('case-modal-species');
  const modalCta = document.getElementById('case-modal-cta');

  let activeCaseService = 'Paisagismo & Implantação';

  const openCaseModal = (id) => {
    const data = CASE_STUDIES[id];
    if (!data || !caseModal) return;

    modalImg.src = data.image;
    modalImg.alt = data.alt;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalLocation.textContent = data.location;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;
    modalSpecies.textContent = data.species;
    activeCaseService = data.service;

    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeCaseModal = () => {
    if (!caseModal) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(btn.dataset.openCase));
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeCaseModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && caseModal && !caseModal.hidden) {
      closeCaseModal();
    }
  });

  if (modalCta) {
    modalCta.addEventListener('click', () => {
      closeCaseModal();
      selectServiceAndScroll(activeCaseService);
    });
  }

  // ------------------------------------------------------------------------
  // 6. Acordeão FAQ
  // ------------------------------------------------------------------------
  const faqTriggers = document.querySelectorAll('.faq-item__trigger');

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      // Fecha outros itens para manter leitura editorial limpa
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

  // ------------------------------------------------------------------------
  // 7. Chips de Serviço & Integração com Cards -> Formulário WhatsApp
  // ------------------------------------------------------------------------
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

  // ------------------------------------------------------------------------
  // 8. Submissão do Briefing -> WhatsApp + Confirmação
  // ------------------------------------------------------------------------
  const quoteForm = document.getElementById('quote-form');
  const quoteSuccess = document.getElementById('quote-success');
  const quotePreview = document.getElementById('quote-preview');
  const whatsappDirectLink = document.getElementById('whatsapp-direct-link');
  const copyBriefingBtn = document.getElementById('copy-briefing-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const formError = document.getElementById('form-error');

  let lastGeneratedMessage = '';

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const bairro = document.getElementById('bairro').value.trim();
      const tipoImovel = document.getElementById('tipo-imovel').value;
      const metragem = document.getElementById('metragem').value;
      const detalhes = document.getElementById('detalhes').value.trim();

      const selectedServices = Array.from(
        document.querySelectorAll('#service-chips .chip.is-selected')
      ).map((c) => c.dataset.value);

      if (!nome || !bairro) {
        formError.textContent = 'Por favor, informe seu nome e o bairro ou condomínio para agendarmos sua avaliação.';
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
        'Olá, equipe *Kintal Chick*! Gostaria de solicitar uma avaliação/orçamento pelo site:',
        '',
        `*Nome:* ${nome}`,
        `*Local (Ponta Grossa/Região):* ${bairro}`,
        `*Tipo de espaço:* ${tipoImovel}`,
        `*Porte aproximado:* ${metragem}`,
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

  if (copyBriefingBtn) {
    copyBriefingBtn.addEventListener('click', async () => {
      if (!lastGeneratedMessage) return;
      try {
        await navigator.clipboard.writeText(lastGeneratedMessage);
        copyBriefingBtn.textContent = 'Mensagem Copiada ✓';
        setTimeout(() => {
          copyBriefingBtn.textContent = 'Copiar Mensagem';
        }, 2500);
      } catch {
        copyBriefingBtn.textContent = 'Selecione e copie acima';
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
