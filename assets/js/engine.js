// HyperFrames 2.5D Roblox-Anime Hybrid Character & VFX Engine (1280x720, deterministic)
window.HFEngine = (function () {
  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, p) {
    return a + (b - a) * clamp(p, 0, 1);
  }

  function easeOut(p) {
    p = clamp(p, 0, 1);
    return 1 - Math.pow(1 - p, 3);
  }

  // Exact mapped cutout metadata (mouth/eye % on each PNG)
  var CHAR_META = {
    sora: {
      src: "assets/images/cut_sora.png",
      aspect: 900 / 983,
      legCol: "#0f172a",
      bootCol: "#0e3b42",
      trimCol: "#eab308",
      capeCol: "#114b54",
      auraCol: "#22f59a",
      mouthX: 53.5, mouthY: 42.2, mouthW: 9.5, mouthSkin: "#edc6a0",
      eyeL: [44.5, 33.0], eyeR: [61.5, 33.0], eyeW: 8.5, eyeSkin: "#f1cea8"
    },
    sora_village: {
      src: "assets/images/cut_sora_village.png",
      aspect: 900 / 983,
      legCol: "#4a3321",
      bootCol: "#2d1d12",
      trimCol: "#d4a359",
      capeCol: "#5c4028",
      auraCol: "#4ade80",
      mouthX: 53.5, mouthY: 42.2, mouthW: 9.5, mouthSkin: "#edc6a0",
      eyeL: [44.5, 33.0], eyeR: [61.5, 33.0], eyeW: 8.5, eyeSkin: "#f1cea8"
    },
    sora_awake: {
      src: "assets/images/cut_sora_awake.png",
      aspect: 900 / 983,
      legCol: "#0c1922",
      bootCol: "#0e4d4f",
      trimCol: "#22f59a",
      capeCol: "#0d595e",
      auraCol: "#22f59a",
      mouthX: 53.5, mouthY: 42.2, mouthW: 9.5, mouthSkin: "#edc6a0",
      eyeL: [44.5, 33.0], eyeR: [61.5, 33.0], eyeW: 8.5, eyeSkin: "#f1cea8"
    },
    cade: {
      src: "assets/images/cut_cade.png",
      aspect: 951 / 976,
      legCol: "#1c1917",
      bootCol: "#7f1d1d",
      trimCol: "#f97316",
      capeCol: "#7f1d1d",
      auraCol: "#ff4d2e",
      mouthX: 53.5, mouthY: 42.2, mouthW: 8.5, mouthSkin: "#e7b98f",
      eyeL: [46.5, 32.5], eyeR: [59.5, 32.5], eyeW: 7.5, eyeSkin: "#ecc29c"
    },
    cade_noble: {
      src: "assets/images/cut_cade_noble.png",
      aspect: 951 / 976,
      legCol: "#2b1616",
      bootCol: "#991b1b",
      trimCol: "#facc15",
      capeCol: "#991b1b",
      auraCol: "#f59e0b",
      mouthX: 53.5, mouthY: 42.2, mouthW: 8.5, mouthSkin: "#e7b98f",
      eyeL: [46.5, 32.5], eyeR: [59.5, 32.5], eyeW: 7.5, eyeSkin: "#ecc29c"
    },
    yuna: {
      src: "assets/images/cut_yuna_clean.png",
      aspect: 277 / 380,
      legCol: "#1e1b4b",
      bootCol: "#3b0764",
      trimCol: "#fde047",
      capeCol: "#4c1d95",
      auraCol: "#fde047",
      mouthX: 31.0, mouthY: 38.8, mouthW: 8.5, mouthSkin: "#f5d3b3",
      eyeL: [21.5, 30.8], eyeR: [39.5, 30.8], eyeW: 9.0, eyeSkin: "#f5d3b3"
    }
  };

  // Create a hybrid 2.5D actor anchored at feet center (x, y) on the 1280x720 stage
  // heightPx = total standing height of character in px
  function createActor(parent, id, variant, heightPx, opts) {
    opts = opts || {};
    var m = CHAR_META[variant];
    var bustH = Math.round(heightPx * 0.72);
    var bustW = Math.round(bustH * m.aspect);
    var legH = Math.round(heightPx * 0.36);
    var legW = Math.round(heightPx * 0.145);

    var root = document.createElement("div");
    root.id = id;
    root.style.position = "absolute";
    root.style.left = "0px";
    root.style.top = "0px";
    root.style.width = "0px";
    root.style.height = "0px";
    root.style.pointerEvents = "none";

    // Ground contact shadow
    var shadow = document.createElement("div");
    shadow.style.position = "absolute";
    shadow.style.left = (-bustW * 0.42) + "px";
    shadow.style.top = "-14px";
    shadow.style.width = (bustW * 0.84) + "px";
    shadow.style.height = "26px";
    shadow.style.borderRadius = "50%";
    shadow.style.background = "radial-gradient(ellipse at center, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0) 78%)";
    root.appendChild(shadow);

    // Character facing/flip container (feet pivot at 0,0)
    var inner = document.createElement("div");
    inner.style.position = "absolute";
    inner.style.left = "0px";
    inner.style.top = "0px";
    inner.style.transformOrigin = "0px 0px";
    root.appendChild(inner);

    // Energy Aura behind actor
    var aura = document.createElement("div");
    aura.style.position = "absolute";
    aura.style.left = (-bustW * 0.62) + "px";
    aura.style.top = (-heightPx * 1.12) + "px";
    aura.style.width = (bustW * 1.24) + "px";
    aura.style.height = (heightPx * 1.18) + "px";
    aura.style.borderRadius = "50%";
    aura.style.background = "radial-gradient(ellipse at center, " + m.auraCol + "88 0%, " + m.auraCol + "33 48%, rgba(0,0,0,0) 74%)";
    aura.style.opacity = "0";
    aura.style.mixBlendMode = "screen";
    inner.appendChild(aura);

    // Animated flowing cape behind legs/torso (optional via opts.cape)
    var cape = null;
    if (opts.cape) {
      cape = document.createElement("div");
      cape.style.position = "absolute";
      cape.style.left = (-bustW * 0.34) + "px";
      cape.style.top = (-heightPx * 0.62) + "px";
      cape.style.width = (bustW * 0.68) + "px";
      cape.style.height = (heightPx * 0.56) + "px";
      cape.style.borderRadius = "14px 14px 28px 28px";
      cape.style.background = "linear-gradient(180deg, " + m.capeCol + " 0%, #090d16 100%)";
      cape.style.borderBottom = "4px solid " + m.trimCol;
      cape.style.transformOrigin = "50% 0%";
      cape.style.opacity = "0.95";
      cape.style.boxShadow = "0 12px 24px rgba(0,0,0,0.45)";
      inner.appendChild(cape);
    }

    // 3D-shaded articulated leg helper
    function makeLeg(xOff) {
      var leg = document.createElement("div");
      leg.style.position = "absolute";
      leg.style.left = (xOff - legW / 2) + "px";
      leg.style.top = (-legH) + "px";
      leg.style.width = legW + "px";
      leg.style.height = legH + "px";
      leg.style.borderRadius = "7px";
      leg.style.background = "linear-gradient(90deg, #07090f 0%, " + m.legCol + " 28%, " + m.legCol + " 70%, #07090f 100%)";
      leg.style.border = "2px solid rgba(255,255,255,0.08)";
      leg.style.boxShadow = "inset 0 6px 10px rgba(0,0,0,0.65), 0 4px 10px rgba(0,0,0,0.4)";
      leg.style.transformOrigin = "50% 8%";

      var boot = document.createElement("div");
      boot.style.position = "absolute";
      boot.style.left = "-2px";
      boot.style.right = "-2px";
      boot.style.bottom = "-2px";
      boot.style.height = Math.round(legH * 0.34) + "px";
      boot.style.borderRadius = "5px 5px 8px 8px";
      boot.style.background = "linear-gradient(180deg, " + m.bootCol + " 0%, #06090e 100%)";
      boot.style.borderTop = "3px solid " + m.trimCol;
      leg.appendChild(boot);
      return leg;
    }

    var legL = makeLeg(-legW * 0.62);
    var legR = makeLeg(legW * 0.62);
    inner.appendChild(legL);
    inner.appendChild(legR);

    // Body/bust wrapper (real 3D Roblox-anime cutout PNG!)
    var bustWrap = document.createElement("div");
    bustWrap.style.position = "absolute";
    bustWrap.style.left = (-bustW / 2) + "px";
    bustWrap.style.top = (-legH - bustH * 0.90) + "px";
    bustWrap.style.width = bustW + "px";
    bustWrap.style.height = bustH + "px";
    bustWrap.style.transformOrigin = "50% 78%";

    var img = document.createElement("img");
    img.src = m.src;
    img.alt = id;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.display = "block";
    bustWrap.appendChild(img);

    // Optional Royal Gold Crown for Cade Noble
    if (opts.crown) {
      var crown = document.createElement("div");
      crown.style.position = "absolute";
      crown.style.left = "39%";
      crown.style.top = "1%";
      crown.style.width = "26%";
      crown.style.height = "12%";
      crown.style.background = "linear-gradient(180deg, #fef08a 0%, #eab308 65%, #a16207 100%)";
      crown.style.clipPath = "polygon(0% 100%, 5% 20%, 28% 60%, 50% 0%, 72% 60%, 95% 20%, 100% 100%)";
      crown.style.boxShadow = "0 0 18px rgba(250,204,21,0.85)";
      bustWrap.appendChild(crown);
    }

    // Talking mouth overlay (positioned at exact PNG % coordinates)
    var mouth = document.createElement("div");
    mouth.style.position = "absolute";
    mouth.style.left = m.mouthX + "%";
    mouth.style.top = m.mouthY + "%";
    mouth.style.width = m.mouthW + "%";
    mouth.style.height = "0%";
    mouth.style.transform = "translate(-50%, -50%)";
    mouth.style.borderRadius = "40% 40% 55% 55%";
    mouth.style.background = "radial-gradient(ellipse at 50% 35%, #5c1018 0%, #2a0409 85%)";
    mouth.style.border = "1.5px solid #3a1a1a";
    mouth.style.opacity = "0";
    bustWrap.appendChild(mouth);

    // Eyelid blink overlays
    function makeLid(pos) {
      var lid = document.createElement("div");
      lid.style.position = "absolute";
      lid.style.left = pos[0] + "%";
      lid.style.top = pos[1] + "%";
      lid.style.width = m.eyeW + "%";
      lid.style.height = "5.8%";
      lid.style.transform = "translate(-50%, -50%) scaleY(0)";
      lid.style.borderRadius = "35%";
      lid.style.background = m.eyeSkin;
      lid.style.borderBottom = "2px solid #2b1810";
      return lid;
    }
    var lidL = makeLid(m.eyeL);
    var lidR = makeLid(m.eyeR);
    bustWrap.appendChild(lidL);
    bustWrap.appendChild(lidR);

    inner.appendChild(bustWrap);
    parent.appendChild(root);

    // Helper: place & animate actor deterministically at frame time t
    function update(optsU) {
      var x = optsU.x || 0;
      var y = optsU.y || 0;
      var jump = optsU.jump || 0; // positive = up
      var facing = optsU.facing === -1 ? -1 : 1;
      var scale = optsU.scale || 1;
      var rot = optsU.rot || 0;
      var opacity = optsU.opacity === undefined ? 1 : optsU.opacity;
      var walk = optsU.walk || 0; // amplitude 0..1
      var t = optsU.t || 0;
      var kneel = optsU.kneel || 0; // 0..1
      var talk = optsU.talk || false;
      var auraOp = optsU.aura || 0;
      var squash = optsU.squash || 0; // +squash wider, -stretch taller
      var flash = optsU.flash || 0; // 0..1 white/hit tint
      var seedOff = optsU.seed || 0;

      root.style.opacity = opacity.toFixed(3);
      root.style.transform = "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0)";

      // Shadow reacts to jump height
      var shScale = clamp(1 - jump / 360, 0.35, 1.0) * scale;
      shadow.style.transform = "scale(" + shScale.toFixed(2) + ", " + (shScale * 0.9).toFixed(2) + ")";
      shadow.style.opacity = clamp(0.95 - jump / 400, 0.25, 0.95).toFixed(2);

      var sx = facing * scale * (1 + squash * 0.14);
      var sy = scale * (1 - squash * 0.14);
      var breathY = Math.sin(t * 3.1 + seedOff) * 3.5;
      var walkBob = walk > 0 ? Math.abs(Math.sin(t * 10.5 + seedOff)) * 9 * walk : 0;
      var kneelDrop = kneel * (legH * 0.56);

      inner.style.transform = "translate3d(0px, " + (-jump - walkBob + kneelDrop).toFixed(1) + "px, 0) scale(" + sx.toFixed(3) + ", " + sy.toFixed(3) + ") rotate(" + rot.toFixed(1) + "deg)";

      // Walking / kneeling leg swing
      var swing = walk > 0 ? Math.sin(t * 10.5 + seedOff) * 28 * walk : 0;
      if (kneel > 0.05) {
        legL.style.transform = "rotate(" + (kneel * 55).toFixed(1) + "deg) scaleY(" + (1 - kneel * 0.38).toFixed(2) + ")";
        legR.style.transform = "rotate(" + (-kneel * 42).toFixed(1) + "deg) scaleY(" + (1 - kneel * 0.42).toFixed(2) + ")";
      } else {
        legL.style.transform = "rotate(" + swing.toFixed(1) + "deg)";
        legR.style.transform = "rotate(" + (-swing).toFixed(1) + "deg)";
      }

      // Secondary upper-body tilt & breath
      var torsoTilt = walk * 5 + Math.sin(t * 10.5 + seedOff) * 2 * walk + kneel * 6;
      bustWrap.style.transform = "translate3d(0px, " + (breathY + kneel * 6).toFixed(1) + "px, 0) rotate(" + torsoTilt.toFixed(1) + "deg)";

      // Flowing cape physics
      if (cape) {
        var cWave = 6 + walk * 24 + Math.sin(t * 6.5 + seedOff) * (6 + walk * 14);
        cape.style.transform = "skewX(" + (-cWave * 0.7).toFixed(1) + "deg) scaleY(" + (1 + walk * 0.06).toFixed(2) + ")";
      }

      // Aura pulse
      aura.style.opacity = clamp(auraOp * (0.82 + Math.sin(t * 9.0) * 0.18), 0, 1).toFixed(2);
      aura.style.transform = "scale(" + (0.95 + Math.sin(t * 7.0) * 0.08).toFixed(2) + ")";

      // Hit flash filter on bust image
      if (flash > 0.02) {
        img.style.filter = "brightness(" + (1 + flash * 1.9).toFixed(2) + ") contrast(" + (1 + flash * 0.3).toFixed(2) + ")";
      } else {
        img.style.filter = "none";
      }

      // Talking mouth lip-sync
      if (talk) {
        var wave = Math.abs(Math.sin(t * 21.0 + seedOff) * 0.65 + Math.sin(t * 34.0) * 0.35);
        mouth.style.height = (1.6 + wave * 3.8).toFixed(2) + "%";
        mouth.style.opacity = "0.95";
      } else {
        mouth.style.opacity = "0";
      }

      // Deterministic eye blink every ~3.4s
      var bp = (t + seedOff * 0.7) % 3.4;
      var blink = bp > 3.24 ? Math.sin(((bp - 3.24) / 0.16) * Math.PI) : 0;
      lidL.style.transform = "translate(-50%, -50%) scaleY(" + blink.toFixed(2) + ")";
      lidR.style.transform = "translate(-50%, -50%) scaleY(" + blink.toFixed(2) + ")";
    }

    return {
      root: root,
      inner: inner,
      img: img,
      update: update,
      setVariant: function (v) {
        var nm = CHAR_META[v];
        if (nm && img.src.indexOf(nm.src) === -1) {
          img.src = nm.src;
        }
      }
    };
  }

  // Build Grand Arbiter (Academy Judge) - rich 3D-shaded hooded armored figure
  function createArbiter(parent, id, heightPx) {
    var root = document.createElement("div");
    root.id = id;
    root.style.position = "absolute";
    root.style.left = "0px"; root.style.top = "0px";
    root.style.pointerEvents = "none";
    var w = Math.round(heightPx * 0.56);
    var h = heightPx;

    root.innerHTML =
      '<div style="position:absolute;left:' + (-w * 0.6) + 'px;top:-12px;width:' + (w * 1.2) + 'px;height:24px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,0.65),rgba(0,0,0,0) 75%)"></div>' +
      '<svg width="' + w + '" height="' + h + '" viewBox="-110 -340 220 350" style="position:absolute;left:' + (-w / 2) + 'px;top:' + (-h) + 'px;overflow:visible">' +
        '<defs>' +
          '<linearGradient id="' + id + '-robe" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0%" stop-color="#0a0f1c"/><stop offset="45%" stop-color="#1e293b"/><stop offset="100%" stop-color="#050811"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + id + '-gold" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#b45309"/>' +
          '</linearGradient>' +
        '</defs>' +
        // Flowing obsidian-gold cloak
        '<path d="M-58,-220 L58,-220 L84,0 L-84,0 Z" fill="url(#' + id + '-robe)" stroke="url(#' + id + '-gold)" stroke-width="5"/>' +
        '<path d="M-20,-215 L0,-10 L20,-215" fill="none" stroke="url(#' + id + '-gold)" stroke-width="4" opacity="0.85"/>' +
        // Pauldrons
        '<path d="M-84,-208 Q-60,-238 -36,-205 L-42,-168 L-88,-178 Z" fill="#1e293b" stroke="url(#' + id + '-gold)" stroke-width="4"/>' +
        '<path d="M84,-208 Q60,-238 36,-205 L42,-168 L88,-178 Z" fill="#1e293b" stroke="url(#' + id + '-gold)" stroke-width="4"/>' +
        // Hood & shadow face
        '<path d="M-54,-220 L-62,-285 Q0,-342 62,-285 L54,-220 Z" fill="url(#' + id + '-robe)" stroke="url(#' + id + '-gold)" stroke-width="4"/>' +
        '<ellipse cx="0" cy="-262" rx="34" ry="38" fill="#04060c"/>' +
        // Subtle glowing amber eyes
        '<ellipse id="' + id + '-eL" cx="-13" cy="-268" rx="6" ry="3.5" fill="#fde047"/>' +
        '<ellipse id="' + id + '-eR" cx="13" cy="-268" rx="6" ry="3.5" fill="#fde047"/>' +
        // Dignified flowing white wizard beard + mustache
        '<path d="M-18,-252 Q0,-257 18,-252 L24,-222 Q12,-206 0,-186 Q-12,-206 -24,-222 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<path d="M-14,-248 Q0,-240 14,-248" fill="none" stroke="#cbd5e1" stroke-width="2"/>' +
        // Floating Rank Scroll
        '<g id="' + id + '-scroll" transform="translate(88, -160)">' +
          '<rect x="-24" y="-34" width="48" height="68" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
          '<rect x="-30" y="-40" width="60" height="9" rx="4" fill="#b45309"/>' +
          '<rect x="-30" y="31" width="60" height="9" rx="4" fill="#b45309"/>' +
          '<line x1="-14" y1="-16" x2="14" y2="-16" stroke="#b45309" stroke-width="2.5"/>' +
          '<line x1="-14" y1="-4" x2="14" y2="-4" stroke="#b45309" stroke-width="2.5"/>' +
          '<line x1="-14" y1="8" x2="8" y2="8" stroke="#b45309" stroke-width="2.5"/>' +
        '</g>' +
      '</svg>';
    parent.appendChild(root);

    return {
      root: root,
      update: function (optsU) {
        var x = optsU.x || 0, y = optsU.y || 0, t = optsU.t || 0, op = optsU.opacity === undefined ? 1 : optsU.opacity;
        root.style.opacity = op.toFixed(2);
        root.style.transform = "translate3d(" + x.toFixed(1) + "px, " + (y + Math.sin(t * 2.4) * 5).toFixed(1) + "px, 0)";
        var scr = document.getElementById(id + "-scroll");
        if (scr) scr.setAttribute("transform", "translate(88, " + (-160 + Math.sin(t * 3.8) * 10).toFixed(1) + ")");
      }
    };
  }

  // ===== DETERMINISTIC CANVAS VFX SUITE =====
  function drawFireball(ctx, x, y, r, t, dir) {
    ctx.save();
    // Wide bloom
    var g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r * 2.3);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.22, "rgba(254,240,138,0.98)");
    g.addColorStop(0.48, "rgba(255,95,31,0.85)");
    g.addColorStop(0.75, "rgba(185,28,28,0.35)");
    g.addColorStop(1, "rgba(185,28,28,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 2.3, 0, Math.PI * 2); ctx.fill();

    // Roaring flame tail
    for (var i = 1; i <= 9; i++) {
      var off = i * r * 0.48;
      var wy = Math.sin(t * 28 + i * 1.4) * (r * 0.35);
      var pr = Math.max(4, r * (1.15 - i * 0.11));
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,120,25," + (0.68 - i * 0.06).toFixed(2) + ")" : "rgba(253,224,71," + (0.55 - i * 0.05).toFixed(2) + ")";
      ctx.beginPath(); ctx.arc(x - dir * off, y + wy, pr, 0, Math.PI * 2); ctx.fill();
    }
    // White hot core
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(x + dir * r * 0.15, y, r * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawFirePillar(ctx, x, baseY, width, height, p, t) {
    if (p <= 0 || p >= 1) return;
    ctx.save();
    var alpha = Math.sin(p * Math.PI);
    var curW = width * (0.6 + 0.5 * Math.sin(p * Math.PI));
    var g = ctx.createLinearGradient(x - curW / 2, 0, x + curW / 2, 0);
    g.addColorStop(0, "rgba(220,38,38,0)");
    g.addColorStop(0.22, "rgba(255,95,31," + (0.85 * alpha).toFixed(2) + ")");
    g.addColorStop(0.5, "rgba(255,250,210," + (0.95 * alpha).toFixed(2) + ")");
    g.addColorStop(0.78, "rgba(255,95,31," + (0.85 * alpha).toFixed(2) + ")");
    g.addColorStop(1, "rgba(220,38,38,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - curW / 2, baseY - height, curW, height);

    // Rising vortex rings
    for (var i = 0; i < 6; i++) {
      var rp = ((t * 2.2) + i / 6) % 1;
      var ry = baseY - rp * height;
      ctx.strokeStyle = "rgba(254,240,138," + ((1 - rp) * 0.85 * alpha).toFixed(2) + ")";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(x, ry, curW * 0.65 * (0.7 + rp * 0.5), 18, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawExplosion(ctx, x, y, p, maxR, cCore, cOuter, seedVal) {
    if (p <= 0 || p >= 1) return;
    ctx.save();
    var alpha = 1 - p;
    var r = Math.max(2, maxR * Math.sin(clamp(p * 1.4, 0, 1) * Math.PI * 0.55));
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,255,255," + alpha.toFixed(2) + ")");
    g.addColorStop(0.32, cCore.replace("ALPHA", (alpha * 0.92).toFixed(2)));
    g.addColorStop(1, cOuter.replace("ALPHA", "0"));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

    // Double shockwave rings
    ctx.strokeStyle = cCore.replace("ALPHA", (alpha * 0.85).toFixed(2));
    ctx.lineWidth = Math.max(2, 12 * (1 - p));
    ctx.beginPath(); ctx.arc(x, y, maxR * p * 1.45, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255," + (alpha * 0.65).toFixed(2) + ")";
    ctx.lineWidth = Math.max(1, 5 * (1 - p));
    ctx.beginPath(); ctx.arc(x, y, maxR * p * 1.15, 0, Math.PI * 2); ctx.stroke();

    // Debris + sparks
    var rand = seeded(seedVal || Math.floor(x + y));
    for (var i = 0; i < 24; i++) {
      var ang = rand() * Math.PI * 2;
      var spd = 0.45 + rand() * 1.05;
      var d = maxR * p * 1.65 * spd;
      var sx = x + Math.cos(ang) * d;
      var sy = y + Math.sin(ang) * d + p * p * 40;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255," + alpha.toFixed(2) + ")" : cCore.replace("ALPHA", alpha.toFixed(2));
      ctx.beginPath(); ctx.arc(sx, sy, Math.max(1.5, (3 + rand() * 6) * (1 - p)), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawHealDome(ctx, x, y, p, maxR, t) {
    if (p <= 0 || p >= 1) return;
    ctx.save();
    var alpha = Math.sin(p * Math.PI);
    var r = maxR * (0.35 + 0.65 * easeOut(p));
    var g = ctx.createRadialGradient(x, y, r * 0.25, x, y, r);
    g.addColorStop(0, "rgba(34,245,154,0)");
    g.addColorStop(0.68, "rgba(34,245,154," + (alpha * 0.24).toFixed(2) + ")");
    g.addColorStop(1, "rgba(34,245,154," + (alpha * 0.85).toFixed(2) + ")");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

    // Rotating arcane ring arcs
    ctx.strokeStyle = "rgba(167,243,208," + (alpha * 0.92).toFixed(2) + ")";
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();

    ctx.setLineDash([22, 16]);
    ctx.lineDashOffset = -(t || 0) * 140;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(250,204,21," + (alpha * 0.72).toFixed(2) + ")";
    ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawRuneCircle(ctx, x, y, rx, ry, rot, alpha, color) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.rotate(rot);
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.strokeStyle = color || "#22f59a";
    ctx.shadowColor = color || "#22f59a";
    ctx.shadowBlur = 18;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, rx * 0.78, 0, Math.PI * 2); ctx.stroke();
    // 6-point hexagram rune
    for (var s = 0; s < 2; s++) {
      ctx.beginPath();
      for (var i = 0; i <= 3; i++) {
        var ang = s * (Math.PI / 3) + i * (Math.PI * 2 / 3);
        var px = Math.cos(ang) * rx * 0.76;
        var py = Math.sin(ang) * rx * 0.76;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    // Tick runes
    for (var j = 0; j < 12; j++) {
      var a2 = j * Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a2) * rx * 0.82, Math.sin(a2) * rx * 0.82);
      ctx.lineTo(Math.cos(a2) * rx * 0.96, Math.sin(a2) * rx * 0.96);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLightning(ctx, x1, y1, x2, y2, seedVal, color, width) {
    ctx.save();
    var rand = seeded(seedVal);
    ctx.strokeStyle = color || "#fde047";
    ctx.lineWidth = width || 4;
    ctx.shadowColor = color || "#fde047";
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    var steps = 9;
    for (var i = 1; i < steps; i++) {
      var f = i / steps;
      ctx.lineTo(x1 + (x2 - x1) * f + (rand() - 0.5) * 38, y1 + (y2 - y1) * f + (rand() - 0.5) * 38);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // Bright white core
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = Math.max(1.5, (width || 4) * 0.42);
    ctx.stroke();
    ctx.restore();
  }

  function drawSpeedLines(ctx, w, h, alpha, seedVal, color) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    var rand = seeded(seedVal);
    var cx = w / 2, cy = h / 2;
    ctx.strokeStyle = color || "#ffffff";
    for (var i = 0; i < 42; i++) {
      var ang = rand() * Math.PI * 2;
      var r0 = 240 + rand() * 140;
      var r1 = 820;
      ctx.lineWidth = 1.5 + rand() * 3.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ambient particles (pollen, embers, petals, sparks, rising energy)
  function drawAmbient(ctx, w, h, t, count, color, vx, vy, maxR, seedVal) {
    ctx.save();
    var rand = seeded(seedVal || 777);
    ctx.fillStyle = color;
    for (var i = 0; i < count; i++) {
      var x0 = rand() * w;
      var y0 = rand() * h;
      var sp = 0.5 + rand() * 1.1;
      var px = ((x0 + t * vx * sp + Math.sin(t * 1.4 + i) * 18) % w + w) % w;
      var py = ((y0 + t * vy * sp) % h + h) % h;
      var pr = 1.5 + rand() * maxR;
      ctx.globalAlpha = 0.25 + rand() * 0.55;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDustPuff(ctx, x, y, p, r, color) {
    if (p <= 0 || p >= 1) return;
    ctx.save();
    ctx.globalAlpha = (1 - p) * 0.55;
    ctx.fillStyle = color || "#e2d6c1";
    ctx.beginPath();
    ctx.arc(x, y, r * (0.5 + p * 1.2), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sync a caption pill to local scene time against array of [start, end, speaker, text]
  function updateCaption(boxEl, spkEl, txtEl, t, cues) {
    var active = null;
    for (var i = 0; i < cues.length; i++) {
      if (t >= cues[i][0] && t <= cues[i][1]) {
        active = cues[i];
        break;
      }
    }
    if (!active) {
      boxEl.style.opacity = "0";
      return;
    }
    var colors = {
      SORA: "#22f59a",
      CADE: "#ff6b4a",
      YUNA: "#c084fc",
      ARBITER: "#facc15"
    };
    var col = colors[active[2]] || "#ffffff";
    spkEl.textContent = active[2];
    spkEl.style.background = col;
    spkEl.style.color = active[2] === "CADE" ? "#ffffff" : "#071018";
    txtEl.textContent = active[3];
    var fadeIn = clamp((t - active[0]) / 0.18, 0, 1);
    var fadeOut = clamp((active[1] - t) / 0.18, 0, 1);
    boxEl.style.opacity = Math.min(fadeIn, fadeOut).toFixed(2);
  }

  return {
    seeded: seeded,
    clamp: clamp,
    lerp: lerp,
    easeOut: easeOut,
    createActor: createActor,
    createArbiter: createArbiter,
    drawFireball: drawFireball,
    drawFirePillar: drawFirePillar,
    drawExplosion: drawExplosion,
    drawHealDome: drawHealDome,
    drawRuneCircle: drawRuneCircle,
    drawLightning: drawLightning,
    drawSpeedLines: drawSpeedLines,
    drawAmbient: drawAmbient,
    drawDustPuff: drawDustPuff,
    updateCaption: updateCaption
  };
})();
