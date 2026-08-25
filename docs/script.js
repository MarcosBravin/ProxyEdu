(() => {
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const element = byId(id);
    if (element) element.textContent = value;
  };
  const setHref = (id, value) => {
    const element = byId(id);
    if (element && isTrustedGitHubUrl(value)) element.href = value;
  };
  const isTrustedGitHubUrl = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && (url.hostname === 'github.com' || url.hostname.endsWith('.github.com'));
    } catch {
      return false;
    }
  };

  const nav = document.querySelector('.main-nav');
  const menu = document.querySelector('.menu-button');
  const setMenu = (open) => {
    if (!menu || !nav) return;
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.textContent = open ? 'Fechar' : 'Menu';
  };

  if (menu && nav) {
    menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menu.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 920) setMenu(false);
    });
  }

  const productSlider = document.querySelector('[data-product-slider]');
  if (productSlider) {
    const slides = [...productSlider.querySelectorAll('.product-slide')];
    const dots = [...productSlider.querySelectorAll('[data-slide-to]')];
    const status = productSlider.querySelector('[data-slider-status]');
    const names = ['Dashboard', 'Monitor em tempo real', 'Estatísticas', 'Atualizações'];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentSlide = 0;
    let autoplayId = null;

    const showSlide = (index, announce = true) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === currentSlide;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
        dot.tabIndex = active ? 0 : -1;
      });
      if (announce && status) status.textContent = `Tela ${currentSlide + 1} de ${slides.length}: ${names[currentSlide]}`;
    };

    const stopAutoplay = () => {
      if (autoplayId) window.clearInterval(autoplayId);
      autoplayId = null;
    };
    const startAutoplay = () => {
      stopAutoplay();
      if (!reduceMotion && !document.hidden) autoplayId = window.setInterval(() => showSlide(currentSlide + 1, false), 5200);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        startAutoplay();
      });
      dot.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const target = event.key === 'Home' ? 0 : event.key === 'End' ? dots.length - 1 : event.key === 'ArrowLeft' ? currentSlide - 1 : currentSlide + 1;
        showSlide(target);
        dots[currentSlide].focus();
        startAutoplay();
      });
    });
    productSlider.addEventListener('mouseenter', stopAutoplay);
    productSlider.addEventListener('mouseleave', startAutoplay);
    productSlider.addEventListener('focusin', stopAutoplay);
    productSlider.addEventListener('focusout', startAutoplay);
    document.addEventListener('visibilitychange', startAutoplay);
    showSlide(0, false);
    startAutoplay();
  }

  document.querySelectorAll('.policy-table-wrap').forEach((wrapper, index) => {
    const hint = document.createElement('p');
    hint.className = 'table-scroll-hint';
    hint.id = `table-scroll-hint-${index + 1}`;
    hint.textContent = 'Role horizontalmente para ver todas as colunas.';
    wrapper.before(hint);
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-describedby', hint.id);
    const sectionTitle = wrapper.closest('section')?.querySelector('h2')?.textContent?.trim();
    wrapper.setAttribute('aria-label', sectionTitle ? `Tabela: ${sectionTitle}` : `Tabela rolável ${index + 1}`);
  });

  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    if (!link.textContent.includes('↗')) link.classList.add('external-link-unmarked');
    const accessibleText = link.textContent.replace(/↗/g, '').replace(/\s+/g, ' ').trim();
    if (!link.getAttribute('aria-label')) link.setAttribute('aria-label', `${accessibleText} — abre em nova guia`);
  });

  const trialForm = byId('trial-form');
  if (trialForm) {
    const serverField = byId('trial-server');
    const suppliedServer = new URLSearchParams(window.location.search).get('server')?.trim() || '';
    if (/^[0-9a-f]{64}$/i.test(suppliedServer)) serverField.value = suppliedServer.toLowerCase();

    trialForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = byId('trial-status');
      const submit = byId('trial-submit');
      status.className = 'trial-status';
      status.textContent = '';
      if (!trialForm.reportValidity()) return;
      submit.disabled = true;
      submit.textContent = 'Enviando…';
      const data = new FormData(trialForm);
      const payload = {
        organizationName: String(data.get('organizationName') || '').trim(),
        contactName: String(data.get('contactName') || '').trim(),
        contactEmail: String(data.get('contactEmail') || '').trim(),
        contactPhone: String(data.get('contactPhone') || '').trim() || null,
        expectedDevices: Number(data.get('expectedDevices')),
        serverInstallationId: String(data.get('serverInstallationId') || '').trim() || null,
        privacyAccepted: data.get('privacyAccepted') === 'on',
        website: String(data.get('website') || '')
      };
      try {
        const response = await fetch('https://pxeapi.bravintech.com/api/public/v1/trial-requests', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload)
        });
        const result = response.headers.get('content-type')?.includes('json') ? await response.json() : null;
        if (!response.ok) throw new Error(result?.message || result?.detail || 'Não foi possível enviar a solicitação agora.');
        trialForm.reset();
        status.className = 'trial-status success';
        status.textContent = `Solicitação recebida com segurança. Protocolo ${result.requestId}. Ela será analisada; se aprovada com o ID do Server confirmado, o Trial será emitido para essa instalação.`;
      } catch (error) {
        status.className = 'trial-status error';
        status.textContent = error.message || 'Não foi possível enviar a solicitação agora.';
      } finally {
        submit.disabled = false;
        submit.textContent = 'Enviar solicitação';
      }
    });
  }

  const SCENARIOS = {
    pesquisa: {
      title: 'Pesquisa orientada',
      description: 'Fontes acadêmicas disponíveis; distrações suspensas durante a atividade.',
      states: ['allowed','allowed','allowed','allowed','allowed','allowed','allowed','offline','allowed','blocked','allowed','offline'],
      online: 10,
      policies: 3,
      primary: ['LIBERADO', 'policy-allow'],
      social: ['BLOQUEADO', 'policy-block'],
      stream: ['SOB REGRA', 'policy-limit']
    },
    avaliacao: {
      title: 'Avaliação em andamento',
      description: 'Somente a plataforma da avaliação e os serviços essenciais permanecem disponíveis.',
      states: ['allowed','allowed','allowed','allowed','allowed','blocked','allowed','allowed','offline','allowed','allowed','allowed'],
      online: 11,
      policies: 5,
      primary: ['SÓ A AVALIAÇÃO', 'policy-limit'],
      social: ['BLOQUEADO', 'policy-block'],
      stream: ['BLOQUEADO', 'policy-block']
    },
    livre: {
      title: 'Laboratório livre',
      description: 'Acesso amplo com a política institucional de segurança ainda ativa.',
      states: ['allowed','allowed','allowed','allowed','allowed','allowed','allowed','allowed','allowed','offline','allowed','allowed'],
      online: 11,
      policies: 1,
      primary: ['LIBERADO', 'policy-allow'],
      social: ['LIBERADO', 'policy-allow'],
      stream: ['LIBERADO', 'policy-allow']
    }
  };

  const scenarioButtons = [...document.querySelectorAll('[data-scenario]')];
  const workstationNodes = [...document.querySelectorAll('.workstation')];
  const applyPolicy = (id, [label, className]) => {
    const element = byId(id);
    if (!element) return;
    element.textContent = label;
    element.className = className;
  };
  const applyScenario = (scenarioName, moveFocus = false) => {
    const scenario = SCENARIOS[scenarioName];
    if (!scenario) return;
    setText('scenario-title', scenario.title);
    setText('scenario-description', scenario.description);
    setText('station-online', scenario.online);
    setText('station-policy', scenario.policies);
    applyPolicy('policy-primary', scenario.primary);
    applyPolicy('policy-social', scenario.social);
    applyPolicy('policy-stream', scenario.stream);
    workstationNodes.forEach((node, index) => {
      const state = scenario.states[index] || 'offline';
      node.className = `workstation ${state}`;
      node.setAttribute('aria-label', `Estação ${node.textContent.trim()}: ${state === 'allowed' ? 'online e liberada' : state === 'blocked' ? 'online com restrição' : 'offline'}`);
    });
    scenarioButtons.forEach((button) => {
      const selected = button.dataset.scenario === scenarioName;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected) {
        byId('scenario-panel')?.setAttribute('aria-labelledby', button.id);
        if (moveFocus) button.focus();
      }
    });
  };

  scenarioButtons.forEach((button, index) => {
    button.addEventListener('click', () => applyScenario(button.dataset.scenario));
    button.addEventListener('keydown', (event) => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      let targetIndex = index;
      if (event.key === 'ArrowLeft') targetIndex = (index - 1 + scenarioButtons.length) % scenarioButtons.length;
      if (event.key === 'ArrowRight') targetIndex = (index + 1) % scenarioButtons.length;
      if (event.key === 'Home') targetIndex = 0;
      if (event.key === 'End') targetIndex = scenarioButtons.length - 1;
      applyScenario(scenarioButtons[targetIndex].dataset.scenario, true);
    });
  });
  if (scenarioButtons.length) applyScenario('pesquisa');

  const sectionLinks = [...document.querySelectorAll('.home-page .main-nav a[href^="#"]')];
  if ('IntersectionObserver' in window && sectionLinks.length) {
    const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      sectionLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-20% 0px -65%', threshold: [0, .25, .6] });
    sections.forEach((section) => observer.observe(section));
  }

  const releaseWidget = byId('release-title');
  if (!releaseWidget) return;

  const API = 'https://api.github.com/repos/MarcosBravin/ProxyEdu/releases/latest';
  const cleanVersion = (tag = '') => tag.startsWith('v') ? tag : `v${tag}`;
  const formatDate = (iso) => {
    if (!iso) return '';
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
      .format(new Date(iso)).replace('.', '').toUpperCase();
  };
  const cleanMarkdown = (value = '') => value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const releaseOverview = (body = '') => {
    const lines = String(body).split(/\r?\n/);
    const overviewIndex = lines.findIndex((line) => /^##\s+(visão geral|resumo)\s*$/i.test(line.trim()));
    if (overviewIndex < 0) return '';
    for (const line of lines.slice(overviewIndex + 1)) {
      const trimmed = line.trim();
      if (/^##\s+/.test(trimmed)) break;
      if (!trimmed || /^[-*]\s+/.test(trimmed)) continue;
      const paragraph = cleanMarkdown(trimmed);
      if (paragraph.length >= 60) return paragraph;
    }
    return '';
  };
  const releaseTestCount = (body = '') => {
    const match = String(body).match(/\b(\d+)\s+testes(?:\s+automatizados)?\s+aprovados\b/i);
    return match ? `${match[1]} testes aprovados` : '';
  };
  const updateStructuredData = (version, downloadUrl) => {
    const metadata = byId('software-metadata');
    if (!metadata) return;
    try {
      const data = JSON.parse(metadata.textContent);
      data.softwareVersion = version.replace(/^v/i, '');
      if (isTrustedGitHubUrl(downloadUrl)) data.downloadUrl = downloadUrl;
      metadata.textContent = JSON.stringify(data);
    } catch { /* mantém o fallback estático válido */ }
  };
  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub API ${response.status}`);
      return response.json();
    })
    .then((release) => {
      if (!release || release.draft || release.prerelease) return;
      const version = cleanVersion(release.tag_name || release.name || '');
      if (!/^v\d{4}\.\d+\.\d+\.\d+$/.test(version)) return;
      const publishedAt = formatDate(release.published_at || release.created_at);
      setHref('release-link', release.html_url);
      const setup = (release.assets || []).find((asset) => /ProxyEdu-Setup-.*\.exe$/i.test(asset.name));
      const targetUrl = setup?.browser_download_url || release.html_url;
      const download = byId('latest-download');
      if (download) {
        if (isTrustedGitHubUrl(targetUrl)) download.href = targetUrl;
        const downloadText = setup ? `Baixar ${version}` : 'Abrir versão estável';
        download.textContent = downloadText;
        download.setAttribute('aria-label', `${downloadText} — abre em nova guia`);
      }
      setText('hero-version', version);
      setText('footer-version', `Release atual: ${version}`);
      if (publishedAt) setText('release-date', publishedAt);
      const summary = releaseOverview(release.body);
      if (summary) setText('release-summary', summary);
      const tests = releaseTestCount(release.body);
      if (tests) setText('release-tests', tests);
      setText('release-source', `Release atual: ${version}${publishedAt ? ` · publicada em ${publishedAt}` : ''}.`);
      updateStructuredData(version, targetUrl);
    })
    .catch(() => setText('release-source', 'Fonte: GitHub Releases · exibindo a cópia local da versão estável.'));
})();
