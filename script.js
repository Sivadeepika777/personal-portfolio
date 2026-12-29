/**
 * Sivadeepika M — Pure Vanilla JavaScript Portfolio Interactions
 * Handles:
 *  - Dark / Light mode toggle with localStorage persistence
 *  - Sticky header styling & responsive mobile hamburger menu
 *  - Active navigation link scrollspy (IntersectionObserver)
 *  - Typing animation for hero roles (respects prefers-reduced-motion)
 *  - Compositor-only scroll reveal animations
 *  - Project category filtering & project detail modal
 *  - Honest GitHub repository placeholder notice
 *  - Printable & downloadable resume modal (.txt + PDF print)
 *  - Client-side contact form validation (no fake delivery) + mailto/copy helpers
 *  - Back-to-top button & resilient image fallback handling
 */

(function () {
  'use strict';

  var THEME_KEY = 'sm-portfolio-theme';
  var EMAIL_ADDRESS = 'deepikamuthukumar777@gmail.com';
  var PHONE_DISPLAY = '7010390647';
  var GITHUB_URL = 'https://github.com/Sivadeepika777';
  var LINKEDIN_URL = 'https://linkedin.com/in/sivadeepika-m-480b613a9';

  var TYPING_PHRASES = [
    'Artificial Intelligence & Data Science Student',
    'Aspiring AI & Software Engineer',
    'Full-Stack & Data Analytics Enthusiast',
  ];

  var PROJECTS_DATA = {
    'smart-study-ai-mate': {
      index: '01',
      title: 'Smart Study AI Mate',
      category: 'AI & ML',
      description:
        'An AI-powered learning platform that helps students understand study materials, summarize PDFs, generate quizzes, plan studies and interact with an AI tutor.',
      highlights: [
        'Summarizes dense PDF notes into clear, digestible concepts',
        'Generates practice quizzes and structured study plans',
        'Provides interactive Q&A assistance through an AI tutor workflow',
      ],
      technologies: ['AI', 'Python', 'Google AI Studio'],
      image: './assets/images/project_smart_study.jpg',
      imageAlt: 'Translucent stacked frosted glass sheets representing organized study documents',
      githubUrl: null,
    },
    'signbridge-offline-assist': {
      index: '02',
      title: 'SignBridge Offline Assist',
      category: 'AI & ML',
      description:
        'An AI-based sign language assistance project designed to support communication through sign language recognition.',
      highlights: [
        'Explores computer vision pipelines for recognizing sign gestures',
        'Focused on accessible, assistive communication support',
        'Designed with offline-capable assistance in mind',
      ],
      technologies: ['Python', 'AI', 'Computer Vision'],
      image: './assets/images/project_signbridge.jpg',
      imageAlt: 'Glass hand sculpture traced with subtle geometric wireframe nodes',
      githubUrl: null,
    },
    'student-management-system': {
      index: '03',
      title: 'Student Management System',
      category: 'Web & Full Stack',
      description:
        'A system designed to manage student information, academic records and student-related activities efficiently.',
      highlights: [
        'Centralizes student profiles and academic record tracking',
        'Structured relational storage using MySQL schema design',
        'Clean web-based interface built with HTML, CSS, and JavaScript',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      image: './assets/images/project_student_mgmt.jpg',
      imageAlt: 'Modular dark glass archive grid lit softly with blue and violet accents',
      githubUrl: null,
    },
    'natural-language-to-sql': {
      index: '04',
      title: 'Natural Language to SQL',
      category: 'AI & ML',
      description:
        'An application that converts natural language questions into SQL queries to simplify database interaction.',
      highlights: [
        'Bridges everyday English questions with structured SQL queries',
        'Lowers the barrier to exploring relational datasets',
        'Pairs Python orchestration with AI-driven query generation',
      ],
      technologies: ['Python', 'AI', 'SQL'],
      image: './assets/images/project_nl_sql.jpg',
      imageAlt: 'Translucent prism ribbon transforming into aligned blue crystalline blocks',
      githubUrl: null,
    },
    'security-scanner': {
      index: '05',
      title: 'One Click Pre-deployment Security Scanner',
      category: 'Security & Systems',
      description:
        'A security-focused project designed to identify potential application vulnerabilities before deployment.',
      highlights: [
        'Screens codebases and configurations ahead of release',
        'Highlights common risk areas so issues can be addressed early',
        'Built in Python with a focus on streamlined security analysis',
      ],
      technologies: ['Python', 'Security Analysis'],
      image: './assets/images/project_security_scanner.jpg',
      imageAlt: 'Obsidian glass cube prism intersected by a fine sapphire optical scan line',
      githubUrl: null,
    },
    'civic-issue-reporting': {
      index: '06',
      title: 'Crowdsourced Civic Issue Reporting System',
      category: 'Web & Full Stack',
      description:
        'A platform that enables citizens to report civic issues with photos and location details and supports issue tracking and officer communication.',
      highlights: [
        'Supports photo attachments and location details per report',
        'Enables structured issue tracking from submission to resolution',
        'Facilitates clearer communication between citizens and officers',
      ],
      technologies: ['Flutter', 'FastAPI', 'SQLite'],
      customArtwork: 'civic',
      imageAlt: 'Architectural geometric city grid with illuminated location beacon representing civic reporting',
      githubUrl: null,
    },
  };

  var RESUME_PLAIN_TEXT = [
    'SIVADEEPIKA M',
    'Artificial Intelligence & Data Science Student | Aspiring AI & Software Engineer',
    'Email: ' + EMAIL_ADDRESS,
    'Mobile: ' + PHONE_DISPLAY,
    'GitHub: ' + GITHUB_URL,
    'LinkedIn: ' + LINKEDIN_URL,
    '',
    'SUMMARY',
    'Passionate about Artificial Intelligence, Software Development and Data Analytics. I enjoy building innovative solutions, exploring emerging technologies and developing real-world applications.',
    '',
    'EDUCATION',
    '- B.Tech Artificial Intelligence and Data Science | VSB Engineering College, Karur | CGPA: 8.4',
    '- Higher Secondary (HSC) | Vivekananda Vidyalaya Matric Higher Secondary School | Percentage: 93%',
    '- SSLC | Punitha Amala Matric Higher Secondary School | Percentage: 91%',
    '',
    'TECHNICAL SKILLS',
    '- Programming: C, Python, Java',
    '- Web Development: HTML, CSS, JavaScript',
    '- Database: MySQL, MySQL Workbench, MongoDB',
    '- Core Concepts: Data Structures and Algorithms, Object-Oriented Programming, Artificial Intelligence, Data Analytics',
    '',
    'PROJECTS',
    '- Smart Study AI Mate (AI, Python, Google AI Studio): An AI-powered learning platform that helps students understand study materials, summarize PDFs, generate quizzes, plan studies and interact with an AI tutor.',
    '- SignBridge Offline Assist (Python, AI, Computer Vision): An AI-based sign language assistance project designed to support communication through sign language recognition.',
    '- Student Management System (HTML, CSS, JavaScript, MySQL): A system designed to manage student information, academic records and student-related activities efficiently.',
    '- Natural Language to SQL (Python, AI, SQL): An application that converts natural language questions into SQL queries to simplify database interaction.',
    '- One Click Pre-deployment Security Scanner (Python, Security Analysis): A security-focused project designed to identify potential application vulnerabilities before deployment.',
    '- Crowdsourced Civic Issue Reporting System (Flutter, FastAPI, SQLite): A platform that enables citizens to report civic issues with photos and location details and supports issue tracking and officer communication.',
    '',
    'INTERNSHIPS & EXPERIENCE',
    '- Livestream Technologies — Generative AI Internship',
    '- Brainly Technologies — AI Intern',
    '- Pega — Pega National Internship',
    '- Codomax — Internship',
    '',
    'CERTIFICATIONS & SIMULATIONS',
    '- Infosys — Java Foundation',
    '- Infosys — Python Foundations',
    '- Infosys — Machine Learning Foundation',
    '- HCL GUVI — Build and Deploy AI Apps with Google AI Studio',
    '- Oracle — Agentic AI',
    '- NPTEL — Data Structures and Algorithms Using Java (Score: 79%)',
    '- Deloitte — Data Analyst Job Simulation',
    '- MongoDB — MongoDB Core and Overview',
    '',
    'HACKATHONS',
    '- Adobe Hackathon',
    '- Niral Hackathon',
    '- HackGap Hackathon',
    '- Clone Hackathon',
    '- Build Setu Hackathon',
    '',
    'COMPETITIONS & TECHNICAL CHALLENGES',
    '- Tata Imagination Challenge',
    '- Capgemini Brand Quest',
    '- Tata Crucible',
  ].join('\n');

  /* --------------------------------------------------------------------------
     1. Footer Year
     -------------------------------------------------------------------------- */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     2. Dark / Light Theme Toggle
     -------------------------------------------------------------------------- */
  var themeToggle = document.getElementById('theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(mode) {
    var root = document.documentElement;
    if (mode === 'light') {
      root.classList.remove('dark');
      if (themeToggle) {
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        themeToggle.setAttribute('title', 'Switch to dark mode');
      }
      if (metaTheme) metaTheme.setAttribute('content', '#F6F7FB');
    } else {
      root.classList.add('dark');
      if (themeToggle) {
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
        themeToggle.setAttribute('title', 'Switch to light mode');
      }
      if (metaTheme) metaTheme.setAttribute('content', '#07080F');
    }
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch (e) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  applyTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* --------------------------------------------------------------------------
     3. Sticky Header, Mobile Menu & Back-To-Top Button
     -------------------------------------------------------------------------- */
  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-navigation');
  var iconMenuOpen = document.getElementById('icon-menu-open');
  var iconMenuClose = document.getElementById('icon-menu-close');
  var backToTop = document.getElementById('back-to-top');

  function setMenuOpen(open) {
    if (!mobileNav || !menuToggle || !header) return;
    mobileNav.classList.toggle('is-open', open);
    header.classList.toggle('is-menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (iconMenuOpen && iconMenuClose) {
      iconMenuOpen.hidden = open;
      iconMenuClose.hidden = !open;
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileNav && mobileNav.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link, .brand-mark').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 18);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     4. Active Navigation Highlighting (Scrollspy)
     -------------------------------------------------------------------------- */
  var navLinks = Array.from(document.querySelectorAll('[data-nav-target]'));
  var sectionIds = Array.from(
    new Set(
      navLinks
        .map(function (link) {
          return link.getAttribute('data-nav-target');
        })
        .filter(Boolean)
    )
  );

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('data-nav-target') === id;
      link.classList.toggle('is-active', isActive);
      if (link.classList.contains('nav-link')) {
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    });
  }

  if ('IntersectionObserver' in window && sectionIds.length > 0) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });
        if (visible[0] && visible[0].target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-24% 0px -58% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spyObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     5. Hero Typing Animation
     -------------------------------------------------------------------------- */
  var typingEl = document.getElementById('typing-text');
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typingEl && !prefersReducedMotion) {
    var phraseIdx = 0;
    var currentText = TYPING_PHRASES[0];
    var isDeleting = false;

    function tickTyping() {
      var target = TYPING_PHRASES[phraseIdx % TYPING_PHRASES.length];
      var delay = isDeleting ? 34 : 58;

      if (!isDeleting && currentText === target) {
        isDeleting = true;
        delay = 2200;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % TYPING_PHRASES.length;
        delay = 360;
      } else if (!isDeleting) {
        currentText = target.slice(0, currentText.length + 1);
      } else {
        currentText = target.slice(0, currentText.length - 1);
      }

      typingEl.textContent = currentText;
      window.setTimeout(tickTyping, delay);
    }

    window.setTimeout(tickTyping, 1600);
  }

  /* --------------------------------------------------------------------------
     6. Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  var revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if (revealNodes.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      revealNodes.forEach(function (node) {
        revealObserver.observe(node);
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Resilient Image Error Fallbacks
     -------------------------------------------------------------------------- */
  document.querySelectorAll('img[data-fallback-title]').forEach(function (img) {
    img.addEventListener('error', function () {
      var title = img.getAttribute('data-fallback-title') || 'Portfolio Visual';
      var subtitle = img.getAttribute('data-fallback-subtitle') || '';
      var fallback = document.createElement('div');
      fallback.className = 'image-fallback';

      var heading = document.createElement('strong');
      heading.textContent = title;
      fallback.appendChild(heading);

      if (subtitle) {
        var sub = document.createElement('span');
        sub.textContent = subtitle;
        fallback.appendChild(sub);
      }

      if (img.parentNode) {
        img.parentNode.replaceChild(fallback, img);
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. Project Category Filters & Repository Placeholder Notice
     -------------------------------------------------------------------------- */
  var filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  var projectCards = Array.from(document.querySelectorAll('.project-card'));
  var repoNotice = document.getElementById('repo-notice');
  var repoNoticeName = document.getElementById('repo-notice-project');
  var repoNoticeDismiss = document.getElementById('repo-notice-dismiss');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var selected = button.getAttribute('data-filter') || 'All';

      filterButtons.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach(function (card) {
        var category = card.getAttribute('data-category');
        var show = selected === 'All' || category === selected;
        card.hidden = !show;
      });
    });
  });

  document.querySelectorAll('[data-github-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var projectId = btn.getAttribute('data-github-project');
      var project = projectId ? PROJECTS_DATA[projectId] : null;
      if (!project) return;

      if (project.githubUrl) {
        window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if (repoNotice && repoNoticeName) {
        repoNoticeName.textContent = project.title;
        repoNotice.hidden = false;
        repoNotice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  if (repoNoticeDismiss && repoNotice) {
    repoNoticeDismiss.addEventListener('click', function () {
      repoNotice.hidden = true;
    });
  }

  /* --------------------------------------------------------------------------
     9. Project Detail Modal
     -------------------------------------------------------------------------- */
  var projectModal = document.getElementById('project-modal');
  var projectModalMedia = document.getElementById('project-modal-media');
  var projectModalIndex = document.getElementById('project-modal-index');
  var projectModalCategory = document.getElementById('project-modal-category');
  var projectModalTitle = document.getElementById('project-modal-title');
  var projectModalDesc = document.getElementById('project-modal-desc');
  var projectModalHighlights = document.getElementById('project-modal-highlights');
  var projectModalTech = document.getElementById('project-modal-tech');
  var projectModalRepo = document.getElementById('project-modal-repo');
  var projectModalClose = document.getElementById('project-modal-close');
  var civicTemplate = document.getElementById('civic-artwork-template');

  function openProjectModal(projectId) {
    var project = PROJECTS_DATA[projectId];
    if (!project || !projectModal) return;

    if (projectModalMedia) {
      projectModalMedia.innerHTML = '';
      if (project.customArtwork === 'civic' && civicTemplate && 'content' in civicTemplate) {
        projectModalMedia.appendChild(civicTemplate.content.cloneNode(true));
      } else if (project.image) {
        var img = document.createElement('img');
        img.src = project.image;
        img.alt = project.imageAlt;
        img.referrerPolicy = 'no-referrer';
        img.addEventListener('error', function () {
          var fallback = document.createElement('div');
          fallback.className = 'image-fallback';
          var strong = document.createElement('strong');
          strong.textContent = project.title;
          fallback.appendChild(strong);
          projectModalMedia.innerHTML = '';
          projectModalMedia.appendChild(fallback);
        });
        projectModalMedia.appendChild(img);
      }
    }

    if (projectModalIndex) projectModalIndex.textContent = project.index;
    if (projectModalCategory) projectModalCategory.textContent = project.category;
    if (projectModalTitle) projectModalTitle.textContent = project.title;
    if (projectModalDesc) projectModalDesc.textContent = project.description;
    if (projectModalTech) projectModalTech.textContent = project.technologies.join(' · ');

    if (projectModalHighlights) {
      projectModalHighlights.innerHTML = '';
      project.highlights.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        projectModalHighlights.appendChild(li);
      });
    }

    if (projectModalRepo) {
      if (project.githubUrl) {
        projectModalRepo.innerHTML = '';
        var link = document.createElement('a');
        link.href = project.githubUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'gradient-cta';
        link.textContent = 'Open Repository';
        projectModalRepo.appendChild(link);
      } else {
        projectModalRepo.textContent =
          'Repository link placeholder — add your actual GitHub URL once published.';
      }
    }

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-project]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var id = trigger.getAttribute('data-open-project');
      if (id) openProjectModal(id);
    });
  });

  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', function (event) {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  /* --------------------------------------------------------------------------
     10. Resume Preview Modal (Save as PDF & Download .txt)
     -------------------------------------------------------------------------- */
  var resumeOpenBtn = document.getElementById('open-resume-btn');
  var resumeModal = document.getElementById('resume-modal');
  var resumeCloseBtn = document.getElementById('resume-modal-close');
  var resumePrintBtn = document.getElementById('resume-print-btn');
  var resumeDownloadBtn = document.getElementById('resume-download-btn');

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (resumeOpenBtn) resumeOpenBtn.addEventListener('click', openResumeModal);
  if (resumeCloseBtn) resumeCloseBtn.addEventListener('click', closeResumeModal);
  if (resumeModal) {
    resumeModal.addEventListener('click', function (event) {
      if (event.target === resumeModal) closeResumeModal();
    });
  }

  if (resumePrintBtn) {
    resumePrintBtn.addEventListener('click', function () {
      window.print();
    });
  }

  if (resumeDownloadBtn) {
    resumeDownloadBtn.addEventListener('click', function () {
      var blob = new Blob([RESUME_PLAIN_TEXT], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'Sivadeepika_M_Resume.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  /* --------------------------------------------------------------------------
     11. Contact Form Validation (Honest — Never Fakes Delivery)
     -------------------------------------------------------------------------- */
  var contactForm = document.getElementById('contact-form');
  var nameInput = document.getElementById('contact-name');
  var emailInput = document.getElementById('contact-email');
  var subjectInput = document.getElementById('contact-subject');
  var messageInput = document.getElementById('contact-message');
  var statusBox = document.getElementById('form-status');
  var mailtoDraftLink = document.getElementById('draft-mailto-link');
  var copyDraftBtn = document.getElementById('copy-draft-btn');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var lastValidDraftText = '';

  function setFieldError(input, errorId, message) {
    var errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  [
    [nameInput, 'contact-name-error'],
    [emailInput, 'contact-email-error'],
    [subjectInput, 'contact-subject-error'],
    [messageInput, 'contact-message-error'],
  ].forEach(function (pair) {
    var field = pair[0];
    var errId = pair[1];
    if (field) {
      field.addEventListener('input', function () {
        setFieldError(field, errId, '');
      });
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var subjectVal = subjectInput ? subjectInput.value.trim() : '';
      var messageVal = messageInput ? messageInput.value.trim() : '';
      var isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'contact-name-error', 'Please enter your name (at least 2 characters).');
        isValid = false;
      } else {
        setFieldError(nameInput, 'contact-name-error', '');
      }

      if (!emailVal) {
        setFieldError(emailInput, 'contact-email-error', 'Please enter your email address.');
        isValid = false;
      } else if (!emailPattern.test(emailVal)) {
        setFieldError(emailInput, 'contact-email-error', 'Please enter a valid email address.');
        isValid = false;
      } else {
        setFieldError(emailInput, 'contact-email-error', '');
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, 'contact-subject-error', 'Please enter a short subject.');
        isValid = false;
      } else {
        setFieldError(subjectInput, 'contact-subject-error', '');
      }

      if (messageVal.length < 15) {
        setFieldError(
          messageInput,
          'contact-message-error',
          'Please include a message of at least 15 characters.'
        );
        isValid = false;
      } else {
        setFieldError(messageInput, 'contact-message-error', '');
      }

      if (isValid && statusBox) {
        var body = 'From: ' + nameVal + ' (' + emailVal + ')\n\n' + messageVal;
        lastValidDraftText =
          'Name: ' + nameVal + '\nEmail: ' + emailVal + '\nSubject: ' + subjectVal + '\n\n' + messageVal;

        if (mailtoDraftLink) {
          mailtoDraftLink.href =
            'mailto:' +
            EMAIL_ADDRESS +
            '?subject=' +
            encodeURIComponent(subjectVal) +
            '&body=' +
            encodeURIComponent(body);
        }
        if (copyDraftBtn) {
          copyDraftBtn.textContent = 'Copy Message';
        }
        statusBox.hidden = false;
      } else if (statusBox) {
        statusBox.hidden = true;
      }
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', function () {
      if (!lastValidDraftText || !navigator.clipboard) return;
      navigator.clipboard
        .writeText(lastValidDraftText)
        .then(function () {
          copyDraftBtn.textContent = 'Copied';
          window.setTimeout(function () {
            copyDraftBtn.textContent = 'Copy Message';
          }, 2600);
        })
        .catch(function () {
          copyDraftBtn.textContent = 'Copy unavailable';
        });
    });
  }

  /* --------------------------------------------------------------------------
     12. Global Escape Key Dismissal
     -------------------------------------------------------------------------- */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setMenuOpen(false);
      closeProjectModal();
      closeResumeModal();
      if (repoNotice) repoNotice.hidden = true;
    }
  });
})();
