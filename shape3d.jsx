// shape3d.jsx — two exports:
//   <WireShape shape size accent/> — a self-contained rotating 3D wireframe canvas,
//     sized in px, placed inline next to headings.
//   <ScatterShapes seed accent /> — absolutely positioned small decorative shapes
//     scattered around page edges. Pure SVG, non-blocking, subtle.

const __GEOM_CACHE = new Map();
function __geom(kind) {
  if (__GEOM_CACHE.has(kind)) return __GEOM_CACHE.get(kind);
  const φ = (1 + Math.sqrt(5)) / 2;
  const norm = (p) => { const L = Math.hypot(p[0], p[1], p[2]) || 1; return [p[0]/L, p[1]/L, p[2]/L]; };
  let g;
  if (kind === "cube") {
    const v = []; for (let x of [-1,1]) for (let y of [-1,1]) for (let z of [-1,1]) v.push([x,y,z]);
    const e = [];
    for (let i=0;i<8;i++) for (let j=i+1;j<8;j++) {
      const d = Math.abs(v[i][0]-v[j][0])+Math.abs(v[i][1]-v[j][1])+Math.abs(v[i][2]-v[j][2]);
      if (d===2) e.push([i,j]);
    }
    g = { verts: v.map(norm), edges: e };
  } else if (kind === "sphere") {
    const stacks=8, slices=12; const v=[]; const e=[];
    for (let i=0;i<=stacks;i++){ const phi=(i/stacks)*Math.PI; for (let j=0;j<slices;j++){ const th=(j/slices)*Math.PI*2; v.push([Math.sin(phi)*Math.cos(th), Math.cos(phi), Math.sin(phi)*Math.sin(th)]); } }
    const idx=(i,j)=>i*slices+(j%slices);
    for (let i=0;i<stacks;i++) for (let j=0;j<slices;j++){ e.push([idx(i,j),idx(i,j+1)]); e.push([idx(i,j),idx(i+1,j)]); }
    g = { verts: v, edges: e };
  } else if (kind === "torus") {
    const R=0.7,r=0.3, uS=16, vS=10; const v=[];
    for (let i=0;i<uS;i++){ const u=(i/uS)*Math.PI*2; for (let j=0;j<vS;j++){ const vA=(j/vS)*Math.PI*2; v.push([(R+r*Math.cos(vA))*Math.cos(u), r*Math.sin(vA), (R+r*Math.cos(vA))*Math.sin(u)]); } }
    const idx=(i,j)=>((i+uS)%uS)*vS+((j+vS)%vS); const e=[];
    for (let i=0;i<uS;i++) for (let j=0;j<vS;j++){ e.push([idx(i,j),idx(i+1,j)]); e.push([idx(i,j),idx(i,j+1)]); }
    g = { verts: v, edges: e };
  } else if (kind === "icosahedron") {
    const a=1,b=1/φ;
    const v=[[0,b,-a],[b,a,0],[-b,a,0],[0,b,a],[0,-b,a],[-a,0,b],[a,0,b],[0,-b,-a],[a,0,-b],[-a,0,-b],[b,-a,0],[-b,-a,0]];
    const e=[]; for (let i=0;i<v.length;i++) for (let j=i+1;j<v.length;j++){ const d=Math.hypot(v[i][0]-v[j][0],v[i][1]-v[j][1],v[i][2]-v[j][2]); if (d<1.2) e.push([i,j]); }
    g = { verts: v.map(norm), edges: e };
  } else if (kind === "octahedron") {
    const v=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    const e=[]; for (let i=0;i<6;i++) for (let j=i+1;j<6;j++){ const d=Math.hypot(v[i][0]-v[j][0],v[i][1]-v[j][1],v[i][2]-v[j][2]); if (d<1.5) e.push([i,j]); }
    g = { verts: v, edges: e };
  } else if (kind === "tetrahedron") {
    const v=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]];
    g = { verts: v.map(norm), edges: [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]] };
  } else if (kind === "pyramid") {
    const v=[[0,1,0],[1,-0.5,1],[-1,-0.5,1],[-1,-0.5,-1],[1,-0.5,-1]];
    g = { verts: v.map(norm), edges: [[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]] };
  } else if (kind === "dodecahedron") {
    const a=1,b=1/φ,c=φ;
    const v=[[a,a,a],[a,a,-a],[a,-a,a],[a,-a,-a],[-a,a,a],[-a,a,-a],[-a,-a,a],[-a,-a,-a],[0,b,c],[0,b,-c],[0,-b,c],[0,-b,-c],[b,c,0],[b,-c,0],[-b,c,0],[-b,-c,0],[c,0,b],[c,0,-b],[-c,0,b],[-c,0,-b]];
    const e=[]; for (let i=0;i<v.length;i++) for (let j=i+1;j<v.length;j++){ const d=Math.hypot(v[i][0]-v[j][0],v[i][1]-v[j][1],v[i][2]-v[j][2]); if (d<1.3) e.push([i,j]); }
    g = { verts: v.map(norm), edges: e };
  } else {
    g = __geom("cube");
  }
  __GEOM_CACHE.set(kind, g);
  return g;
}

// ── WireShape: a single rotating wireframe, sized in px, inline ─────────────
const WireShape = ({ shape = "cube", size = 180, accent = "#3b82f6", speed = 1, className = "", style = {} }) => {
  const canvasRef = React.useRef(null);
  const rafRef = React.useRef(0);
  const rotRef = React.useRef({ x: 0.3, y: 0.2, z: 0 });
  const scrollRef = React.useRef({ y: typeof window !== "undefined" ? window.scrollY : 0, boost: 0 });

  React.useEffect(() => {
    const onScroll = () => {
      const dy = window.scrollY - scrollRef.current.y;
      scrollRef.current.y = window.scrollY;
      scrollRef.current.boost = Math.max(-0.04, Math.min(0.04, scrollRef.current.boost + dy * 0.0004));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * DPR; canvas.height = size * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const g = __geom(shape);

    const project = (p, rx, ry, rz) => {
      let [x,y,z] = p;
      const cy1 = Math.cos(rx), sy1 = Math.sin(rx);
      const y1 = y*cy1 - z*sy1, z1 = y*sy1 + z*cy1;
      const cx1 = Math.cos(ry), sx1 = Math.sin(ry);
      const x1 = x*cx1 + z1*sx1, z2 = -x*sx1 + z1*cx1;
      const cz = Math.cos(rz), sz = Math.sin(rz);
      const x2 = x1*cz - y1*sz, y2 = x1*sz + y1*cz;
      const D = 3.2, f = D / (D + z2);
      return [x2*f, y2*f, z2, f];
    };

    const tick = () => {
      rotRef.current.y += (0.005 + scrollRef.current.boost) * speed;
      rotRef.current.x += 0.0022 * speed;
      rotRef.current.z += 0.0008 * speed;
      scrollRef.current.boost *= 0.9;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2, cy = size / 2;
      const scale = size * 0.36;
      const verts = g.verts.map(p => project(p, rotRef.current.x, rotRef.current.y, rotRef.current.z));

      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      for (const [i, j] of g.edges) {
        const a = verts[i], b = verts[j];
        const depth = (a[2] + b[2]) / 2;
        ctx.globalAlpha = Math.max(0.2, Math.min(0.95, 1 - depth * 0.4));
        ctx.beginPath();
        ctx.moveTo(cx + a[0] * scale, cy + a[1] * scale);
        ctx.lineTo(cx + b[0] * scale, cy + b[1] * scale);
        ctx.stroke();
      }
      ctx.fillStyle = accent;
      for (const p of verts) {
        ctx.globalAlpha = 0.7;
        ctx.beginPath();
        ctx.arc(cx + p[0] * scale, cy + p[1] * scale, 1.2 + p[3] * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(rafRef.current);
  }, [shape, size, accent, speed]);

  return (
    <canvas ref={canvasRef} className={"wire-shape " + className} aria-hidden="true"
            style={{ width: size, height: size, display: "block", ...style }} />
  );
};

// ── ScatterShapes: small SVG shapes sprinkled around the page ──────────────
// Each shape has: type, top%, left%, size, rotation, depth (parallax strength).
// They translate slowly with scroll for a subtle parallax — still non-blocking.
const __SCATTER_PRESETS = {
  home: [
    { type: "ring",    top: 18, left: 6,  size: 80,  rot: 0,   depth: 0.15, stroke: true },
    { type: "square",  top: 42, left: 92, size: 46,  rot: 12,  depth: 0.08 },
    { type: "plus",    top: 70, left: 4,  size: 28,  rot: 0,   depth: 0.2 },
    { type: "triangle",top: 88, left: 88, size: 56,  rot: -8,  depth: 0.12, stroke: true },
    { type: "dot",     top: 32, left: 82, size: 10,  rot: 0,   depth: 0.3 },
    { type: "line",    top: 58, left: 10, size: 100, rot: 25,  depth: 0.18 },
    { type: "wire",    top: 26, left: 88, size: 70,  shape: "octahedron", depth: 0.12 },
    { type: "wire",    top: 78, left: 18, size: 90,  shape: "cube", depth: 0.1 },
    { type: "wire",    top: 50, left: 2,  size: 60,  shape: "tetrahedron", depth: 0.2 },
  ],
  about: [
    { type: "ring",    top: 12, left: 86, size: 110, rot: 0,   depth: 0.1,  stroke: true },
    { type: "plus",    top: 36, left: 4,  size: 24,  rot: 0,   depth: 0.22 },
    { type: "square",  top: 62, left: 93, size: 34,  rot: 22,  depth: 0.16, stroke: true },
    { type: "arc",     top: 78, left: 5,  size: 80,  rot: -15, depth: 0.12 },
    { type: "dot",     top: 48, left: 90, size: 8,   rot: 0,   depth: 0.28 },
    { type: "triangle",top: 24, left: 7,  size: 38,  rot: 30,  depth: 0.18 },
    { type: "wire",    top: 8,  left: 4,  size: 72,  shape: "icosahedron", depth: 0.14 },
    { type: "wire",    top: 70, left: 86, size: 80,  shape: "dodecahedron", depth: 0.1 },
    { type: "wire",    top: 88, left: 48, size: 60,  shape: "octahedron", depth: 0.08 },
  ],
  work: [
    { type: "ring",    top: 8,  left: 4,  size: 70,  rot: 0,   depth: 0.12, stroke: true },
    { type: "plus",    top: 28, left: 94, size: 22,  rot: 0,   depth: 0.25 },
    { type: "square",  top: 56, left: 2,  size: 30,  rot: 15,  depth: 0.14 },
    { type: "line",    top: 74, left: 90, size: 120, rot: -30, depth: 0.15 },
    { type: "dot",     top: 18, left: 88, size: 12,  rot: 0,   depth: 0.3 },
    { type: "triangle",top: 84, left: 6,  size: 32,  rot: 10,  depth: 0.2 },
    { type: "wire",    top: 40, left: 94, size: 70,  shape: "torus", depth: 0.1 },
    { type: "wire",    top: 68, left: 3,  size: 64,  shape: "tetrahedron", depth: 0.16 },
    { type: "wire",    top: 92, left: 88, size: 80,  shape: "sphere", depth: 0.08 },
  ],
  contact: [
    { type: "ring",    top: 22, left: 8,  size: 140, rot: 0,   depth: 0.1,  stroke: true },
    { type: "plus",    top: 66, left: 92, size: 30,  rot: 0,   depth: 0.22 },
    { type: "square",  top: 84, left: 6,  size: 40,  rot: 18,  depth: 0.16, stroke: true },
    { type: "arc",     top: 40, left: 90, size: 100, rot: 45,  depth: 0.12 },
    { type: "dot",     top: 74, left: 10, size: 10,  rot: 0,   depth: 0.28 },
    { type: "wire",    top: 14, left: 88, size: 90,  shape: "icosahedron", depth: 0.12 },
    { type: "wire",    top: 58, left: 4,  size: 70,  shape: "octahedron", depth: 0.1 },
  ],
};

const ScatterShapes = ({ page = "home", accent = "#3b82f6" }) => {
  const presets = __SCATTER_PRESETS[page] || __SCATTER_PRESETS.home;
  const [scrollY, setScrollY] = React.useState(0);
  React.useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderShape = (s, i) => {
    const ty = -scrollY * s.depth;
    const rot = s.rot + scrollY * s.depth * 0.3;
    if (s.type === "wire") {
      return (
        <div key={i}
             className="scatter-shape"
             style={{
               position: "absolute",
               top: s.top + "%", left: s.left + "%",
               width: s.size, height: s.size,
               transform: `translate3d(0, ${ty}px, 0)`,
               opacity: 0.7,
               pointerEvents: "none",
             }}>
          <WireShape shape={s.shape} size={s.size} accent={accent} speed={0.7 + (i % 3) * 0.2} />
        </div>
      );
    }
    const common = {
      key: i,
      className: "scatter-shape",
      style: {
        position: "absolute",
        top: s.top + "%", left: s.left + "%",
        width: s.size, height: s.size,
        transform: `translate3d(0, ${ty}px, 0) rotate(${rot}deg)`,
        color: accent,
        opacity: s.type === "dot" ? 0.8 : 0.55,
        pointerEvents: "none",
      },
    };
    const sw = s.stroke ? 1 : 0;
    switch (s.type) {
      case "ring":
        return <svg {...common} viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" /></svg>;
      case "square":
        return <svg {...common} viewBox="0 0 100 100">
          {s.stroke
            ? <rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" strokeWidth="1.5" />
            : <rect x="0" y="0" width="100" height="100" fill="currentColor" />}
        </svg>;
      case "plus":
        return <svg {...common} viewBox="0 0 100 100">
          <path d="M50 10V90M10 50H90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>;
      case "triangle":
        return <svg {...common} viewBox="0 0 100 100">
          {s.stroke
            ? <polygon points="50,8 92,88 8,88" fill="none" stroke="currentColor" strokeWidth="1.5" />
            : <polygon points="50,8 92,88 8,88" fill="currentColor" />}
        </svg>;
      case "dot":
        return <svg {...common} viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="currentColor" /></svg>;
      case "line":
        return <svg {...common} viewBox="0 0 200 4" style={{ ...common.style, height: 4 }}>
          <line x1="0" y1="2" x2="200" y2="2" stroke="currentColor" strokeWidth="1" />
        </svg>;      case "arc":
        return <svg {...common} viewBox="0 0 100 100">
          <path d="M5 50 A 45 45 0 0 1 95 50" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>;
      default: return null;
    }
  };

  return <div className="scatter-layer" aria-hidden="true">{presets.map(renderShape)}</div>;
};

Object.assign(window, { WireShape, ScatterShapes });
