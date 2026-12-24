// Deterministic Roblox-Anime Articulated Character Rigs & VFX Helpers
window.HFChars = (function () {
  function seeded(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Build an articulated SVG Roblox-anime character rig inside containerEl
  // charType: 'sora' | 'cade' | 'yuna'
  function createRig(containerEl, charType, prefix) {
    const palettes = {
      sora: {
        skin: "#f7cfa8",
        skinShade: "#e3b386",
        coat: "#164e56",
        coatDark: "#0d333a",
        trim: "#eab308",
        hair: "#bae6fd",
        hairShade: "#7dd3fc",
        eye: "#22f59a",
        aura: "#22f59a",
        pants: "#0f172a",
        crest: "∞"
      },
      cade: {
        skin: "#f4c79c",
        skinShade: "#dfaa79",
        coat: "#991b1b",
        coatDark: "#450a0a",
        trim: "#f97316",
        hair: "#dc2626",
        hairShade: "#7f1d1d",
        eye: "#fb923c",
        aura: "#ff4d2e",
        pants: "#1c1917",
        crest: ""
      },
      yuna: {
        skin: "#fbe0c4",
        skinShade: "#e6bfa0",
        coat: "#4c1d95",
        coatDark: "#2e1065",
        trim: "#fde047",
        hair: "#7c3aed",
        hairShade: "#4c1d95",
        eye: "#fde047",
        aura: "#fde047",
        pants: "#1e1b4b",
        crest: ""
      }
    };
    const p = palettes[charType];
    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "-160 -260 320 420");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.overflow = "visible";

    svg.innerHTML = `
      <defs>
        <filter id="${prefix}-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="${prefix}-coatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.coat}"/>
          <stop offset="100%" stop-color="${p.coatDark}"/>
        </linearGradient>
      </defs>

      <!-- Aura ring behind character -->
      <ellipse id="${prefix}-aura" cx="0" cy="-20" rx="115" ry="155" fill="none" stroke="${p.aura}" stroke-width="4" opacity="0" filter="url(#${prefix}-glow)"/>

      <!-- Ground shadow -->
      <ellipse id="${prefix}-shadow" cx="0" cy="142" rx="74" ry="16" fill="rgba(0,0,0,0.55)"/>

      <!-- Whole body root -->
      <g id="${prefix}-body">
        <!-- Left Leg -->
        <g id="${prefix}-legL" transform="translate(-26, 48)">
          <rect x="-18" y="0" width="36" height="84" rx="8" fill="${p.pants}" stroke="#090d16" stroke-width="3"/>
          <rect x="-19" y="66" width="38" height="22" rx="6" fill="${p.coatDark}" stroke="${p.trim}" stroke-width="2.5"/>
        </g>
        <!-- Right Leg -->
        <g id="${prefix}-legR" transform="translate(26, 48)">
          <rect x="-18" y="0" width="36" height="84" rx="8" fill="${p.pants}" stroke="#090d16" stroke-width="3"/>
          <rect x="-19" y="66" width="38" height="22" rx="6" fill="${p.coatDark}" stroke="${p.trim}" stroke-width="2.5"/>
        </g>

        <!-- Back Arm (Left) -->
        <g id="${prefix}-armL" transform="translate(-58, -62)">
          <rect x="-20" y="0" width="34" height="68" rx="9" fill="url(#${prefix}-coatGrad)" stroke="${p.trim}" stroke-width="2.5"/>
          <g id="${prefix}-foreL" transform="translate(-3, 62)">
            <rect x="-16" y="0" width="32" height="44" rx="8" fill="${p.skin}" stroke="#090d16" stroke-width="2.5"/>
          </g>
        </g>

        <!-- Torso -->
        <g id="${prefix}-torso" transform="translate(0, -68)">
          <rect x="-46" y="0" width="92" height="122" rx="14" fill="url(#${prefix}-coatGrad)" stroke="${p.trim}" stroke-width="3"/>
          <!-- Coat lapels / armor trim -->
          <path d="M-20,4 L0,46 L20,4" fill="none" stroke="${p.trim}" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="-46" y="88" width="92" height="14" fill="${p.coatDark}" stroke="${p.trim}" stroke-width="2"/>
          <rect x="-12" y="85" width="24" height="20" rx="4" fill="${p.trim}"/>
        </g>

        <!-- Head Group -->
        <g id="${prefix}-head" transform="translate(0, -124)">
          <!-- Back Hair -->
          <path d="M-56,-42 C-66,-10 -60,24 -44,36 L44,36 C60,24 66,-10 56,-42 Z" fill="${p.hairShade}"/>
          <!-- Blocky Anime Head -->
          <rect x="-48" y="-56" width="96" height="86" rx="20" fill="${p.skin}" stroke="#090d16" stroke-width="3"/>
          <!-- Cheek shading -->
          <rect x="-44" y="8" width="88" height="20" rx="10" fill="${p.skinShade}" opacity="0.45"/>

          <!-- Eyes -->
          <g id="${prefix}-eyes">
            <rect x="-32" y="-22" width="22" height="20" rx="6" fill="#0b1120"/>
            <rect x="10" y="-22" width="22" height="20" rx="6" fill="#0b1120"/>
            <circle id="${prefix}-irisL" cx="-20" cy="-12" r="7" fill="${p.eye}"/>
            <circle id="${prefix}-irisR" cx="20" cy="-12" r="7" fill="${p.eye}"/>
            <circle cx="-17" cy="-15" r="2.6" fill="#ffffff"/>
            <circle cx="23" cy="-15" r="2.6" fill="#ffffff"/>
            <!-- Brows -->
            <path id="${prefix}-browL" d="M-36,-29 L-9,-24" stroke="#0b1120" stroke-width="4" stroke-linecap="round"/>
            <path id="${prefix}-browR" d="M36,-29 L9,-24" stroke="#0b1120" stroke-width="4" stroke-linecap="round"/>
          </g>

          <!-- Animated Talking Mouth -->
          <g id="${prefix}-mouthWrap" transform="translate(0, 12)">
            <ellipse id="${prefix}-mouth" cx="0" cy="0" rx="10" ry="2.5" fill="#7f1d1d" stroke="#0b1120" stroke-width="2"/>
          </g>

          <!-- Front Spiky Anime Hair -->
          <path d="M-54,-38 C-56,-74 -26,-96 0,-94 C28,-96 58,-74 54,-38 L44,-22 L30,-42 L16,-16 L2,-46 L-14,-18 L-28,-42 L-44,-22 Z"
                fill="${p.hair}" stroke="#090d16" stroke-width="2.5" stroke-linejoin="round"/>
        </g>

        <!-- Front Arm (Right - Weapon/Crest Arm) -->
        <g id="${prefix}-armR" transform="translate(56, -62)">
          <rect x="-14" y="0" width="36" height="68" rx="9" fill="url(#${prefix}-coatGrad)" stroke="${p.trim}" stroke-width="2.5"/>
          <g id="${prefix}-foreR" transform="translate(4, 62)">
            <rect x="-16" y="0" width="34" height="46" rx="8" fill="${p.skin}" stroke="#090d16" stroke-width="2.5"/>
            ${p.crest ? `
              <rect x="-18" y="-8" width="38" height="28" rx="6" fill="#062820" stroke="#22f59a" stroke-width="2.5" filter="url(#${prefix}-glow)"/>
              <path d="M-9,6 C-9,0 -2,0 1,6 C4,12 11,12 11,6 C11,0 4,0 1,6 C-2,12 -9,12 -9,6 Z" fill="none" stroke="#22f59a" stroke-width="3" stroke-linecap="round"/>
            ` : `
              <circle id="${prefix}-fistGlow" cx="1" cy="28" r="22" fill="${p.aura}" opacity="0" filter="url(#${prefix}-glow)"/>
            `}
          </g>
        </g>
      </g>
    `;

    containerEl.appendChild(svg);
    const byId = function (suffix) { return document.getElementById(prefix + "-" + suffix); };
    return {
      svg,
      body: byId("body"),
      head: byId("head"),
      torso: byId("torso"),
      armL: byId("armL"),
      foreL: byId("foreL"),
      armR: byId("armR"),
      foreR: byId("foreR"),
      legL: byId("legL"),
      legR: byId("legR"),
      mouth: byId("mouth"),
      aura: byId("aura"),
      irisL: byId("irisL"),
      irisR: byId("irisR"),
      fistGlow: byId("fistGlow")
    };
  }

  // Deterministic talking mouth helper driven by timeline progress
  function updateTalking(rig, t, activeWindows) {
    let speaking = false;
    for (let i = 0; i < activeWindows.length; i++) {
      if (t >= activeWindows[i][0] && t <= activeWindows[i][1]) {
        speaking = true;
        break;
      }
    }
    if (!speaking) {
      rig.mouth.setAttribute("ry", "2.2");
      rig.mouth.setAttribute("rx", "9");
      return;
    }
    const wave = Math.abs(Math.sin(t * 22.0) * 0.65 + Math.sin(t * 37.0) * 0.35);
    const ry = 2.5 + wave * 7.5;
    const rx = 8 + Math.cos(t * 17.0) * 3.5;
    rig.mouth.setAttribute("ry", ry.toFixed(2));
    rig.mouth.setAttribute("rx", rx.toFixed(2));
  }

  // Deterministic Canvas VFX Renderer (fireballs, sparks, healing domes, lightning)
  function drawFireball(ctx, x, y, r, t, dir) {
    ctx.save();
    const grad = ctx.createRadialGradient(x, y, r * 0.1, x, y, r * 1.8);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.25, "#fde047");
    grad.addColorStop(0.6, "#ff4d2e");
    grad.addColorStop(1, "rgba(255, 77, 46, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Trailing flame tongues
    for (let i = 0; i < 7; i++) {
      const off = (i + 1) * r * 0.55;
      const wy = Math.sin(t * 28 + i * 1.7) * (r * 0.35);
      const pr = r * (1.0 - i * 0.11);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 115, 29, 0.55)" : "rgba(250, 204, 21, 0.45)";
      ctx.beginPath();
      ctx.arc(x - dir * off, y + wy, Math.max(4, pr), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawExplosion(ctx, x, y, progress, maxR, colorCore, colorOuter) {
    if (progress <= 0 || progress >= 1) return;
    ctx.save();
    const r = maxR * Math.sin(progress * Math.PI * 0.65);
    const alpha = 1 - progress;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
    grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
    grad.addColorStop(0.35, colorCore.replace("ALPHA", (alpha * 0.9).toFixed(2)));
    grad.addColorStop(1, colorOuter.replace("ALPHA", "0"));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(1, r), 0, Math.PI * 2);
    ctx.fill();

    // Shockwave ring
    ctx.strokeStyle = colorCore.replace("ALPHA", (alpha * 0.85).toFixed(2));
    ctx.lineWidth = Math.max(2, 14 * (1 - progress));
    ctx.beginPath();
    ctx.arc(x, y, maxR * progress * 1.35, 0, Math.PI * 2);
    ctx.stroke();

    // Deterministic sparks
    const rand = seeded(Math.floor(x + y));
    for (let i = 0; i < 18; i++) {
      const ang = rand() * Math.PI * 2;
      const spd = 0.5 + rand() * 0.9;
      const dist = maxR * progress * 1.5 * spd;
      const sx = x + Math.cos(ang) * dist;
      const sy = y + Math.sin(ang) * dist;
      ctx.fillStyle = `rgba(253, 224, 71, ${alpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(2, 6 * (1 - progress)), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawHealDome(ctx, x, y, progress, maxR) {
    if (progress <= 0 || progress >= 1) return;
    ctx.save();
    const alpha = Math.sin(progress * Math.PI);
    const r = maxR * (0.4 + 0.6 * progress);
    const grad = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
    grad.addColorStop(0, `rgba(34, 245, 154, 0)`);
    grad.addColorStop(0.7, `rgba(34, 245, 154, ${(alpha * 0.28).toFixed(2)})`);
    grad.addColorStop(1, `rgba(34, 245, 154, ${(alpha * 0.75).toFixed(2)})`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(167, 243, 208, ${(alpha * 0.9).toFixed(2)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawLightning(ctx, x1, y1, x2, y2, seed, color) {
    ctx.save();
    const rand = seeded(seed);
    ctx.strokeStyle = color || "#fde047";
    ctx.lineWidth = 4;
    ctx.shadowColor = color || "#fde047";
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const steps = 8;
    for (let i = 1; i < steps; i++) {
      const f = i / steps;
      const jx = (rand() - 0.5) * 44;
      const jy = (rand() - 0.5) * 44;
      ctx.lineTo(x1 + (x2 - x1) * f + jx, y1 + (y2 - y1) * f + jy);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  return {
    seeded,
    createRig,
    updateTalking,
    drawFireball,
    drawExplosion,
    drawHealDome,
    drawLightning
  };
})();
