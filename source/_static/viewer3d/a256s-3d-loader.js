(function () {
  "use strict";

  function initViewerCard(root) {
    if (root.dataset.viewerBound) return;
    root.dataset.viewerBound = "1";

    const engineUrl = root.dataset.engineUrl;
    const posterUrl = root.dataset.posterUrl || "";
    const modelLabel = root.dataset.modelLabel || "A256S 3D 模型";
    const modelSize = root.dataset.modelSize || "";

    root.innerHTML = `
      <div class="a256s-3d-stage">
        <div class="a256s-3d-cover">
          ${posterUrl ? `<img class="a256s-3d-poster" src="${posterUrl}" alt="${modelLabel}" />` : ""}
          <div class="a256s-3d-cover-overlay">
            <div class="a256s-3d-cover-meta">
              <span class="a256s-3d-badge">WebGL 3D 交互模型</span>
              ${modelSize ? `<span class="a256s-3d-size">${modelSize}</span>` : ""}
            </div>
            <button type="button" class="a256s-3d-load-btn">点击加载 3D 交互视图</button>
            <p class="a256s-3d-cover-hint">支持 360° 自由旋转、滚轮缩放及顶/底/前/侧多视角一键切换</p>
          </div>
        </div>
        <div class="a256s-3d-canvas-wrap" hidden>
          <div class="a256s-3d-loading">
            <div class="a256s-3d-spinner"></div>
            <div class="a256s-3d-progress-text">正在初始化 3D 引擎...</div>
            <div class="a256s-3d-progress-bar"><div class="a256s-3d-progress-fill"></div></div>
          </div>
        </div>
      </div>
      <div class="a256s-3d-toolbar" hidden>
        <div class="a256s-3d-btn-group" role="group" aria-label="视角切换">
          <button type="button" data-view="iso" class="is-active">等轴测</button>
          <button type="button" data-view="top">顶视</button>
          <button type="button" data-view="bottom">底视</button>
          <button type="button" data-view="front">前视</button>
          <button type="button" data-view="side">侧视</button>
        </div>
        <div class="a256s-3d-btn-group">
          <button type="button" data-action="autorotate" title="开启或暂停自动旋转">自动旋转</button>
          <button type="button" data-action="reset" title="重置视角">重置</button>
          <button type="button" data-action="fullscreen" title="全屏查看">全屏</button>
        </div>
      </div>
      <div class="a256s-3d-footer">
        <span>左键拖拽旋转 · 滚轮缩放 · 右键平移</span>
        <span>${modelLabel}</span>
      </div>
    `;

    const coverEl = root.querySelector(".a256s-3d-cover");
    const loadBtn = root.querySelector(".a256s-3d-load-btn");
    const canvasWrap = root.querySelector(".a256s-3d-canvas-wrap");
    const loadingEl = root.querySelector(".a256s-3d-loading");
    const toolbarEl = root.querySelector(".a256s-3d-toolbar");

    loadBtn.addEventListener("click", async () => {
      coverEl.hidden = true;
      canvasWrap.hidden = false;
      toolbarEl.hidden = false;
      try {
        const mod = await import(new URL(engineUrl, window.location.href).href);
        mod.mountViewer(root);
      } catch (err) {
        console.error("Failed to load 3D viewer engine:", err);
        loadingEl.innerHTML =
          '<div class="a256s-3d-error">3D 查看器脚本加载失败（注意：请通过本地 HTTP 服务如 <code>make serve</code> 或在线网址打开，不要直接双击 file:// 打开）。</div>';
      }
    });
  }

  function initAll() {
    document.querySelectorAll(".a256s-3d-viewer").forEach(initViewerCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
