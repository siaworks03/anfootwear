/* ==========================================================
   AN Footwear
   1. Name split into letters (gold sheen runs across them)
   2. Rotating taglines
   3. Card spotlight and tap ripple
   4. Call buttons: copy the number on desktop, call on phones
   5. Pointer parallax on the satin, emblem and floating footwear
   6. Gold sparkles on a canvas
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Name letters ---------- */
  var name = document.querySelector(".name");
  if (name) {
    var text = name.textContent.trim();
    var letters = [];
    name.setAttribute("aria-label", text);
    name.textContent = "";

    text.split("").forEach(function (ch, i) {
      var s = document.createElement("span");
      s.className = ch === " " ? "ch sp" : "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i);
      if (ch !== " ") s.textContent = ch;
      name.appendChild(s);
      letters.push(s);
    });

    // each letter needs its own x position so the gradient lines up across the word
    var measure = function () {
      letters.forEach(function (s) {
        s.style.setProperty("--x", s.offsetLeft + "px");
      });
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
  }

  /* ---------- 2. Rotating taglines ---------- */
  var lines = document.querySelectorAll(".tagline .tl");
  if (lines.length) {
    var current = 0;
    lines[0].classList.add("is-on");

    if (lines.length > 1 && !reduceMotion) {
      setInterval(function () {
        if (document.hidden) return;
        var out = lines[current];
        current = (current + 1) % lines.length;
        var incoming = lines[current];

        out.classList.remove("is-on");
        out.classList.add("is-out");
        setTimeout(function () {
          out.classList.remove("is-out");
        }, 520);

        incoming.classList.remove("is-out");
        incoming.classList.add("is-on");
      }, 3400);
    }
  }

  /* ---------- 3. Card spotlight and ripple ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    if (finePointer) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    }

    if (!reduceMotion) {
      card.addEventListener("pointerdown", function (e) {
        var r = card.getBoundingClientRect();
        var d = Math.max(r.width, r.height) * 2;
        var rip = document.createElement("span");
        rip.className = "ripple";
        rip.style.width = rip.style.height = d + "px";
        rip.style.left = e.clientX - r.left - d / 2 + "px";
        rip.style.top = e.clientY - r.top - d / 2 + "px";
        card.appendChild(rip);
        rip.addEventListener("animationend", function () {
          rip.remove();
        });
      });
    }
  });

  /* ---------- 4. Call buttons ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1900);
  }

  document.querySelectorAll("[data-call]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (!finePointer) return; // phones and tablets: let the tel: link place the call
      e.preventDefault(); // desktops can't place calls, so copy the number instead

      var number = btn.getAttribute("data-call");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(number).then(
          function () {
            showToast("Number copied");
          },
          function () {
            window.location.href = btn.href;
          }
        );
      } else {
        window.location.href = btn.href;
      }
    });
  });

  /* ---------- 5. Pointer parallax ---------- */
  var stage = document.getElementById("stage");
  if (stage && finePointer && !reduceMotion) {
    var moving = false;
    window.addEventListener("pointermove", function (e) {
      if (moving) return;
      moving = true;
      window.requestAnimationFrame(function () {
        var x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        var y = (e.clientY / window.innerHeight - 0.5) * 2;
        var px = (-x * 10).toFixed(1) + "px";
        var py = (-y * 8).toFixed(1) + "px";
        stage.style.setProperty("--px", px);
        stage.style.setProperty("--py", py);
        // the footwear floating outside the card follows the pointer too
        document.documentElement.style.setProperty("--px", px);
        document.documentElement.style.setProperty("--py", py);
        moving = false;
      });
    });
  }

  /* ---------- 6. Gold sparkles ---------- */
  var canvas = document.getElementById("sparks");
  if (!canvas || reduceMotion) return;

  var ctx = canvas.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0;
  var h = 0;
  var specks = [];
  var raf = null;
  var last = 0;
  var COUNT = window.innerWidth < 640 ? 14 : 24;

  // draw one four-point star once, then stamp it (no blur, no per-frame gradients)
  var sprite = document.createElement("canvas");
  sprite.width = sprite.height = 48;
  var sc = sprite.getContext("2d");
  sc.translate(24, 24);
  var g = sc.createRadialGradient(0, 0, 0, 0, 0, 24);
  g.addColorStop(0, "rgba(255, 249, 232, 1)");
  g.addColorStop(0.4, "rgba(240, 216, 160, 0.95)");
  g.addColorStop(1, "rgba(217, 191, 138, 0)");
  sc.fillStyle = g;
  sc.beginPath();
  sc.moveTo(0, -23);
  sc.quadraticCurveTo(2, -2, 23, 0);
  sc.quadraticCurveTo(2, 2, 0, 23);
  sc.quadraticCurveTo(-2, 2, -23, 0);
  sc.quadraticCurveTo(-2, -2, 0, -23);
  sc.fill();

  function resize() {
    var nw = window.innerWidth;
    var nh = window.innerHeight;
    if (nw === w && nh === h) return;
    w = nw;
    h = nh;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    specks.forEach(function (p) {
      if (p.x > w) p.x = Math.random() * w;
    });
  }

  function makeSpeck(startAnywhere) {
    return {
      x: Math.random() * w,
      y: startAnywhere ? Math.random() * h : h + 20,
      size: 7 + Math.random() * 11,
      vy: 0.12 + Math.random() * 0.32,
      sway: 6 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.7,
      tw: Math.random() * Math.PI * 2
    };
  }

  function frame(t) {
    var dt = last ? Math.min(t - last, 50) : 16.7;
    last = t;
    var s = t / 1000;

    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < specks.length; i++) {
      var p = specks[i];
      p.y -= p.vy * (dt / 16.7);
      if (p.y < -20) specks[i] = p = makeSpeck(false);

      var x = p.x + Math.sin(s * p.speed + p.phase) * p.sway;
      var a = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(s * 1.7 + p.tw));
      var size = p.size * (0.75 + 0.25 * Math.sin(s * 1.7 + p.tw));

      ctx.globalAlpha = a;
      ctx.drawImage(sprite, x - size / 2, p.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
    raf = window.requestAnimationFrame(frame);
  }

  function start() {
    if (!raf) {
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
  }

  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = null;
  }

  resize();
  for (var i = 0; i < COUNT; i++) specks.push(makeSpeck(true));
  start();

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
})();
