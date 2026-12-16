"use client";

/* ─────────────────────────────────────────────────────────────
   Rotatable schematic spine and pelvis (original illustration).
   A light 3D model projected to SVG: no WebGL, no libraries.

   Model axes:  x = left/right (patient's right is +x)
                y = down
                z = anterior (−) / posterior (+)
   View angle θ rotates the model around the vertical axis:
     θ = 0   → side view from the patient's left (anterior on screen-left)
     θ = 90  → view from behind
     θ = 180 → side view from the right
     θ = 270 → view from the front
   ───────────────────────────────────────────────────────────── */

export type RegionKey = "cervical" | "thoracic" | "lumbar" | "pelvis";
export type IliumMotion = "neutral" | "AS" | "PI";

type Seg = { start: number; count: number; body: number; disc: number; w: number; spine: number; amp: number; drop: number };
const SEG: Record<"cervical" | "thoracic" | "lumbar", Seg> = {
  cervical: { start: 40, count: 7, body: 11, disc: 4, w: 22, spine: 15, amp: -15, drop: 0.35 },
  thoracic: { start: 0, count: 12, body: 15, disc: 4.4, w: 28, spine: 21, amp: 28, drop: 1.0 },
  lumbar: { start: 0, count: 5, body: 22, disc: 6, w: 38, spine: 17, amp: -22, drop: 0.05 },
};
const len = (s: Seg) => s.count * (s.body + s.disc);
SEG.thoracic.start = SEG.cervical.start + len(SEG.cervical);
SEG.lumbar.start = SEG.thoracic.start + len(SEG.thoracic);
export const SACRUM_START = SEG.lumbar.start + len(SEG.lumbar);
export const SACRUM_END = SACRUM_START + 100;

/** Sagittal offset of the spinal column (z) at height y: the four natural curves. */
function zAt(y: number): number {
  for (const s of Object.values(SEG)) {
    const L = len(s);
    if (y >= s.start && y <= s.start + L) return s.amp * Math.sin((Math.PI * (y - s.start)) / L);
  }
  if (y > SACRUM_START) {
    const t = Math.min(1.2, (y - SACRUM_START) / (SACRUM_END - SACRUM_START));
    return 46 * Math.pow(t, 1.35);
  }
  return 0;
}
const tiltAt = (y: number) => Math.atan2(zAt(y + 1) - zAt(y - 1), 2); // sagittal tilt (radians)

type V3 = [number, number, number];

export const REGION_BOUNDS: Record<RegionKey, [number, number]> = {
  cervical: [SEG.cervical.start - 8, SEG.thoracic.start - 1],
  thoracic: [SEG.thoracic.start - 1, SEG.lumbar.start - 1],
  lumbar: [SEG.lumbar.start - 1, SACRUM_START],
  pelvis: [SACRUM_START, SACRUM_END + 70],
};

const CX = 200;

/* Ivory bone look: shaded gradients (defined in <defs> below) with warm outlines; the selected region glows burgundy. */
const tones = {
  sel: { body: "url(#spBoneSel)", stroke: "#5e2236", disc: "#e9c7d0", post: "#a85a70" },
  hov: { body: "url(#spBoneHov)", stroke: "#8f7d63", disc: "#d7e4ea", post: "#e3d6bf" },
  off: { body: "url(#spBone)", stroke: "#a8977c", disc: "#dfe8ec", post: "#ece2d0" },
};

/** Rotate a point about the x axis through a pivot (used for ilium AS/PI motion). */
function rotX(p: V3, pivot: V3, a: number): V3 {
  const dy = p[1] - pivot[1];
  const dz = p[2] - pivot[2];
  return [p[0], pivot[1] + dy * Math.cos(a) - dz * Math.sin(a), pivot[2] + dy * Math.sin(a) + dz * Math.cos(a)];
}

export function Spine3D({
  angle,
  selected,
  hover,
  motion,
  onPick,
  onHover,
  bare = false,
  highlight,
  children,
}: {
  bare?: boolean; // illustration mode: no labels or hit areas
  highlight?: RegionKey[];
  children?: React.ReactNode;
  angle: number; // degrees
  selected: RegionKey;
  hover: RegionKey | null;
  motion: IliumMotion;
  onPick: (k: RegionKey) => void;
  onHover: (k: RegionKey | null) => void;
}) {
  const th = (angle * Math.PI) / 180;
  const c = Math.cos(th);
  const s = Math.sin(th);
  const P = ([x, y, z]: V3) => ({ x: CX + z * c + x * s, y, d: -z * s + x * c });
  const tone = (k: RegionKey) => tones[highlight ? (highlight.includes(k) ? "sel" : "off") : k === selected ? "sel" : k === hover ? "hov" : "off"];

  type Item = { d: number; el: React.ReactNode };
  const items: Item[] = [];

  /* Vertebrae */
  (Object.keys(SEG) as (keyof typeof SEG)[]).forEach((k) => {
    const sg = SEG[k];
    const t = tone(k);
    for (let i = 0; i < sg.count; i++) {
      const y = sg.start + i * (sg.body + sg.disc) + sg.body / 2;
      const z = zAt(y);
      const a = tiltAt(y);
      const w = sg.w + (i / sg.count) * 4;
      const Rz = w / 2;
      const Rx = w * 0.62;
      const bodyC: V3 = [0, y, z - 4];
      const canal: V3 = [0, y, z + Rz + 3];
      // local sagittal offset rotated by tilt
      const off = (dz: number, dy: number): V3 => [0, y + dy * Math.cos(a) + dz * Math.sin(a), z + dz * Math.cos(a) - dy * Math.sin(a)];
      const spineLen = k === "cervical" && i === 6 ? 23 : sg.spine;
      const tip = off(Rz + 8 + spineLen, sg.body * sg.drop);
      const tpL: V3 = [-(Rx + (k === "lumbar" ? 14 : 10)), y, z + Rz - 2];
      const tpR: V3 = [Rx + (k === "lumbar" ? 14 : 10), y, z + Rz - 2];

      const pb = P(bodyC);
      const hw = Math.sqrt((Rz * c) ** 2 + (Rx * s) ** 2);
      const screenTilt = ((a * c) * 180) / Math.PI;
      const pc = P(canal);
      const pt = P(tip);
      const pl = P(tpL);
      const pr = P(tpR);
      const stroke = (from: { x: number; y: number }, to: { x: number; y: number }, wdt: number, key: string) => (
        <g key={key}>
          <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={t.stroke} strokeWidth={wdt + 1.8} strokeLinecap="round" />
          <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={t.post} strokeWidth={wdt} strokeLinecap="round" />
        </g>
      );
      const pw = Math.max(3, sg.body * 0.42);
      items.push({ d: (pc.d + pt.d) / 2, el: stroke(pc, pt, pw, `${k}${i}sp`) });
      items.push({ d: (pc.d + pl.d) / 2, el: stroke(pc, pl, pw * 0.8, `${k}${i}tl`) });
      items.push({ d: (pc.d + pr.d) / 2, el: stroke(pc, pr, pw * 0.8, `${k}${i}tr`) });
      items.push({
        d: pb.d,
        el: (
          <rect
            key={`${k}${i}b`}
            x={pb.x - hw}
            y={pb.y - sg.body / 2}
            width={hw * 2}
            height={sg.body}
            rx={Math.min(5, sg.body / 3)}
            fill={t.body}
            stroke={t.stroke}
            strokeWidth="1"
            transform={`rotate(${-screenTilt.toFixed(2)} ${pb.x.toFixed(1)} ${pb.y.toFixed(1)})`}
            style={{ transition: "fill .4s, stroke .4s" }}
          />
        ),
      });
      // disc below (none between C1 and C2)
      if (i < sg.count - 1 && !(k === "cervical" && i === 0)) {
        const dy = y + sg.body / 2 + sg.disc / 2;
        const pd = P([0, dy, zAt(dy) - 4]);
        items.push({
          d: pd.d + 0.01,
          el: <rect key={`${k}${i}d`} x={pd.x - hw + 2} y={pd.y - sg.disc / 2 + 0.6} width={hw * 2 - 4} height={sg.disc - 1.2} rx="2" fill={t.disc} />,
        });
      }
      // ribs (thoracic)
      if (k === "thoracic") {
        for (const side of [-1, 1]) {
          const pts: string[] = [];
          const rr = 62 + Math.min(i, 6) * 4;
          const rx = 70 + Math.min(i, 7) * 6 - Math.max(0, i - 8) * 6;
          const zc = z + Rz - rr;
          let dsum = 0;
          for (let f = 0; f <= 10; f++) {
            const phi = (f / 10) * Math.PI * (i < 10 ? 0.92 : 0.55);
            const p = P([side * rx * Math.sin(phi), y + phi * 14, zc + rr * Math.cos(phi)]);
            dsum += p.d;
            pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
          }
          items.push({
            d: dsum / 11 - 40,
            el: (
              <polyline
                key={`${k}${i}r${side}`}
                points={pts.join(" ")}
                fill="none"
                stroke={(highlight ? highlight.includes("thoracic") : selected === "thoracic") ? "#b97a8c" : "#e4d9c6"}
                strokeWidth="1.3"
                style={{ transition: "stroke .4s" }}
              />
            ),
          });
        }
      }
    }
  });

  /* Spinal cord */
  {
    const pts: string[] = [];
    for (let y = SEG.cervical.start; y < SACRUM_START + 10; y += 6) {
      const p = P([0, y, zAt(y) + 12]);
      pts.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
    }
    items.push({ d: P([0, 300, 12]).d, el: <polyline key="cord" points={pts.join(" ")} fill="none" stroke="var(--color-butter)" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" /> });
  }

  /* Sacrum + coccyx */
  {
    const t = tone("pelvis");
    const L: string[] = [];
    const R: string[] = [];
    for (let f = 0; f <= 10; f++) {
      const y = SACRUM_START + ((SACRUM_END - SACRUM_START) * f) / 10;
      const z = zAt(y);
      const thick = 20 - 11 * (f / 10);
      const lat = 44 - 34 * Math.pow(f / 10, 0.8);
      const hw = Math.sqrt((thick * c) ** 2 + (lat * s) ** 2);
      const p = P([0, y, z]);
      L.push(`${(p.x - hw).toFixed(1)},${y.toFixed(1)}`);
      R.unshift(`${(p.x + hw).toFixed(1)},${y.toFixed(1)}`);
    }
    items.push({ d: P([0, SACRUM_START + 40, zAt(SACRUM_START + 40)]).d, el: <polygon key="sacrum" points={[...L, ...R].join(" ")} fill={t.body} stroke={t.stroke} strokeWidth="1" style={{ transition: "fill .4s" }} /> });
    // sacral foramina (four pairs), foreshortened as the model turns
    [0, 1, 2, 3].forEach((n) => {
      const y = SACRUM_START + 20 + n * 19;
      for (const side of [-1, 1]) {
        const p = P([side * (15 - n * 2), y, zAt(y)]);
        const rx = Math.abs(s) * (3.6 - n * 0.5);
        if (rx > 0.6) items.push({ d: p.d + 0.5, el: <ellipse key={`sf${n}${side}`} cx={p.x} cy={y} rx={rx} ry={3.4 - n * 0.4} fill={t === tones.sel ? "#4e1a2c" : "#b9a888"} opacity="0.75" /> });
      }
    });
    [0, 1, 2].forEach((n) => {
      const y = SACRUM_END + 9 + n * 10;
      const p = P([0, y, zAt(y)]);
      items.push({ d: p.d, el: <ellipse key={`cx${n}`} cx={p.x} cy={y} rx={6 - n * 1.4} ry="4.2" fill={t.body} stroke={t.stroke} strokeWidth="0.9" /> });
    });
  }

  /* Pelvis: anatomically shaped hip bones (ilium, ischium, pubis with obturator foramen and
     acetabulum) and proximal femurs. Landmarks are modelled in 3D for the patient's right side and
     mirrored for the left. The right hip bone shows AS / PI rotation about the sacroiliac joint. */
  {
    const S = SACRUM_START;
    const zs = zAt(S + 30);
    const sel = highlight ? highlight.includes("pelvis") : selected === "pelvis";
    const motionAngle = motion === "AS" ? -0.22 : motion === "PI" ? 0.22 : 0; // exaggerated for visibility
    const ring = (cx: number, cy: number, cz: number, rx: number, ry: number, n: number, tiltZ: number): V3[] =>
      Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2;
        const dx = rx * Math.cos(t);
        return [cx + dx, cy + ry * Math.sin(t), cz + dx * tiltZ];
      });
    // Hip bone outline, patient's right (+x): PSIS → iliac crest → ASIS → AIIS → superior pubic ramus →
    // symphysis → inferior pubic and ischial rami → ischial tuberosity → ischial spine → greater sciatic notch.
    const OUTLINE: V3[] = [
      [32, S - 4, zs + 24], // PSIS
      [44, S - 20, zs + 24],
      [62, S - 34, zs + 18],
      [84, S - 42, zs + 6], // highest point of the iliac crest
      [102, S - 41, zs - 10],
      [114, S - 34, zs - 26], // iliac tubercle
      [116, S - 22, zs - 44],
      [108, S - 6, zs - 70], // ASIS
      [100, S + 4, zs - 70],
      [99, S + 18, zs - 76], // AIIS
      [92, S + 36, zs - 74],
      [80, S + 58, zs - 84], // iliopubic eminence
      [56, S + 74, zs - 96],
      [30, S + 88, zs - 102], // pubic tubercle
      [10, S + 94, zs - 102], // symphysis (top)
      [9, S + 118, zs - 96], // symphysis (bottom)
      [20, S + 132, zs - 84],
      [36, S + 144, zs - 64], // inferior pubic / ischial ramus
      [52, S + 150, zs - 40],
      [64, S + 146, zs - 22], // ischial tuberosity
      [68, S + 130, zs - 10],
      [62, S + 112, zs - 4], // lesser sciatic notch
      [58, S + 96, zs + 2], // ischial spine
      [54, S + 78, zs + 4],
      [48, S + 52, zs + 12], // greater sciatic notch
      [42, S + 30, zs + 20],
      [38, S + 14, zs + 24], // PIIS
    ];
    const OBTURATOR = ring(42, S + 118, zs - 66, 12, 19, 14, -0.9); // obturator foramen
    const FOSSA: V3[] = [ // shallow iliac fossa on the inner wing
      [52, S - 10, zs + 10], [74, S - 26, zs - 2], [96, S - 26, zs - 22], [102, S - 10, zs - 50],
      [92, S + 14, zs - 62], [74, S + 34, zs - 60], [56, S + 30, zs - 30],
    ];
    const ACET: V3 = [84, S + 80, zs - 52]; // acetabulum centre
    // The acetabulum faces outwards and forwards: a circle in the plane whose normal is (0.77, 0, −0.64).
    const cup = (cx: number, cy: number, cz: number, r: number, ry: number, n: number): V3[] =>
      Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2;
        return [cx + r * Math.cos(t) * 0.64, cy + ry * Math.sin(t), cz + r * Math.cos(t) * 0.77];
      });
    const ACET_RIM = cup(ACET[0] + 2, ACET[1], ACET[2], 21, 20, 18);
    const ACET_CUP = cup(ACET[0] - 1, ACET[1] + 2, ACET[2] + 2, 13, 12, 14);
    // Proximal femur in the frontal plane: head, neck, greater trochanter, upper shaft.
    const FEMUR: V3[] = [ // head–neck–trochanters; the shaft is drawn separately with real thickness
      [ACET[0] + 4, ACET[1] - 10, ACET[2]],
      [108, S + 82, ACET[2] + 2], // neck (upper)
      [122, S + 76, ACET[2] + 6], // greater trochanter tip
      [128, S + 92, ACET[2] + 6],
      [124, S + 122, ACET[2] + 4],
      [100, S + 126, ACET[2]],
      [96, S + 112, ACET[2] - 2], // lesser trochanter
      [100, S + 104, ACET[2] - 2],
      [ACET[0] + 6, ACET[1] + 12, ACET[2]], // neck (lower)
    ];
    const SHAFT_TOP: V3 = [112, S + 104, ACET[2] + 2];
    const SHAFT_BOT: V3 = [110, S + 198, ACET[2]];
    const pts = (arr: V3[], f: (p: V3) => V3) => arr.map((p) => P(f(p)));
    const path = (proj: { x: number; y: number }[]) => "M" + proj.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join("L") + "Z";
    const boneFill = (moving: boolean) => (moving ? "url(#spBoneSel)" : sel ? "url(#spBoneTint)" : "url(#spBone)");
    const boneStroke = (moving: boolean) => (moving ? "#5e2236" : sel ? "#9c5a6c" : "#a8977c");

    for (const side of [-1, 1]) {
      const pivot: V3 = [side * 32, S + 30, zs + 4]; // sacroiliac joint
      const moving = side === 1 && motion !== "neutral";
      const tf = (p: V3): V3 => {
        const m: V3 = [side * p[0], p[1], p[2]];
        return side === 1 && motionAngle ? rotX(m, pivot, motionAngle) : m;
      };
      const outline = pts(OUTLINE, tf);
      const hole = pts(OBTURATOR, tf);
      const dAvg = outline.reduce((a, p) => a + p.d, 0) / outline.length;
      const acet = P(tf(ACET));
      // femur sits behind the hip bone in depth when seen from the other side
      const acetMoved = tf(ACET);
      const acetStill: V3 = [side * ACET[0], ACET[1], ACET[2]];
      const shift = (p: V3): V3 => {
        const m: V3 = [side * p[0], p[1], p[2]];
        return [m[0] + acetMoved[0] - acetStill[0], m[1] + acetMoved[1] - acetStill[1], m[2] + acetMoved[2] - acetStill[2]];
      };
      const femur = pts(FEMUR, shift);
      const fd = femur.reduce((a, p) => a + p.d, 0) / femur.length;
      const st = P(shift(SHAFT_TOP));
      const sb = P(shift(SHAFT_BOT));
      const hw = 11 * Math.abs(s) + 10 * Math.abs(c); // round shaft: same width from any side
      const shaft = `M${(st.x - hw).toFixed(1)},${st.y.toFixed(1)}L${(st.x + hw).toFixed(1)},${st.y.toFixed(1)}L${(sb.x + hw * 0.9).toFixed(1)},${sb.y.toFixed(1)}L${(sb.x - hw * 0.9).toFixed(1)},${sb.y.toFixed(1)}Z`;
      items.push({
        d: fd - 40,
        el: (
          <g key={`femur${side}`}>
            <path d={shaft} fill="url(#spBone)" stroke="#a8977c" strokeWidth="1.1" strokeLinejoin="round" />
            <path d={path(femur)} fill="url(#spBone)" stroke="#a8977c" strokeWidth="1.1" strokeLinejoin="round" />
          </g>
        ),
      });
      items.push({
        d: dAvg - 60,
        el: (
          <g key={`coxa${side}`} style={{ transition: "opacity .3s" }}>
            <path d={path(outline) + path(hole)} fillRule="evenodd" fill={boneFill(moving)} stroke={boneStroke(moving)} strokeWidth="1.3" strokeLinejoin="round" />
            <path d={path(pts(FOSSA, tf))} fill={moving ? "#7a2d45" : "#cdbd9f"} opacity="0.28" />
            <path d={path(pts(ACET_RIM, tf))} fill={moving ? "#6d2840" : "#d8cab0"} stroke={boneStroke(moving)} strokeWidth="1" opacity="0.95" />
            <path d={path(pts(ACET_CUP, tf))} fill={moving ? "#4e1a2c" : "#b9a888"} opacity="0.7" />
          </g>
        ),
      });
      // femoral head, seated in the acetabulum
      items.push({ d: acet.d - 55, el: <circle key={`fh${side}`} cx={acet.x} cy={acet.y} r="12" fill="url(#spBall)" stroke="#a8977c" strokeWidth="1.1" /> });
      if (moving) {
        const psis = P(tf(OUTLINE[0]));
        const asis = P(tf(OUTLINE[7]));
        items.push({ d: 999, el: <circle key="psis" cx={psis.x} cy={psis.y} r="3.4" fill="var(--color-burgundy)" stroke="#fff" strokeWidth="1" /> });
        items.push({ d: 999, el: <circle key="asis" cx={asis.x} cy={asis.y} r="3.4" fill="var(--color-burgundy)" stroke="#fff" strokeWidth="1" /> });
      }
    }
    // pubic symphysis (fibrocartilage disc)
    const pl = P([-9, S + 106, zs - 100]);
    const pr = P([9, S + 106, zs - 100]);
    items.push({ d: pl.d - 59, el: <line key="pubis" x1={pl.x} y1={pl.y - 10} x2={pr.x} y2={pr.y + 10} stroke={sel ? "#d9b3bd" : "#dfe8ec"} strokeWidth="8" strokeLinecap="round" /> });
  }

  items.sort((a, b) => a.d - b.d);

  const label = (k: RegionKey) => ({ cervical: "Cervical", thoracic: "Thoracic", lumbar: "Lumbar", pelvis: "Sacrum & pelvis" })[k];

  return (
    <svg viewBox="0 0 460 800" className="h-full w-full touch-none select-none" aria-hidden focusable="false">
      <defs>
        <linearGradient id="spBone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9dfcc" />
          <stop offset="0.32" stopColor="#fbf7ef" />
          <stop offset="0.7" stopColor="#ece2cf" />
          <stop offset="1" stopColor="#cfc0a5" />
        </linearGradient>
        <linearGradient id="spBoneHov" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e2d4bb" />
          <stop offset="0.32" stopColor="#f6eedf" />
          <stop offset="0.7" stopColor="#e3d5bd" />
          <stop offset="1" stopColor="#c4b293" />
        </linearGradient>
        <linearGradient id="spBoneSel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f3a54" />
          <stop offset="0.32" stopColor="#b96a80" />
          <stop offset="0.7" stopColor="#8a3550" />
          <stop offset="1" stopColor="#5e2236" />
        </linearGradient>
        <linearGradient id="spBoneTint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ecd4d8" />
          <stop offset="0.4" stopColor="#f8eeee" />
          <stop offset="1" stopColor="#dbb9c1" />
        </linearGradient>
        <radialGradient id="spBall" cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#fffcf6" />
          <stop offset="0.6" stopColor="#ece2cf" />
          <stop offset="1" stopColor="#cdbd9f" />
        </radialGradient>
        <filter id="spShade" x="-20%" y="-10%" width="140%" height="120%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#17191c" floodOpacity="0.14" />
        </filter>
      </defs>
      <g filter="url(#spShade)">{items.map((it) => it.el)}</g>
      {children}
      {!bare && (<>

      {(Object.keys(REGION_BOUNDS) as RegionKey[]).map((k) => {
        const [a, b] = REGION_BOUNDS[k];
        const mid = (a + b) / 2;
        const active = k === selected;
        return (
          <g key={`lbl-${k}`}>
            <line x1={346} y1={mid} x2={356} y2={mid} stroke={active ? "var(--color-burgundy)" : "#c9ced3"} strokeWidth="1" />
            <circle cx={346} cy={mid} r="3" fill={active ? "var(--color-burgundy)" : "#c9ced3"} />
            <text x={362} y={mid + 4} fontSize="12.5" fontWeight={active ? 700 : 500} fill={active ? "var(--color-ink)" : "var(--color-steel-deep)"} fontFamily="var(--font-sans)">
              {label(k)}
            </text>
          </g>
        );
      })}

      {(Object.keys(REGION_BOUNDS) as RegionKey[]).map((k) => {
        const [a, b] = REGION_BOUNDS[k];
        return (
          <rect
            key={`hit-${k}`}
            x="20"
            y={a}
            width="440"
            height={b - a}
            fill="transparent"
            className="cursor-pointer"
            onClick={() => onPick(k)}
            onPointerEnter={() => onHover(k)}
            onPointerLeave={() => onHover(null)}
          />
        );
      })}
      </>)}
    </svg>
  );
}

export function viewName(angle: number) {
  const a = ((angle % 360) + 360) % 360;
  if (a < 23 || a >= 338) return "Side view (from the left)";
  if (a < 68) return "Back-left view";
  if (a < 113) return "Back view";
  if (a < 158) return "Back-right view";
  if (a < 203) return "Side view (from the right)";
  if (a < 248) return "Front-right view";
  if (a < 293) return "Front view";
  return "Front-left view";
}
