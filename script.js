(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var state = {
    lang: localStorage.getItem("nth_lang") === "en" ? "en" : "vi",
    filter: "all",
    activeProjectId: null,
    lastFocusedElement: null,
  };

  var elements = {
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    localClock: document.getElementById("local-clock"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroLead: document.getElementById("hero-lead"),
    heroHeadlineLead: document.getElementById("hero-headline-lead"),
    heroHeadlineItalic: document.getElementById("hero-headline-italic"),
    heroHeadlineTail: document.getElementById("hero-headline-tail"),
    aboutParagraphs: document.getElementById("about-paragraphs"),
    capabilitiesList: document.getElementById("capabilities-list"),
    stackList: document.getElementById("stack-list"),
    projectFilters: document.getElementById("project-filters"),
    projectsGrid: document.getElementById("projects-grid"),
    journeyTimeline: document.getElementById("journey-timeline"),
    principlesGrid: document.getElementById("principles-grid"),
    socialList: document.getElementById("social-list"),
    contactEmailLink: document.getElementById("contact-email-link"),
    openMailBtn: document.getElementById("open-mail-btn"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    quickContactForm: document.getElementById("quick-contact-form"),
    contactName: document.getElementById("contact-name"),
    contactSubject: document.getElementById("contact-subject"),
    contactMessage: document.getElementById("contact-message"),
    footerYear: document.getElementById("footer-year"),
    footerDomain: document.getElementById("footer-domain"),
    modal: document.getElementById("project-modal"),
    modalPanel: document.querySelector("#project-modal .modal-panel"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalKicker: document.getElementById("modal-project-kicker"),
    modalImage: document.getElementById("modal-project-image"),
    modalTitle: document.getElementById("modal-project-title"),
    modalRole: document.getElementById("modal-project-role"),
    modalYear: document.getElementById("modal-project-year"),
    modalSummary: document.getElementById("modal-project-summary"),
    modalHighlights: document.getElementById("modal-project-highlights"),
    modalTags: document.getElementById("modal-project-tags"),
    modalLink: document.getElementById("modal-project-link"),
    toast: document.getElementById("toast"),
  };

  function getCopy() {
    return data.i18n[state.lang] || data.i18n.vi;
  }

  function resolvePath(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /* ========================================================================
     Theme Handling
     ======================================================================== */
  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function syncThemeUI() {
    var dark = isDarkTheme();
    var copy = getCopy();
    elements.themeIconSun.style.display = dark ? "block" : "none";
    elements.themeIconMoon.style.display = dark ? "none" : "block";
    elements.themeToggle.setAttribute(
      "aria-label",
      dark ? copy.nav.themeDark : copy.nav.themeLight
    );
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", dark ? "#131210" : "#f6f3ec");
    }
  }

  function toggleTheme() {
    var next = isDarkTheme() ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("nth_theme", next);
    syncThemeUI();
  }

  /* ========================================================================
     Render Bilingual Content
     ======================================================================== */
  function renderStaticCopy() {
    var copy = getCopy();
    document.documentElement.lang = state.lang;
    document.title = copy.meta.title;

    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", copy.meta.description);

    elements.langToggle.textContent = state.lang === "vi" ? "EN" : "VI";
    elements.heroEyebrow.textContent = copy.hero.eyebrow;
    elements.heroHeadlineLead.textContent = copy.hero.headlineLead;
    elements.heroHeadlineItalic.textContent = copy.hero.headlineItalic;
    elements.heroHeadlineTail.textContent = copy.hero.headlineTail;
    elements.heroLead.textContent = copy.hero.lead;

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var value = resolvePath(copy, key);
      if (typeof value === "string") {
        node.textContent = value;
      }
    });

    elements.contactName.placeholder = copy.contact.formNamePlaceholder;
    elements.contactSubject.placeholder = copy.contact.formSubjectPlaceholder;
    elements.contactMessage.placeholder = copy.contact.formMessagePlaceholder;

    var email = data.profile.email;
    elements.contactEmailLink.textContent = email;
    elements.contactEmailLink.href = "mailto:" + email;
    elements.openMailBtn.href = "mailto:" + email;
    elements.footerDomain.textContent = data.profile.domain;
    elements.footerYear.textContent = String(new Date().getFullYear());

    syncThemeUI();
  }

  function renderAbout() {
    var copy = getCopy().about;

    elements.aboutParagraphs.innerHTML = copy.paragraphs
      .map(function (p) {
        return "<p>" + escapeHtml(p) + "</p>";
      })
      .join("");

    elements.capabilitiesList.innerHTML = copy.capabilities
      .map(function (cap) {
        return (
          '<li class="capability-item">' +
          '<span class="capability-num">' +
          escapeHtml(cap.num) +
          "</span>" +
          "<div>" +
          '<h4 class="capability-name">' +
          escapeHtml(cap.name) +
          "</h4>" +
          '<p class="capability-desc">' +
          escapeHtml(cap.desc) +
          "</p>" +
          "</div>" +
          "</li>"
        );
      })
      .join("");

    elements.stackList.innerHTML = copy.stack
      .map(function (tech) {
        return '<li class="stack-chip">' + escapeHtml(tech) + "</li>";
      })
      .join("");
  }

  function renderProjectFilters() {
    var filters = getCopy().work.filters;
    elements.projectFilters.innerHTML = filters
      .map(function (f) {
        var active = state.filter === f.id;
        return (
          '<button type="button" class="filter-btn' +
          (active ? " is-active" : "") +
          '" data-filter="' +
          escapeHtml(f.id) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          escapeHtml(f.label) +
          "</button>"
        );
      })
      .join("");
  }

  function renderProjects() {
    var work = getCopy().work;
    var items = work.projects.filter(function (project) {
      return state.filter === "all" || project.category === state.filter;
    });

    elements.projectsGrid.innerHTML = items
      .map(function (project) {
        var tagsHtml = project.tags
          .map(function (tag) {
            return '<span class="project-tag">' + escapeHtml(tag) + "</span>";
          })
          .join("");

        return (
          '<article class="project-card">' +
          '<div class="project-media">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt) +
          '" loading="lazy" width="800" height="600" />' +
          "</div>" +
          '<div class="project-body">' +
          '<div class="project-meta">' +
          "<span>" +
          escapeHtml(project.categoryLabel) +
          "</span>" +
          "<span>" +
          escapeHtml(project.year) +
          "</span>" +
          "</div>" +
          '<h3 class="project-title">' +
          escapeHtml(project.title) +
          "</h3>" +
          '<p class="project-summary">' +
          escapeHtml(project.summary) +
          "</p>" +
          '<div class="project-footer">' +
          '<div class="project-tags">' +
          tagsHtml +
          "</div>" +
          '<button type="button" class="project-detail-trigger" data-project-id="' +
          escapeHtml(project.id) +
          '">' +
          escapeHtml(work.viewDetail) +
          ' <span aria-hidden="true">&rarr;</span>' +
          "</button>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderJourney() {
    var items = getCopy().journey.items;
    elements.journeyTimeline.innerHTML = items
      .map(function (item) {
        return (
          '<li class="timeline-item">' +
          '<span class="timeline-period">' +
          escapeHtml(item.period) +
          "</span>" +
          "<div>" +
          '<h3 class="timeline-role">' +
          escapeHtml(item.role) +
          "</h3>" +
          '<p class="timeline-org">' +
          escapeHtml(item.org) +
          "</p>" +
          '<p class="timeline-detail">' +
          escapeHtml(item.detail) +
          "</p>" +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderPrinciples() {
    var items = getCopy().principles.items;
    elements.principlesGrid.innerHTML = items
      .map(function (item) {
        return (
          '<article class="principle-item">' +
          '<span class="principle-num">' +
          escapeHtml(item.num) +
          "</span>" +
          '<h3 class="principle-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="principle-desc">' +
          escapeHtml(item.desc) +
          "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSocials() {
    elements.socialList.innerHTML = data.profile.socials
      .map(function (social) {
        return (
          "<li>" +
          '<a class="social-link" href="' +
          escapeHtml(social.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          '<span class="social-name">' +
          escapeHtml(social.label) +
          "</span>" +
          '<span class="social-handle">' +
          escapeHtml(social.handle) +
          " &nearr;</span>" +
          "</a>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderAll() {
    renderStaticCopy();
    renderAbout();
    renderProjectFilters();
    renderProjects();
    renderJourney();
    renderPrinciples();
    renderSocials();
    if (state.activeProjectId) {
      populateModal(state.activeProjectId);
    }
  }

  /* ========================================================================
     Project Modal
     ======================================================================== */
  function populateModal(projectId) {
    var project = getCopy().work.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return false;

    elements.modalKicker.textContent =
      project.categoryLabel + " · " + project.year;
    elements.modalImage.src = project.image;
    elements.modalImage.alt = project.imageAlt;
    elements.modalTitle.textContent = project.title;
    elements.modalRole.textContent = project.role;
    elements.modalYear.textContent = project.year;
    elements.modalSummary.textContent = project.summary;
    elements.modalHighlights.innerHTML = project.highlights
      .map(function (h) {
        return "<li>" + escapeHtml(h) + "</li>";
      })
      .join("");
    elements.modalTags.innerHTML = project.tags
      .map(function (tag) {
        return '<span class="stack-chip">' + escapeHtml(tag) + "</span>";
      })
      .join("");
    elements.modalLink.href = project.repoUrl;
    return true;
  }

  function openModal(projectId) {
    if (!populateModal(projectId)) return;
    state.activeProjectId = projectId;
    state.lastFocusedElement = document.activeElement;
    elements.modal.classList.add("is-open");
    elements.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    elements.modalPanel.focus();
  }

  function closeModal() {
    if (!state.activeProjectId) return;
    state.activeProjectId = null;
    elements.modal.classList.remove("is-open");
    elements.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (state.lastFocusedElement && state.lastFocusedElement.focus) {
      state.lastFocusedElement.focus();
    }
  }

  /* ========================================================================
     Vietnam Live Local Clock
     ======================================================================== */
  function updateClock() {
    try {
      var formatted = new Intl.DateTimeFormat("vi-VN", {
        timeZone: data.profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      elements.localClock.textContent = formatted + " GMT+7";
    } catch (e) {
      elements.localClock.textContent = "GMT+7";
    }
  }

  /* ========================================================================
     Toast Utility
     ======================================================================== */
  var toastTimer = null;
  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elements.toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ========================================================================
     Event Listeners
     ======================================================================== */
  elements.langToggle.addEventListener("click", function () {
    state.lang = state.lang === "vi" ? "en" : "vi";
    localStorage.setItem("nth_lang", state.lang);
    renderAll();
  });

  elements.themeToggle.addEventListener("click", toggleTheme);

  elements.mobileMenuToggle.addEventListener("click", function () {
    var open = elements.mobileDrawer.classList.toggle("is-open");
    elements.mobileMenuToggle.setAttribute("aria-expanded", String(open));
  });

  elements.mobileDrawer.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      elements.mobileDrawer.classList.remove("is-open");
      elements.mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  elements.projectFilters.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.getAttribute("data-filter");
    renderProjectFilters();
    renderProjects();
  });

  elements.projectsGrid.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-project-id]");
    if (!trigger) return;
    openModal(trigger.getAttribute("data-project-id"));
  });

  elements.modalCloseBtn.addEventListener("click", closeModal);
  elements.modal.addEventListener("click", function (event) {
    if (event.target === elements.modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  elements.copyEmailBtn.addEventListener("click", function () {
    var email = data.profile.email;
    var message = getCopy().contact.copiedToast;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showToast(message);
        },
        function () {
          showToast(email);
        }
      );
    } else {
      showToast(email);
    }
  });

  elements.quickContactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = elements.contactName.value.trim();
    var subject = elements.contactSubject.value.trim();
    var message = elements.contactMessage.value.trim();
    var body =
      message + (name ? "\n\n— " + name : "");
    var mailtoUrl =
      "mailto:" +
      encodeURIComponent(data.profile.email) +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    window.location.href = mailtoUrl;
  });

  /* ========================================================================
     Scroll Reveal & Active Navigation Spy
     ======================================================================== */
  function initObservers() {
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach(function (el) {
        revealObserver.observe(el);
      });

      var sections = document.querySelectorAll("main section[id]");
      var navLinks = document.querySelectorAll(".nav-desktop .nav-link");
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === "#" + id
              );
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach(function (sec) {
        spyObserver.observe(sec);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  /* Initialize */
  renderAll();
  updateClock();
  setInterval(updateClock, 30000);
  initObservers();
})();
