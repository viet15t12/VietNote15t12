/* Bilingual helper: 3 reading modes (EN / EN-VI / VI) + selection popup in EN mode.
 * Translations are already embedded in the page (no browser translate). */
(function () {
  "use strict";

  var MODE_KEY = "bi-mode";
  var LEGACY_KEY = "bi-show-vi";
  var HEADINGS = "h1,h2,h3,h4,h5,h6";
  var MODES = [
    { id: "en", label: "EN", title: "100% tiếng Anh (quét chọn để xem bản dịch tiếng Việt)" },
    { id: "bi", label: "EN/VI", title: "Song ngữ Anh - Việt" },
    { id: "vi", label: "VI", title: "100% tiếng Việt" }
  ];

  var currentMode = "en";
  var buttons = {};
  var popup = null;
  var timer = null;
  var mouseDown = false;

  function loadMode() {
    try {
      var saved = localStorage.getItem(MODE_KEY);
      if (saved === "en" || saved === "bi" || saved === "vi") return saved;
      if (localStorage.getItem(LEGACY_KEY) === "1") return "bi";
    } catch (e) { /* ignore */ }
    return "en";
  }

  function saveMode(mode) {
    try { localStorage.setItem(MODE_KEY, mode); } catch (e) { /* ignore */ }
  }

  function esc(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function hidePopup() {
    if (popup) {
      popup.remove();
      popup = null;
    }
  }

  function setMode(mode) {
    currentMode = mode;
    document.body.dataset.biMode = mode;
    document.body.classList.toggle("show-vi", mode === "bi");
    MODES.forEach(function (m) {
      if (buttons[m.id]) {
        buttons[m.id].setAttribute("aria-pressed", m.id === mode ? "true" : "false");
      }
    });
    hidePopup();
  }

  /* Which translated blocks does this selection touch? (Used in EN mode only.) */
  function collect(range) {
    var anc = range.commonAncestorContainer;
    var root = anc.nodeType === 1 ? anc : anc.parentElement;
    if (!root || !root.closest(".md-content__inner")) return [];
    if (root.closest(".vi, .bi-popup")) return [];

    var single = root.closest(".bi") || root.closest(HEADINGS);
    var candidates = single
      ? [single]
      : Array.prototype.slice
          .call(root.querySelectorAll(".bi, " + HEADINGS))
          .filter(function (el) { return range.intersectsNode(el); });

    var items = [];
    candidates.forEach(function (el) {
      if (items.length >= 10) return;
      if (el.classList.contains("bi")) {
        var v = el.querySelector(".vi");
        if (v) items.push(v.innerHTML);
      } else {
        var h = el.querySelector(".vi-h");
        if (h && h.dataset.vi) items.push(esc(h.dataset.vi));
      }
    });
    return items;
  }

  function showPopup(items, rect) {
    hidePopup();
    popup = document.createElement("div");
    popup.className = "bi-popup";
    popup.setAttribute("role", "note");
    popup.innerHTML = items
      .map(function (h) {
        return '<div class="bi-popup-item"><span class="bi-popup-label">Tiếng Việt</span>' + h + "</div>";
      })
      .join("");
    document.body.appendChild(popup);

    var sx = window.pageXOffset, sy = window.pageYOffset;
    var vw = document.documentElement.clientWidth;
    var pw = popup.offsetWidth, ph = popup.offsetHeight;
    var left = Math.min(Math.max(8, rect.left + sx), sx + vw - pw - 8);
    var top = rect.bottom + sy + 8;
    if (rect.bottom + ph + 16 > window.innerHeight && rect.top - ph - 8 > 0) {
      top = rect.top + sy - ph - 8;
    }
    popup.style.left = left + "px";
    popup.style.top = top + "px";
  }

  function check() {
    // Only show Vietnamese popup when in EN mode.
    if (currentMode !== "en") {
      hidePopup();
      return;
    }
    var sel = window.getSelection();
    if (sel && sel.anchorNode && popup && popup.contains(sel.anchorNode)) return;
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed || !sel.toString().trim()) {
      hidePopup();
      return;
    }
    var range = sel.getRangeAt(0);
    var rect = range.getBoundingClientRect();
    var items = collect(range);
    if (!items.length || (rect.width === 0 && rect.height === 0)) {
      hidePopup();
      return;
    }
    showPopup(items, rect);
  }

  function schedule(ms) {
    clearTimeout(timer);
    timer = setTimeout(check, ms);
  }

  function init() {
    // Monolingual pages have nothing to translate: no switcher, no popup.
    if (!document.querySelector(".bi, .vi-h")) return;

    var switcher = document.createElement("div");
    switcher.className = "bi-switcher";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Chế độ ngôn ngữ");

    MODES.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bi-mode-btn";
      b.textContent = m.label;
      b.title = m.title;
      b.addEventListener("click", function () {
        saveMode(m.id);
        setMode(m.id);
      });
      buttons[m.id] = b;
      switcher.appendChild(b);
    });

    var header = document.querySelector(".md-header__inner");
    if (header) {
      header.insertBefore(switcher, header.querySelector(".md-search"));
    } else {
      switcher.classList.add("bi-float");
      document.body.appendChild(switcher);
    }

    setMode(loadMode());

    document.addEventListener("mousedown", function (e) {
      if (popup && popup.contains(e.target)) return;
      mouseDown = true;
      hidePopup();
    });
    document.addEventListener("mouseup", function () {
      mouseDown = false;
      schedule(10);
    });
    document.addEventListener("touchend", function () { schedule(400); });
    document.addEventListener("keyup", function (e) {
      if (e.key === "Shift" || e.key.indexOf("Arrow") === 0) schedule(200);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hidePopup();
    });
    document.addEventListener("selectionchange", function () {
      if (!mouseDown) schedule(350);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
