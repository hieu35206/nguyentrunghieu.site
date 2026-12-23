(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var pageType = document.body.getAttribute("data-page") || "home";
  var state = {
    lang: localStorage.getItem("nth_lang") === "en" ? "en" : "vi",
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

  /* Toast utility */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* Render Header & Footer Socials */
  function renderShared() {
    var copy = getCopy();
    document.documentElement.lang = state.lang;
    document.title =
      pageType === "projects" ? copy.meta.projectsTitle : copy.meta.homeTitle;

    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        "content",
        pageType === "projects"
          ? copy.meta.projectsDescription
          : copy.meta.homeDescription
      );
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var val = resolvePath(copy, node.getAttribute("data-i18n"));
      if (typeof val === "string") {
        node.textContent = val;
      }
    });

    var langBtnLabel = state.lang === "vi" ? "EN" : "VI";
    var langToggle = document.getElementById("lang-toggle");
    var mobileLangToggle = document.getElementById("mobile-lang-toggle");
    if (langToggle) langToggle.textContent = langBtnLabel;
    if (mobileLangToggle) mobileLangToggle.textContent = langBtnLabel;

    var socialCodesHtml = data.profile.socials
      .map(function (s) {
        return (
          '<a href="' +
          escapeHtml(s.url) +
          '" target="_blank" rel="noopener noreferrer" aria-label="' +
          escapeHtml(s.label) +
          '">' +
          escapeHtml(s.code) +
          "</a>"
        );
      })
      .join("");

    var headerSocial = document.getElementById("header-social-pill");
    var mobileSocial = document.getElementById("mobile-social-pill");
    if (headerSocial) headerSocial.innerHTML = socialCodesHtml;
    if (mobileSocial) mobileSocial.innerHTML = socialCodesHtml;

    var footerSocialList = document.getElementById("footer-social-list");
    if (footerSocialList) {
      footerSocialList.innerHTML = data.profile.socials
        .map(function (s) {
          return (
            '<li><a href="' +
            escapeHtml(s.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(s.label) +
            "</a></li>"
          );
        })
        .join("");
    }

    var msgInput = document.getElementById("contact-message");
    if (msgInput) msgInput.placeholder = copy.footer.messagePlaceholder;
  }

  /* Render Home Page */
  function renderHome() {
    var copy = getCopy();

    var heroHeading = document.getElementById("hero-heading");
    var sub1 = document.getElementById("hero-sub-1");
    var sub2 = document.getElementById("hero-sub-2");
    var portrait = document.getElementById("hero-portrait");
    var wmDesktop = document.getElementById("watermark-desktop-text");
    var wmMobile = document.getElementById("watermark-mobile-text");

    if (heroHeading) heroHeading.textContent = copy.hero.name;
    if (sub1) sub1.textContent = copy.hero.subtitleLine1;
    if (sub2) sub2.textContent = copy.hero.subtitleLine2;
    if (portrait) portrait.alt = copy.hero.portraitAlt;
    if (wmDesktop) wmDesktop.textContent = data.profile.watermark;
    if (wmMobile) wmMobile.textContent = data.profile.watermark;

    var heroLinksList = document.getElementById("hero-links-list");
    if (heroLinksList) {
      heroLinksList.innerHTML = copy.hero.links
        .map(function (item) {
          var targetAttrs = item.external
            ? ' target="_blank" rel="noopener noreferrer"'
            : "";
          return (
            '<li class="hero-link-row">' +
            '<span class="hero-link-label">' +
            escapeHtml(item.label) +
            "</span>" +
            '<a class="sharp-cta" href="' +
            escapeHtml(item.url) +
            '"' +
            targetAttrs +
            ">" +
            escapeHtml(item.cta) +
            ' <span class="arrow" aria-hidden="true">&#8599;</span>' +
            "</a>" +
            "</li>"
          );
        })
        .join("");
    }

    var aboutTags = document.getElementById("about-tags");
    if (aboutTags) {
      aboutTags.innerHTML = copy.about.tags
        .map(function (t) {
          return '<li class="tag-pill">' + escapeHtml(t) + "</li>";
        })
        .join("");
    }

    var aboutBio = document.getElementById("about-bio");
    if (aboutBio) aboutBio.textContent = copy.about.bio;

    var showcaseImg = document.getElementById("showcase-card-img");
    if (showcaseImg) showcaseImg.alt = copy.showcase.cardAlt;
  }

  /* Render Projects Page (3 Alternating 50/50 Rows) */
  function renderProjectsPage() {
    var copy = getCopy().projectsPage;
    var stack = document.getElementById("projects-stack");
    if (!stack) return;

    stack.innerHTML = copy.items
      .map(function (proj, index) {
        var reversedClass = index % 2 === 1 ? " is-reversed" : "";
        var targetAttrs = proj.external
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        var resultsHtml = proj.results
          .map(function (r) {
            return "<li>" + escapeHtml(r) + "</li>";
          })
          .join("");

        return (
          '<article class="project-row' +
          reversedClass +
          '" id="project-' +
          escapeHtml(proj.id) +
          '">' +
          '<div class="project-row-media">' +
          '<img src="' +
          escapeHtml(proj.image) +
          '" alt="' +
          escapeHtml(proj.imageAlt) +
          '" width="1200" height="900" loading="' +
          (index === 0 ? "eager" : "lazy") +
          '" />' +
          "</div>" +
          '<div class="project-row-panel">' +
          "<div>" +
          '<h2 class="project-row-title">' +
          escapeHtml(proj.title) +
          "</h2>" +
          '<p class="project-row-subtitle">' +
          escapeHtml(proj.subtitle) +
          "</p>" +
          '<div class="project-row-meta">' +
          "<span>" +
          escapeHtml(proj.year) +
          "</span>" +
          "<span>" +
          escapeHtml(proj.role) +
          "</span>" +
          "</div>" +
          '<div class="case-block">' +
          '<div class="case-bar"><span aria-hidden="true">&#8600;</span> ' +
          escapeHtml(copy.overviewLabel) +
          "</div>" +
          '<p class="case-overview">' +
          escapeHtml(proj.overview) +
          "</p>" +
          "</div>" +
          '<div class="case-block">' +
          '<div class="case-bar"><span aria-hidden="true">&#8600;</span> ' +
          escapeHtml(copy.resultsLabel) +
          "</div>" +
          '<ul class="case-results">' +
          resultsHtml +
          "</ul>" +
          "</div>" +
          "</div>" +
          '<div class="project-row-actions">' +
          '<a class="sharp-cta" href="' +
          escapeHtml(proj.url) +
          '"' +
          targetAttrs +
          ">" +
          escapeHtml(copy.visitCta) +
          ' <span class="arrow" aria-hidden="true">&#8599;</span>' +
          "</a>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderAll() {
    renderShared();
    if (pageType === "projects") {
      renderProjectsPage();
    } else {
      renderHome();
    }
  }

  function toggleLang() {
    state.lang = state.lang === "vi" ? "en" : "vi";
    localStorage.setItem("nth_lang", state.lang);
    renderAll();
  }

  /* Language buttons */
  ["lang-toggle", "mobile-lang-toggle", "footer-lang-btn"].forEach(function (
    id
  ) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", toggleLang);
  });

  /* Full-Screen Mobile Menu */
  var mobileMenu = document.getElementById("mobile-menu");
  var menuOpenBtn = document.getElementById("mobile-menu-open");
  var menuCloseBtn = document.getElementById("mobile-menu-close");

  function setMenuOpen(open) {
    if (!mobileMenu || !menuOpenBtn) return;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener("click", function () {
      setMenuOpen(true);
    });
  }
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", function () {
      setMenuOpen(false);
    });
  }
  if (mobileMenu) {
    mobileMenu.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        setMenuOpen(false);
      }
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  /* Copy Email */
  var copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      var email = data.profile.email;
      var msg = getCopy().footer.copiedToast;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () {
            showToast(msg);
          },
          function () {
            showToast(email);
          }
        );
      } else {
        showToast(email);
      }
    });
  }

  /* Footer Contact Form */
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstName = (
        document.getElementById("contact-first-name").value || ""
      ).trim();
      var lastName = (
        document.getElementById("contact-last-name").value || ""
      ).trim();
      var senderEmail = (
        document.getElementById("contact-email").value || ""
      ).trim();
      var message = (
        document.getElementById("contact-message").value || ""
      ).trim();

      var fullName = [firstName, lastName].filter(Boolean).join(" ");
      var subject =
        (state.lang === "vi" ? "Liên hệ từ " : "Inquiry from ") +
        (fullName || senderEmail);
      var bodyLines = [];
      if (message) bodyLines.push(message);
      bodyLines.push("");
      if (fullName) bodyLines.push("Name: " + fullName);
      if (senderEmail) bodyLines.push("Email: " + senderEmail);

      showToast(getCopy().footer.formToast);
      var mailto =
        "mailto:" +
        encodeURIComponent(data.profile.email) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));
      window.location.href = mailto;
    });
  }

  renderAll();
})();
