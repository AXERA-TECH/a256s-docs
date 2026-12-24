(function () {
  "use strict";

  function initEmbedFrame(root) {
    if (root.dataset.embedBound) return;
    root.dataset.embedBound = "1";

    const src = root.dataset.src;
    if (!src) return;

    const title = root.dataset.title || "交互视图";
    const badge = root.dataset.badge || "";
    const mode = root.dataset.mode || "eager";
    const autoHeight = root.dataset.autoHeight === "1";
    const defaultHeight = Number(root.dataset.height || 640);
    const hint = root.dataset.hint || "";
    const buttonText = root.dataset.buttonText || "点击加载交互视图";

    root.innerHTML = `
      <div class="a256s-embed-bar">
        <div class="a256s-embed-title">
          <strong>${title}</strong>
          ${badge ? `<span class="a256s-embed-badge">${badge}</span>` : ""}
        </div>
        <div class="a256s-embed-actions">
          <button type="button" class="a256s-embed-btn" data-action="fullscreen">全屏查看</button>
          <a class="a256s-embed-btn" href="${src}" target="_blank" rel="noopener noreferrer">新窗口打开</a>
        </div>
      </div>
      <div class="a256s-embed-body"></div>
    `;

    const body = root.querySelector(".a256s-embed-body");
    const fsBtn = root.querySelector('[data-action="fullscreen"]');
    let iframe = null;
    let ro = null;

    function syncHeight() {
      if (!iframe || !autoHeight || document.fullscreenElement === root) return;
      try {
        const doc = iframe.contentDocument;
        if (!doc || !doc.body) return;
        const h = Math.max(
          doc.documentElement ? doc.documentElement.scrollHeight : 0,
          doc.body.scrollHeight || 0
        );
        if (h > 200) {
          iframe.style.height = `${h + 16}px`;
        }
      } catch (err) {
        // Cross-origin fallback: keep default height
      }
    }

    function mountIframe() {
      if (iframe) return;
      body.innerHTML = "";
      iframe = document.createElement("iframe");
      iframe.className = "a256s-embed-iframe";
      iframe.src = src;
      iframe.title = title;
      iframe.loading = "lazy";
      iframe.style.height = `${defaultHeight}px`;
      iframe.setAttribute("allowfullscreen", "");

      if (autoHeight) {
        iframe.addEventListener("load", () => {
          syncHeight();
          window.setTimeout(syncHeight, 250);
          try {
            const doc = iframe.contentDocument;
            if (doc && doc.body && typeof ResizeObserver !== "undefined") {
              ro = new ResizeObserver(syncHeight);
              ro.observe(doc.body);
            }
          } catch (err) {
            // Ignore cross-origin errors
          }
        });
      }

      body.appendChild(iframe);
    }

    if (mode === "lazy") {
      body.innerHTML = `
        <div class="a256s-embed-placeholder" style="min-height:${Math.min(defaultHeight, 440)}px">
          <div class="a256s-embed-placeholder-inner">
            ${badge ? `<span class="a256s-embed-badge">${badge}</span>` : ""}
            <button type="button" class="a256s-embed-load-btn">${buttonText}</button>
            ${hint ? `<p class="a256s-embed-hint">${hint}</p>` : ""}
          </div>
        </div>
      `;
      const loadBtn = body.querySelector(".a256s-embed-load-btn");
      loadBtn.addEventListener("click", mountIframe);
    } else {
      mountIframe();
    }

    fsBtn.addEventListener("click", () => {
      if (!iframe) mountIframe();
      if (!document.fullscreenElement) {
        root.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    document.addEventListener("fullscreenchange", () => {
      const active = document.fullscreenElement === root;
      fsBtn.textContent = active ? "退出全屏" : "全屏查看";
      if (!active && autoHeight) {
        window.setTimeout(syncHeight, 100);
      }
    });
  }

  function initAll() {
    document.querySelectorAll(".a256s-embed-frame").forEach(initEmbedFrame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
