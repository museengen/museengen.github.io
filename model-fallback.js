// User-facing fallback for the recorded research viewers. No model data or outputs are changed.
(function () {
  "use strict";
  const config = document.currentScript.dataset;
  let shown = false;
  function showFallback(reason) {
    if (shown) return;
    shown = true;
    if (reason) console.error("Interactive model viewer unavailable:", reason);
    const root = document.createElement("section");
    root.id = "meg-model-fallback";
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", "Static model preview");
    const style = document.createElement("style");
    style.textContent = [
      "#meg-model-fallback{position:fixed;inset:0;z-index:9999;overflow:auto;display:flex;align-items:flex-start;justify-content:center;padding:clamp(12px,4vw,40px);background:#f4f6f8;color:#1f2933;font:16px/1.55 system-ui,sans-serif;box-sizing:border-box}",
      "#meg-model-fallback .fallback-panel{width:min(100%,960px);box-sizing:border-box;margin:auto;border:1px solid #d2d9df;background:white;border-radius:12px;padding:clamp(16px,3vw,28px)}",
      "#meg-model-fallback h1{font:600 clamp(22px,3.5vw,34px)/1.2 system-ui,sans-serif;margin:0 0 12px;color:#1f2933}",
      "#meg-model-fallback p{margin:10px 0 14px;color:#394957}",
      "#meg-model-fallback img{display:block;width:100%;height:auto;max-height:53vh;object-fit:contain;border:1px solid #d2d9df;border-radius:8px;background:#e9edf0}",
      "#meg-model-fallback figure{margin:18px 0}",
      "#meg-model-fallback figcaption{font-size:14px;color:#4b5967;margin-top:8px}",
      "#meg-model-fallback .fallback-actions{display:flex;flex-wrap:wrap;gap:10px}",
      "#meg-model-fallback a,#meg-model-fallback button{display:inline-flex;align-items:center;min-height:40px;box-sizing:border-box;border:1px solid #526779;border-radius:6px;padding:8px 14px;color:#344c60;background:white;cursor:pointer;text-decoration:none;font:600 15px/1.25 system-ui,sans-serif}",
      "#meg-model-fallback a:first-child{color:white;background:#40566d}",
      "#meg-model-fallback a:focus-visible,#meg-model-fallback button:focus-visible{outline:3px solid #627b95;outline-offset:2px}"
    ].join("\n");
    root.append(style);
    const panel = document.createElement("div");
    panel.className = "fallback-panel";
    const h = document.createElement("h1");
    h.textContent = config.title || "Physiological research model";
    const p = document.createElement("p");
    p.textContent = "The interactive 3D viewer could not start or render in this browser. You can still view this recorded static preview.";
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.src = config.preview;
    img.alt = config.alt || "Static research simulation preview";
    img.width = 960; img.height = 600;
    const caption = document.createElement("figcaption");
    caption.textContent = config.caption || "Recorded research simulation preview, not a live or clinically validated model.";
    fig.append(img, caption);
    const actions = document.createElement("div");
    actions.className = "fallback-actions";
    const gallery = document.createElement("a");
    gallery.href = "/explore.html#models"; gallery.textContent = "Back to Human Body Model";
    const research = document.createElement("a");
    research.href = "/explore.html#results"; research.textContent = "Research and results";
    const retry = document.createElement("button");
    retry.type = "button"; retry.textContent = "Retry interactive viewer";
    retry.addEventListener("click", () => location.reload());
    actions.append(gallery, research, retry);
    panel.append(h, p, fig, actions);
    root.append(panel);
    document.body.append(root);
  }
  window.megShowModelFallback = showFallback;
  window.addEventListener("error", (event) => {
    if (!event.message && event.target?.tagName !== "SCRIPT") return;
    showFallback(event.message || "A viewer dependency could not load.");
  }, true);
  window.addEventListener("unhandledrejection", (event) => {
    showFallback(String(event.reason?.message || event.reason || "Viewer initialization failed."));
  });
  document.getElementById("gl")?.addEventListener("webglcontextlost", () => {
    showFallback("WebGL rendering context was lost.");
  });
})();
