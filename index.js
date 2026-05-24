document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. FIXED HEADER & MOBILE NAVIGATION
  // ==========================================
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    trackActiveScroll();
  });

  // Mobile menu toggle click
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Track active navigation link on scroll
  const sections = document.querySelectorAll('section');
  function trackActiveScroll() {
    let current = '';
    const scrollPos = window.scrollY + 120; // Offset for header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // ==========================================
  // 2. INTERACTIVE DEMO SIMULATOR
  // ==========================================
  const assetButtons = document.querySelectorAll('.asset-card-btn');
  const simLogList = document.getElementById('sim-log-list');
  const reportWorksList = document.getElementById('report-works-list');
  const reportOverviewParagraph = document.getElementById('report-overview-paragraph');
  const statusBox = document.getElementById('sim-status-box');
  const statusText = document.getElementById('sim-status-text');
  const aiGlowTag = document.getElementById('ai-glow-tag');

  // Simulator State Database
  const assetTypes = {
    social: {
      icon: 'fa-share-nodes',
      title: 'Social Media Ad Campaign',
      color: '#00F2FE',
      desc: 'Designed and optimized 4 social feed banners emphasizing dynamic spacing, cohesive branding, and high contrast typography.'
    },
    flyer: {
      icon: 'fa-file-invoice',
      title: 'Promotional Sales Flyer',
      color: '#2EC4B6',
      desc: 'Created double-sided product highlight sheets. Leveraged structured visual hierarchy and geometric grid layouts to improve scan readability.'
    },
    banner: {
      icon: 'fa-image',
      title: 'Web Event Header',
      color: '#7B2CBF',
      desc: 'Crafted high-fidelity dynamic landscape banner assets for homepage landing slots, matching strict responsive scale specifications.'
    },
    sign: {
      icon: 'fa-door-open',
      title: 'Outdoor Cafe Door Sign',
      color: '#FFBD2E',
      desc: 'Rendered stylized commercial window signages using rustic retro typographic vector blocks to enhance local foot traffic conversion.'
    }
  };

  // Mock initial logged database state
  let loggedAssets = [
    { type: 'social', timestamp: 'May 12, 10:15 AM' },
    { type: 'banner', timestamp: 'May 18, 02:40 PM' }
  ];

  // Initialize Demo Dashboard UI
  function renderSimulator() {
    simLogList.innerHTML = '';
    reportWorksList.innerHTML = '';

    // Loop through logged database state
    loggedAssets.forEach((item, index) => {
      const details = assetTypes[item.type];
      
      // Render left logger timeline
      const logEl = document.createElement('div');
      logEl.className = 'log-item';
      logEl.innerHTML = `
        <div class="log-item-info">
          <div class="log-item-thumb" style="background: ${details.color}">
            <i class="fa-solid ${details.icon}" style="color: #0A0A18;"></i>
          </div>
          <div class="log-item-text">
            <span class="log-item-name">${details.title}</span>
            <span class="log-item-date">${item.timestamp}</span>
          </div>
        </div>
        <div class="log-item-action" data-index="${index}"><i class="fa-solid fa-trash"></i></div>
      `;
      simLogList.appendChild(logEl);

      // Render right PDF report output
      const workEl = document.createElement('div');
      workEl.className = 'report-work-card';
      workEl.innerHTML = `
        <div class="report-work-img" style="background: ${details.color}22; border-color: ${details.color}44;">
          <i class="fa-solid ${details.icon}" style="font-size: 1.25rem; color: ${details.color};"></i>
        </div>
        <div class="report-work-info">
          <div class="report-work-title" style="color: #1A1A2E;">${details.title}</div>
          <div class="report-work-desc" id="desc-text-${index}">${details.desc}</div>
        </div>
      `;
      reportWorksList.appendChild(workEl);
    });

    // Dynamically write Value Executive Summary based on count
    updateExecutiveSummary();

    // Attach click listeners to trash buttons inside simulator logger
    const trashButtons = document.querySelectorAll('.log-item-action');
    trashButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-index'));
        loggedAssets.splice(idx, 1);
        renderSimulator();
      });
    });
  }

  // Update Executive Summary Paragraph dynamically
  function updateExecutiveSummary() {
    const totalCount = loggedAssets.length;
    if (totalCount === 0) {
      reportOverviewParagraph.textContent = "No creative assets logged for this period. Click logging assets in the left dashboard to generate a client-facing performance brief.";
    } else {
      const typeSummary = loggedAssets.map(item => assetTypes[item.type].title.split(' ')[0]).join(', ');
      reportOverviewParagraph.textContent = `During May 2026, we successfully deployed ${totalCount} strategic design asset deliverables (${typeSummary}). Formatted with balanced geometric weights and clear color focus, these assets expand Acme Corp's local visual branding footprint and directly enhance client trust.`;
    }
  }

  // Typewriter animation effect
  function typeWriterEffect(elementId, text, speed = 8) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.textContent = '';
    let i = 0;
    
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  // Logging work click handler
  assetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-asset');
      
      // Update button active state styling
      assetButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Trigger "AI processing" simulation
      statusBox.style.display = 'flex';
      aiGlowTag.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Writing Copy...`;
      
      const processStages = [
        'Formatting layout constraints...',
        'Analyzing aesthetic hierarchy...',
        'Synthesizing professional descriptions...'
      ];
      let stageIdx = 0;
      statusText.textContent = processStages[stageIdx];

      const stageInterval = setInterval(() => {
        stageIdx++;
        if (stageIdx < processStages.length) {
          statusText.textContent = processStages[stageIdx];
        }
      }, 350);

      // Complete process simulation after 1.1s
      setTimeout(() => {
        clearInterval(stageInterval);
        statusBox.style.display = 'none';
        aiGlowTag.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> AI Formatted`;

        // Format timestamps
        const timeNow = new Date();
        const timeString = `May ${timeNow.getDate()}, ` + timeNow.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Push new asset state
        loggedAssets.push({ type: type, timestamp: timeString });
        renderSimulator();

        // Trigger typewriter on the newly appended element (the last element in the array)
        const newIndex = loggedAssets.length - 1;
        const targetDesc = assetTypes[type].desc;
        typeWriterEffect(`desc-text-${newIndex}`, targetDesc, 10);

      }, 1100);
    });
  });

  // Render initial seed simulator
  renderSimulator();


  // ==========================================
  // 3. WHO IT'S FOR TABS INTERACTION
  // ==========================================
  const showcaseTabs = document.querySelectorAll('.showcase-tab-btn');
  const showcasePanels = document.querySelectorAll('.showcase-content-panel');

  showcaseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');

      // Switch active tab styling
      showcaseTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Switch active display panel
      showcasePanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.getAttribute('id') === `tab-${targetTab}`) {
          panel.classList.add('active');
        }
      });
    });
  });


  // ==========================================
  // 4. BILLING PERIOD PRICING TOGGLE
  // ==========================================
  const billingToggleBtn = document.getElementById('billing-toggle-btn');
  const labelMonthly = document.getElementById('billing-monthly');
  const labelYearly = document.getElementById('billing-yearly');
  
  const priceFree = document.getElementById('price-free');
  const pricePro = document.getElementById('price-pro');
  const priceAgency = document.getElementById('price-agency');

  let isYearly = false;

  function toggleBilling() {
    isYearly = !isYearly;
    
    // Toggle active state classes
    billingToggleBtn.classList.toggle('active', isYearly);
    labelMonthly.classList.toggle('active', !isYearly);
    labelYearly.classList.toggle('active', isYearly);

    // Update tier pricing amounts
    if (isYearly) {
      // 20% discount (29 * 0.8 = 23.20, 79 * 0.8 = 63.20)
      animatePrice(priceFree, 0);
      animatePrice(pricePro, 23);
      animatePrice(priceAgency, 63);
    } else {
      animatePrice(priceFree, 0);
      animatePrice(pricePro, 29);
      animatePrice(priceAgency, 79);
    }
  }

  // Price change animation transition counter
  function animatePrice(element, targetValue) {
    const duration = 250;
    const startValue = parseInt(element.textContent);
    const range = targetValue - startValue;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime >= duration) {
        element.textContent = targetValue;
      } else {
        const progress = elapsedTime / duration;
        const currentVal = Math.round(startValue + (range * progress));
        element.textContent = currentVal;
        requestAnimationFrame(updateCounter);
      }
    }
    requestAnimationFrame(updateCounter);
  }

  billingToggleBtn.addEventListener('click', toggleBilling);
  labelMonthly.addEventListener('click', () => { if (isYearly) toggleBilling(); });
  labelYearly.addEventListener('click', () => { if (!isYearly) toggleBilling(); });


  // ==========================================
  // 5. FAQ ACCORDION TRANSITION
  // ==========================================
  const faqButtons = document.querySelectorAll('.faq-question-btn');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const faqAnswer = btn.nextElementSibling;
      const isAlreadyActive = faqItem.classList.contains('active');

      // Collapse other active accordion items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          item.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
          item.querySelector('.faq-answer').style.maxHeight = '0';
        }
      });

      // Toggle current panel
      if (isAlreadyActive) {
        faqItem.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        faqAnswer.style.maxHeight = '0';
      } else {
        faqItem.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
      }
    });
  });


  // ==========================================
  // 6. EARLY ACCESS & NEWSLETTER FORMS
  // ==========================================
  
  // Helper validating email structure
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // Early Access Form Submission
  const earlySubmit = document.getElementById('btn-submit-early');
  const earlyEmail = document.getElementById('early-email');
  const earlyNotification = document.getElementById('email-form-notif');

  earlySubmit.addEventListener('click', (e) => {
    e.preventDefault();
    const emailVal = earlyEmail.value.trim();

    if (!emailVal) {
      showNotification(earlyNotification, 'Please enter a business email address.', 'error');
      return;
    }

    if (!validateEmail(emailVal)) {
      showNotification(earlyNotification, 'Please provide a valid business email address.', 'error');
      return;
    }

    // Simulate database post
    earlySubmit.disabled = true;
    earlySubmit.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...`;

    setTimeout(() => {
      earlySubmit.disabled = false;
      earlySubmit.innerHTML = 'Join Early Access';
      earlyEmail.value = '';
      showNotification(
        earlyNotification, 
        '🚀 Success! You\'ve been added to the early access priority list. Keep an eye on your inbox!', 
        'success'
      );
    }, 1200);
  });

  // Footer Newsletter Form Submission
  const newsSubmit = document.getElementById('btn-submit-newsletter');
  const newsEmail = document.getElementById('newsletter-email');
  const newsNotification = document.getElementById('newsletter-notif');

  newsSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    const emailVal = newsEmail.value.trim();

    if (!emailVal || !validateEmail(emailVal)) {
      showNotification(newsNotification, 'Please enter a valid email address.', 'error');
      return;
    }

    newsSubmit.disabled = true;
    newsSubmit.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i>`;

    setTimeout(() => {
      newsSubmit.disabled = false;
      newsSubmit.innerHTML = `<i class="fa-solid fa-arrow-right"></i>`;
      newsEmail.value = '';
      showNotification(newsNotification, 'Subscribed successfully! ✉️', 'success');
    }, 1000);
  });

  // Render notification messages
  function showNotification(element, message, type) {
    element.textContent = message;
    element.className = 'form-notification'; // Reset classes
    
    if (type === 'success') {
      element.classList.add('success');
    } else if (type === 'error') {
      element.classList.add('error');
    }

    // Auto fadeout after 6 seconds
    setTimeout(() => {
      element.className = 'form-notification';
      element.textContent = '';
    }, 6000);
  }

});
