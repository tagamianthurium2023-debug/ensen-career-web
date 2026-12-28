(() => {
  "use strict";

  /* ========================================
     沿線キャリア 公式総合サイト
     共通設定・ヘッダー・フッター
  ======================================== */

  const ROOT = new URL(
    "./",
    document.currentScript.src
  );

  const CONFIG = {
    brandName: "沿線キャリア",
    englishName: "ENSEN CAREER",
    tagline: "仕事も、暮らしも、ちょうどよく。",
    companyName: "合同会社アンスリウム",
    licenseNumber: "13-ユ-316270",
    siteUrl: "https://ensen-career.jp/",
    jobsUrl: "https://jobs.ensen-career.jp/",
    testUrl: "https://test.ensen-career.jp/",
    lineUrl: "https://lin.ee/U4bFhFLe",
    logo: "logo.png",

    pages: {
      home: {
        path: "index.html",
        ready: true
      },
      forYou: {
  path: "for-you/index.html",
  ready: true
},
      business: {
        path: "business/",
        ready: true
      },
      journal: {
        path: "journal/",
        ready: true
      },
      company: {
        path: "company.html",
        ready: true
      },
      contact: {
        path: "business/#contact",
        ready: true
      },
      generalContact: {
        path: "contact.html",
        ready: true
      },
      terms: {
        path: "terms.html",
        ready: true
      },
      privacy: {
        path: "privacy.html",
                ready: true
      },
      cookie: {
        path: "cookie.html",
        ready: true
      },
      disclosure: {
        path: "disclosure.html",
        ready: true
      },
      diagnosis: {
        path: "diagnosis.html",
        ready: true
      },
      guidelines: {
        path: "guidelines.html",
        ready: true
      }
    }
  };

  window.ENSEN_WEB = CONFIG;

  /* ========================================
     URL・共通処理
  ======================================== */

  function localUrl(path = "") {
    return new URL(path, ROOT).href;
  }

  function pageUrl(key) {
    const page = CONFIG.pages[key];

    if (!page) {
      return localUrl("index.html");
    }

    return localUrl(page.path);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function routeStripe() {
    return `
      <div class="route-stripe" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
  }

  function logoHtml() {
    return `
      <img
        src="${localUrl(CONFIG.logo)}"
        alt="${escapeHtml(CONFIG.brandName)}"
        width="190"
        data-brand-logo
      >
      <span class="brand-text" hidden>
        ${escapeHtml(CONFIG.brandName)}
      </span>
    `;
  }

  function internalLink(
    key,
    label,
    className = "",
    showPending = true
  ) {
    const page = CONFIG.pages[key];

    if (!page || !page.ready) {
      if (!showPending) return "";

      return `
        <span
          class="${escapeHtml(className)} footer-pending"
          aria-disabled="true"
        >
          ${escapeHtml(label)}（準備中）
        </span>
      `;
    }

    return `
      <a
        href="${pageUrl(key)}"
        class="${escapeHtml(className)}"
      >
        ${escapeHtml(label)}
      </a>
    `;
  }

  function externalLink(
    url,
    label,
    className = ""
  ) {
    return `
      <a
        href="${escapeHtml(url)}"
        class="${escapeHtml(className)}"
      >
        ${escapeHtml(label)}
      </a>
    `;
  }

  /* ========================================
     共通ヘッダー
  ======================================== */

  function renderHeader() {
    const mount = document.getElementById("siteHeader");

    if (!mount) return;

    mount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">

          <a
            href="${pageUrl("home")}"
            class="brand"
            aria-label="沿線キャリア トップページ"
          >
            ${logoHtml()}
          </a>

          <nav
            class="header-nav"
            id="globalNav"
            aria-label="メインナビゲーション"
          >
            <a href="${pageUrl("home")}">
              トップ
            </a>

            ${internalLink(
              "forYou",
              "お仕事をお探しの方",
              "",
              false
            )}

            ${externalLink(
              CONFIG.jobsUrl,
              "求人を探す"
            )}

            ${externalLink(
              CONFIG.testUrl,
              "自己分析ラボ"
            )}

            ${internalLink("journal", "沿線ジャーナル", "", false)}

            ${internalLink(
              "business",
              "採用企業の皆様",
              "",
              false
            )}

            ${internalLink(
              "company",
              "運営会社",
              "",
              false
            )}

            ${externalLink(
              CONFIG.lineUrl,
              "LINE無料相談",
              "btn btn-line btn-small"
            )}
          </nav>

          <button
            type="button"
            class="menu-toggle"
            id="menuToggle"
            aria-label="メニューを開く"
            aria-expanded="false"
            aria-controls="globalNav"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>
    `;
  }

  /* ========================================
     共通フッター
  ======================================== */

  function renderFooter() {
    const mount = document.getElementById("siteFooter");

    if (!mount) return;

    const year = new Date().getFullYear();

    mount.innerHTML = `
      ${routeStripe()}

      <div class="footer-intro">
        <div class="container footer-intro-inner">

          <a
            href="${pageUrl("home")}"
            class="brand"
          >
            ${logoHtml()}
          </a>

          <div class="footer-tagline">
            ${escapeHtml(CONFIG.tagline)}
          </div>

        </div>
      </div>

      <footer class="site-footer">

        <div class="container footer-main">

          <div class="footer-column">
            <h3>お仕事をお探しの方</h3>

            ${internalLink(
              "forYou",
              "キャリア支援サービス"
            )}

            ${externalLink(
              CONFIG.jobsUrl,
              "求人を探す"
            )}

            ${externalLink(
              CONFIG.testUrl,
              "自己分析ラボ"
            )}

            ${externalLink(
              CONFIG.lineUrl,
              "LINE無料相談"
            )}
          </div>

          <div class="footer-column">
            <h3>採用企業の皆様</h3>

            ${internalLink(
              "business",
              "採用支援サービス"
            )}

            ${internalLink(
              "guidelines",
              "求人掲載について"
            )}

            ${internalLink(
              "contact",
              "法人お問い合わせ"
            )}
          </div>

          <div class="footer-column">
            <h3>沿線キャリアについて</h3>

            ${internalLink("journal", "沿線ジャーナル")}

            <a href="${pageUrl("home")}#about">
              私たちの考え方
            </a>

            ${internalLink(
              "company",
              "運営会社"
            )}

            ${internalLink(
              "disclosure",
              "職業紹介事業に関する情報"
            )}

            ${internalLink(
              "generalContact",
              "お問い合わせ"
            )}
          </div>

          <div class="footer-column">
            <h3>ご利用にあたって</h3>

            ${internalLink(
              "terms",
              "利用規約"
            )}

            ${internalLink(
              "privacy",
              "プライバシーポリシー"
            )}

            ${internalLink(
              "cookie",
              "Cookie等の取り扱い"
            )}

            ${internalLink(
              "diagnosis",
              "自己分析診断について"
            )}
          </div>

        </div>

        <div class="container footer-company">

          <div>
            運営：${escapeHtml(CONFIG.companyName)}
          </div>

          <div>
            有料職業紹介事業許可番号：
            ${escapeHtml(CONFIG.licenseNumber)}
          </div>

          <div>
            沿線キャリアは、仕事と暮らしの
            よりよい選択を支援するサービスです。
          </div>

        </div>

      </footer>

      <div class="footer-bottom">
        <div class="container">
          &copy; ${year} Anthurium LLC.
          All Rights Reserved.
        </div>
      </div>
    `;
  }

  /* ========================================
     共通リンクの自動設定
  ======================================== */

  function setupLinks() {
    const externalUrls = {
      jobs: CONFIG.jobsUrl,
      test: CONFIG.testUrl,
      line: CONFIG.lineUrl
    };

    document
      .querySelectorAll("[data-link]")
      .forEach(element => {
        const key = element.dataset.link;

        if (externalUrls[key]) {
          element.setAttribute(
            "href",
            externalUrls[key]
          );

          return;
        }

        const page = CONFIG.pages[key];

        if (!page || !page.ready) {
          element.removeAttribute("href");

          element.setAttribute(
            "aria-disabled",
            "true"
          );

          element.style.opacity = ".55";
          element.style.cursor = "default";

          if (!element.dataset.pendingLabel) {
            element.dataset.pendingLabel =
              element.textContent.trim();

            element.append(
              document.createTextNode("（準備中）")
            );
          }

          return;
        }

        element.setAttribute(
          "href",
          pageUrl(key)
        );

        element.removeAttribute("aria-disabled");
      });
  }

  /* ========================================
     ロゴ画像のフォールバック
  ======================================== */

  function setupLogos() {
    document
      .querySelectorAll("[data-brand-logo]")
      .forEach(img => {
        function fallback() {
          img.hidden = true;

          const text = img.nextElementSibling;

          if (text) {
            text.hidden = false;
          }
        }

        img.addEventListener("error", fallback);

        if (img.complete && !img.naturalWidth) {
          fallback();
        }
      });
  }

  /* ========================================
     スマートフォンメニュー
  ======================================== */

  function setupMenu() {
    const toggle = document.getElementById(
      "menuToggle"
    );

    const nav = document.getElementById(
      "globalNav"
    );

    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      toggle.setAttribute(
        "aria-label",
        open
          ? "メニューを閉じる"
          : "メニューを開く"
      );

      nav.classList.toggle("is-open", open);

      document.body.classList.toggle(
        "menu-open",
        open
      );
    }

    toggle.addEventListener("click", () => {
      const open =
        toggle.getAttribute("aria-expanded") ===
        "true";

      setOpen(!open);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", event => {
      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", event => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    const desktop = window.matchMedia(
      "(min-width: 1151px)"
    );

    desktop.addEventListener("change", event => {
      if (event.matches) {
        setOpen(false);
      }
    });
  }

  /* ========================================
     ページ上部に戻るボタン
  ======================================== */

  function setupBackToTop() {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "back-to-top";
    button.setAttribute(
      "aria-label",
      "ページの先頭に戻る"
    );

    button.textContent = "↑";
    button.hidden = true;

    document.body.appendChild(button);

    function update() {
      button.hidden = window.scrollY < 500;
    }

    window.addEventListener(
      "scroll",
      update,
      { passive: true }
    );

    button.addEventListener("click", () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.scrollTo({
        top: 0,
        behavior: reduced ? "auto" : "smooth"
      });
    });

    update();
  }

  /* ========================================
     スマートフォン固定CTA
  ======================================== */

  function renderMobileCTA() {
    const mode = document.body.dataset.mobileCta;

    if (!mode || mode === "none") return;

    const mount = document.createElement("div");

    mount.className = "mobile-cta";

    if (mode === "business") {
      if (!CONFIG.pages.contact.ready) return;

      mount.innerHTML = `
        <a
          href="${pageUrl("contact")}"
          class="btn btn-orange"
        >
          法人お問い合わせ
        </a>
      `;
    } else {
      mount.innerHTML = `
        <a
          href="${CONFIG.jobsUrl}"
          class="btn btn-blue"
        >
          求人を探す
        </a>

        <a
          href="${CONFIG.lineUrl}"
          class="btn btn-line"
        >
          LINE無料相談
        </a>
      `;
    }

    document.body.appendChild(mount);

    document.body.classList.add(
      "has-mobile-cta"
    );
  }

  /* ========================================
     現在のページをナビゲーションに反映
  ======================================== */

  function setupCurrentPage() {
    const normalize = url => {
      return new URL(url, location.href)
        .pathname
        .replace(/index\.html$/, "")
        .replace(/\/$/, "");
    };

    const current = normalize(location.href);

    document
      .querySelectorAll(".header-nav a")
      .forEach(link => {
        const url = new URL(
          link.href,
          location.href
        );

        if (
          url.origin === location.origin &&
          normalize(url.href) === current
        ) {
          link.setAttribute(
            "aria-current",
            "page"
          );
        }
      });
  }

  /* ========================================
     FAQ
  ======================================== */

  function setupFaq() {
    document
      .querySelectorAll(".faq-list")
      .forEach(group => {
        if (!group.hasAttribute("data-single-open")) {
          return;
        }

        const items = group.querySelectorAll("details");

        items.forEach(item => {
          item.addEventListener("toggle", () => {
            if (!item.open) return;

            items.forEach(other => {
              if (other !== item) {
                other.open = false;
              }
            });
          });
        });
      });
  }

  /* ========================================
     初期化
  ======================================== */

  // 沿線ジャーナル：リンクの共有。外部サービスへはクリックしたときだけ移動。
  function setupJournalShare() {
    document.querySelectorAll("[data-cms-copy]").forEach(button => {
      button.addEventListener("click", async () => {
        const url = button.dataset.cmsCopy;
        const status = button.closest(".cms-share").querySelector(".cms-share-status");
        try {
          await navigator.clipboard.writeText(url);
          status.textContent = "記事のリンクをコピーしました。";
        } catch (error) {
          status.replaceChildren();
          const label = document.createElement("label");
          label.textContent = "このURLをコピーしてください。";
          const input = document.createElement("input");
          input.type = "url";
          input.value = url;
          input.readOnly = true;
          label.appendChild(input);
          status.appendChild(label);
          input.focus();
          input.select();
        }
      });
    });
  }

  function init() {
    renderHeader();
    renderFooter();
    setupLinks();
    setupLogos();
    setupMenu();
    renderMobileCTA();
    setupBackToTop();
    setupCurrentPage();
    setupFaq();
    setupJournalShare();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init
    );
  } else {
    init();
  }

})();
