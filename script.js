(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) return;

  var pageType = document.body.getAttribute("data-page") || "home";
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function sanitizeUrl(raw) {
    if (typeof raw !== "string") return "#";
    var url = raw.trim();
    if (!url) return "#";
    if (
      url.charAt(0) === "#" ||
      /^[a-zA-Z0-9._/-]+\.html(#[\w-]+)?$/.test(url)
    ) {
      return url;
    }
    try {
      var parsed = new URL(url, window.location.origin);
      if (parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch (e) {
      return "#";
    }
    return "#";
  }

  function sanitizeImageSrc(raw) {
    if (typeof raw !== "string") return "";
    var src = raw.trim();
    if (/^assets\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp|svg)$/i.test(src)) {
      return src;
    }
    try {
      var parsed = new URL(src, window.location.origin);
      if (parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch (e) {
      return "";
    }
    return "";
  }

  /* Toast */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2500);
  }

  /* Theme */
  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function syncThemeUI() {
    var dark = isDark();
    var sun = document.getElementById("icon-sun");
    var moon = document.getElementById("icon-moon");
    if (sun) sun.style.display = dark ? "block" : "none";
    if (moon) moon.style.display = dark ? "none" : "block";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#10100f" : "#f7f6f2");
  }

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      localStorage.setItem("nth_studio_theme", next);
      syncThemeUI();
    });
  }

  /* Render Content */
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
      if (typeof val === "string") node.textContent = val;
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = state.lang === "vi" ? "EN" : "VI";

    var emailText = document.getElementById("contact-email-text");
    if (emailText) emailText.textContent = data.profile.email;

    var nameInput = document.getElementById("contact-name");
    var topicInput = document.getElementById("contact-topic");
    var msgInput = document.getElementById("contact-msg");
    if (nameInput) nameInput.placeholder = copy.contact.formNamePh;
    if (topicInput) topicInput.placeholder = copy.contact.formTopicPh;
    if (msgInput) msgInput.placeholder = copy.contact.formMsgPh;

    var socialRows = document.getElementById("contact-social-rows");
    if (socialRows) {
      socialRows.innerHTML = data.profile.socials
        .map(function (s) {
          return (
            '<li><a class="social-row-link" href="' +
            escapeHtml(sanitizeUrl(s.url)) +
            '" target="_blank" rel="noopener noreferrer">' +
            '<span class="social-row-name">' +
            escapeHtml(s.code) +
            "</span>" +
            '<span class="social-row-handle">' +
            escapeHtml(s.handle) +
            " &nearr;</span>" +
            "</a></li>"
          );
        })
        .join("");
    }

    syncThemeUI();
  }

  function renderHome() {
    var copy = getCopy();

    var kicker = document.getElementById("hero-kicker");
    var l1 = document.getElementById("hero-line-1");
    var l2 = document.getElementById("hero-line-2");
    var l3 = document.getElementById("hero-line-3");
    var lead = document.getElementById("hero-lead");
    if (kicker) kicker.textContent = copy.hero.kicker;
    if (l1) l1.textContent = copy.hero.line1;
    if (l2) l2.textContent = copy.hero.line2;
    if (l3) l3.textContent = copy.hero.line3;
    if (lead) lead.textContent = copy.hero.lead;

    var marqueeTrack = document.getElementById("marquee-track");
    if (marqueeTrack) {
      var groupHtml =
        '<div class="marquee-group">' +
        copy.marquee
          .map(function (text) {
            return (
              '<span class="marquee-item">' +
              escapeHtml(text) +
              '<span class="marquee-star">&#10022;</span></span>'
            );
          })
          .join("") +
        "</div>";
      marqueeTrack.innerHTML = groupHtml + groupHtml + groupHtml;
    }

    var statsWrap = document.getElementById("story-stats");
    if (statsWrap) {
      statsWrap.innerHTML = copy.story.stats
        .map(function (st) {
          return (
            '<div class="stat-card js-reveal">' +
            '<span class="stat-val">' +
            escapeHtml(st.value) +
            "</span>" +
            '<span class="stat-label">' +
            escapeHtml(st.label) +
            "</span>" +
            "</div>"
          );
        })
        .join("");
    }

    var storyProse = document.getElementById("story-paragraphs");
    if (storyProse) {
      storyProse.innerHTML = copy.story.paragraphs
        .map(function (p) {
          return '<p class="js-reveal">' + escapeHtml(p) + "</p>";
        })
        .join("");
    }

    var itCards = document.getElementById("it-cards");
    if (itCards) {
      itCards.innerHTML = copy.itFocus.cards
        .map(function (c) {
          var tags = c.tags
            .map(function (t) {
              return '<li class="tag-item">' + escapeHtml(t) + "</li>";
            })
            .join("");
          return (
            '<article class="spotlight-card js-reveal">' +
            '<span class="card-num">' +
            escapeHtml(c.num) +
            "</span>" +
            '<h3 class="card-title">' +
            escapeHtml(c.title) +
            "</h3>" +
            '<p class="card-desc">' +
            escapeHtml(c.desc) +
            "</p>" +
            '<ul class="tag-row">' +
            tags +
            "</ul>" +
            "</article>"
          );
        })
        .join("");
    }

    var workGrid = document.getElementById("work-grid");
    if (workGrid) {
      workGrid.innerHTML = copy.work.items
        .map(function (item) {
          return (
            '<article class="work-card js-reveal">' +
            '<div class="work-media">' +
            '<img src="' +
            escapeHtml(sanitizeImageSrc(item.image)) +
            '" alt="' +
            escapeHtml(item.imageAlt) +
            '" width="768" height="1024" loading="lazy" />' +
            "</div>" +
            '<div class="work-body">' +
            '<div class="work-meta"><span>' +
            escapeHtml(item.tag) +
            "</span><span>" +
            escapeHtml(item.year) +
            "</span></div>" +
            '<h3 class="work-title">' +
            escapeHtml(item.title) +
            "</h3>" +
            '<p class="work-desc">' +
            escapeHtml(item.desc) +
            "</p>" +
            '<a class="work-link" href="' +
            escapeHtml(sanitizeUrl(item.url)) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(copy.work.openLink) +
            " &nearr;</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderProjectsDetail() {
    var copy = getCopy().work;
    var rows = document.getElementById("detail-rows");
    if (!rows) return;

    rows.innerHTML = copy.items
      .map(function (item, idx) {
        var flipped = idx % 2 === 1 ? " is-flipped" : "";
        var bullets = item.bullets
          .map(function (b) {
            return "<li>" + escapeHtml(b) + "</li>";
          })
          .join("");
        return (
          '<article class="detail-row' +
          flipped +
          ' js-reveal">' +
          '<div class="detail-media">' +
          '<img src="' +
          escapeHtml(sanitizeImageSrc(item.image)) +
          '" alt="' +
          escapeHtml(item.imageAlt) +
          '" width="768" height="1024" />' +
          "</div>" +
          "<div>" +
          '<p class="section-kicker">' +
          escapeHtml(item.tag) +
          " · " +
          escapeHtml(item.year) +
          "</p>" +
          '<h2 class="section-heading" style="margin-bottom:14px">' +
          escapeHtml(item.title) +
          "</h2>" +
          '<p class="card-desc" style="margin-bottom:10px">' +
          escapeHtml(item.desc) +
          "</p>" +
          '<ul class="detail-bullets">' +
          bullets +
          "</ul>" +
          '<a class="btn-pill btn-dark magnetic" href="' +
          escapeHtml(sanitizeUrl(item.url)) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(copy.openLink) +
          " &nearr;</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* React Bits-style Spotlight Hover Tracking */
  function bindSpotlights() {
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });
  }

  /* Magnetic Pill Buttons (GSAP quickTo on desktop pointers) */
  function bindMagnetics() {
    if (reducedMotion || !window.gsap) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    document.querySelectorAll(".magnetic").forEach(function (el) {
      var xTo = window.gsap.quickTo(el, "x", {
        duration: 0.45,
        ease: "power3.out",
      });
      var yTo = window.gsap.quickTo(el, "y", {
        duration: 0.45,
        ease: "power3.out",
      });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        xTo(dx);
        yTo(dy);
      });
      el.addEventListener("pointerleave", function () {
        xTo(0);
        yTo(0);
      });
    });
  }

  /* Lenis Smooth Scroll + GSAP ScrollTrigger Choreography */
  var lenisInstance = null;
  var marqueeTween = null;

  function initMotion() {
    if (reducedMotion) return;

    var hasGsap = typeof window.gsap !== "undefined";
    var hasST = typeof window.ScrollTrigger !== "undefined";
    var hasLenis = typeof window.Lenis !== "undefined";

    if (hasGsap && hasST) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    /* 1. Lenis Smooth Scroll synced cleanly to GSAP ticker */
    if (hasLenis && !lenisInstance) {
      lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: function (t) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      if (hasGsap && hasST) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) {
          lenisInstance.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (time) {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }

      /* Smooth anchor navigation via Lenis */
      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
          var targetId = anchor.getAttribute("href");
          if (!targetId || targetId === "#") return;
          var targetEl = document.querySelector(targetId);
          if (targetEl && lenisInstance) {
            e.preventDefault();
            lenisInstance.scrollTo(targetEl, { offset: -76 });
          }
        });
      });
    }

    if (!hasGsap) return;

    /* 2. Hero Kinetic Mask Entrance */
    var lines = document.querySelectorAll(".hero-title .line-inner");
    if (lines.length) {
      window.gsap.fromTo(
        lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: "power4.out",
          clearProps: "transform",
        }
      );
    }

    var floatCards = document.querySelectorAll(".float-card");
    if (floatCards.length) {
      window.gsap.fromTo(
        floatCards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.15,
          ease: "power3.out",
        }
      );
    }

    /* 3. Velocity-Reactive Infinite Marquee */
    var track = document.getElementById("marquee-track");
    if (track) {
      if (marqueeTween) marqueeTween.kill();
      marqueeTween = window.gsap.to(track, {
        xPercent: -33.3333,
        duration: 24,
        ease: "none",
        repeat: -1,
      });

      if (lenisInstance) {
        lenisInstance.on("scroll", function (e) {
          if (!marqueeTween) return;
          var boost = 1 + Math.min(Math.abs(e.velocity || 0) * 0.12, 2.8);
          window.gsap.to(marqueeTween, {
            timeScale: boost,
            duration: 0.35,
            overwrite: true,
          });
        });
      }
    }

    if (!hasST) return;

    /* 4. Top Scroll Progress Bar */
    var progressBar = document.getElementById("scroll-progress");
    if (progressBar) {
      window.gsap.to(progressBar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });
    }

    /* 5. Parallax Depth on Desktop Hero Collage */
    if (window.innerWidth > 760) {
      document.querySelectorAll("[data-parallax]").forEach(function (el) {
        var dist = parseFloat(el.getAttribute("data-parallax")) || 0;
        window.gsap.to(el, {
          y: dist,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    }

    /* 6. Staggered Scroll Reveals */
    document.querySelectorAll(".js-reveal").forEach(function (el) {
      window.gsap.fromTo(
        el,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    });
  }

  function renderAll(isFirstRun) {
    renderShared();
    if (pageType === "projects") {
      renderProjectsDetail();
    } else {
      renderHome();
    }
    bindSpotlights();
    bindMagnetics();
    if (isFirstRun) {
      initMotion();
    } else if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  /* Language Toggle */
  var langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      state.lang = state.lang === "vi" ? "en" : "vi";
      localStorage.setItem("nth_lang", state.lang);
      renderAll(false);
    });
  }

  /* Mobile Drawer */
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Copy Email */
  var copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = data.profile.email;
      var msg = getCopy().contact.copiedToast;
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

  /* Contact Form */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var recipient = String(data.profile.email || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) return;
      var name = (document.getElementById("contact-name").value || "")
        .trim()
        .slice(0, 120);
      var topic = (document.getElementById("contact-topic").value || "")
        .trim()
        .slice(0, 160);
      var msg = (document.getElementById("contact-msg").value || "")
        .trim()
        .slice(0, 1500);
      showToast(getCopy().contact.mailToast);
      var body = msg + (name ? "\n\n-- " + name : "");
      window.location.href =
        "mailto:" +
        encodeURIComponent(recipient) +
        "?subject=" +
        encodeURIComponent(topic) +
        "&body=" +
        encodeURIComponent(body);
    });
  }

  /* Active Nav Highlight on Scroll */
  if (pageType === "home" && "IntersectionObserver" in window) {
    var navLinks = document.querySelectorAll(".nav-desktop .nav-link");
    var spy = new IntersectionObserver(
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
    document.querySelectorAll("main section[id], footer[id]").forEach(function (s) {
      spy.observe(s);
    });
  }

  renderAll(true);
})();
