"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";

/* ═══════════════════════════════
   CONSTANTS
═══════════════════════════════ */
const BG = `
  radial-gradient(ellipse at 10% 55%, rgba(120,30,180,0.85) 0%, transparent 46%),
  radial-gradient(ellipse at 88% 15%, rgba(200,20,110,0.80) 0%, transparent 42%),
  radial-gradient(ellipse at 65% 90%, rgba(155,40,220,0.55) 0%, transparent 38%),
  radial-gradient(ellipse at 38%  5%, rgba(210,30,130,0.45) 0%, transparent 34%),
  radial-gradient(ellipse at 50% 50%, rgba(90,15,160,0.60)  0%, transparent 60%),
  #0C0418`;

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');`;

const PROJECTS = [
  {
    type: "UI/UX Design",
    title: "Fintech Dashboard Redesign",
    desc: "User centred mobile banking redesign focused on reducing cognitive load and surfacing data with clarity and intent.",
    tags: ["Figma", "Prototyping", "User Research"],
    glow: "rgba(217,70,168,0.18)",
  },
  {
    type: "Frontend Development",
    title: "E-Commerce Storefront",
    desc: "Pixel perfect, accessible storefront translated from Figma. Built for speed, responsiveness and polished micro interactions.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    glow: "rgba(147,51,234,0.18)",
  },
  {
    type: "Data Systems",
    title: "Retail Analytics Pipeline",
    desc: "End to end database design and BI dashboard for a retail business, tracking sales trends, inventory flow and customer segments.",
    tags: ["PostgreSQL", "Power BI", "Data Modeling"],
    glow: "rgba(168,85,247,0.18)",
  },
];

const SKILLS = {
  Design:   ["Figma", "UI Design", "UX Research", "Prototyping", "Wireframing", "Design Systems"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML & CSS"],
  Data:     ["PostgreSQL", "MySQL", "Power BI", "Data Modeling", "SQL", "Business Intelligence"],
};

/* ═══════════════════════════════
   HOOKS
═══════════════════════════════ */
function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1200));
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}

function useTyping(text, speed = 80, pause = 2800) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0; let timer;
    const tick = () => {
      i++;
      setOut(text.slice(0, i));
      timer = i >= text.length
        ? setTimeout(() => { i = 0; tick(); }, pause)
        : setTimeout(tick, speed);
    };
    timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [text, speed, pause]);
  return out;
}

/* ═══════════════════════════════
   3D CARD
═══════════════════════════════ */
function Card3D({ children, onHoverChange }) {
  const [tilt,   setTilt]   = useState({ rx: 0, ry: 0 });
  const [active, setActive] = useState(false);
  const moving = tilt.rx !== 0 || tilt.ry !== 0;

  const onMove  = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      rx: (((e.clientY - r.top)  / r.height) - 0.5) * -18,
      ry: (((e.clientX - r.left) / r.width)  - 0.5) *  18,
    });
  };
  const onEnter = () => { setActive(true);  onHoverChange?.(true);  };
  const onLeave = () => { setTilt({ rx:0, ry:0 }); setActive(false); onHoverChange?.(false); };

  return (
    <div style={{ perspective: "1000px" }}>
      <div
        onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}
        style={{
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)${active ? " translateZ(10px)" : ""}`,
          transition: moving ? "transform 0.12s ease" : "transform 0.7s cubic-bezier(.22,1,.36,1)",
          borderRadius: 22, cursor: "none",
        }}
      >
        {/* Depth layer 2 */}
        <div style={{ position:"absolute", inset:0, borderRadius:22, pointerEvents:"none", background:"linear-gradient(135deg,rgba(217,70,168,0.22),rgba(147,51,234,0.18))", transform:"translateZ(-16px)", border:"1px solid rgba(217,70,168,0.20)" }}/>
        {/* Depth layer 1 */}
        <div style={{ position:"absolute", inset:2, borderRadius:21, pointerEvents:"none", background:"rgba(10,2,24,0.75)", transform:"translateZ(-9px)" }}/>
        {/* Front face */}
        <div style={{
          position: "relative",
          background: "rgba(255,255,255,0.058)",
          border: "1px solid rgba(255,255,255,0.13)",
          backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
          borderRadius: 22, overflow: "hidden",
          boxShadow: active
            ? "0 28px 64px rgba(0,0,0,0.35),0 0 0 1px rgba(217,70,168,0.28)"
            : "0 8px 32px rgba(0,0,0,0.22)",
          transition: "box-shadow 0.3s",
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════
   GLOBAL CSS
═══════════════════════════════ */
const CSS = `
  ${FONTS}
  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
  html { scroll-behavior:smooth; }
  body { cursor:none !important; overflow-x:hidden; }
  a, button, input, select, textarea { cursor:none !important; }
  ::selection { background:#D946A8; color:#0C0418; }

  @keyframes fadeUp    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  @keyframes linePulse { 0%,100%{transform:scaleY(1);opacity:.5} 50%{transform:scaleY(.3);opacity:.15} }
  @keyframes floatOrb  { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-20px) scale(1.05)} 66%{transform:translate(-20px,15px) scale(.96)} }
  @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }

  .fade-1{animation:fadeUp 1s cubic-bezier(.22,1,.36,1) .15s both}
  .fade-2{animation:fadeUp 1s cubic-bezier(.22,1,.36,1) .32s both}
  .fade-3{animation:fadeUp 1s cubic-bezier(.22,1,.36,1) .50s both}
  .fade-4{animation:fadeUp 1s cubic-bezier(.22,1,.36,1) .66s both}
  .fade-5{animation:fadeUp 1s cubic-bezier(.22,1,.36,1) .90s both}

  .nav-link{font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:rgba(244,238,255,.72);text-decoration:none;cursor:none;transition:color .2s;font-family:'DM Sans',sans-serif}
  .nav-link:hover{color:#fff}

  .tag{display:inline-block;padding:5px 13px;border-radius:100px;border:1px solid rgba(255,255,255,.18);font-size:11px;letter-spacing:.04em;color:rgba(244,238,255,.80);cursor:none;transition:all .22s;font-family:'DM Sans',sans-serif;background:rgba(255,255,255,.05)}
  .tag:hover{background:#D946A8;color:#fff;border-color:#D946A8}

  .btn-primary{display:inline-block;padding:13px 30px;border-radius:100px;background:linear-gradient(135deg,#D946A8,#9333EA);color:#fff;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;letter-spacing:.06em;text-decoration:none;cursor:none;border:none;transition:opacity .25s,transform .25s;box-shadow:0 4px 24px rgba(217,70,168,.4)}
  .btn-primary:hover{opacity:.82;transform:translateY(-2px)}

  .btn-ghost{display:inline-block;padding:13px 30px;border-radius:100px;background:rgba(255,255,255,.09);color:#fff;border:1px solid rgba(255,255,255,.22);font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;letter-spacing:.06em;text-decoration:none;cursor:none;transition:background .25s,transform .25s;backdrop-filter:blur(10px)}
  .btn-ghost:hover{background:rgba(255,255,255,.16);transform:translateY(-2px)}

  .btn-accent-big{display:inline-block;padding:15px 48px;border-radius:100px;background:linear-gradient(135deg,#D946A8,#9333EA);color:#fff;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:600;letter-spacing:.06em;text-decoration:none;cursor:none;transition:opacity .25s,transform .25s;box-shadow:0 8px 40px rgba(217,70,168,.42)}
  .btn-accent-big:hover{opacity:.82;transform:translateY(-2px)}

  .grad-text{background:linear-gradient(135deg,#D946A8,#A855F7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}

  .contact-card{background:rgba(14,4,32,.88);backdrop-filter:blur(24px);border:1px solid rgba(217,70,168,.22);border-radius:24px;overflow:hidden;box-shadow:0 32px 80px rgba(0,0,0,.48)}
  .c-row{display:flex;justify-content:space-between;align-items:center;padding:13px 20px;border:1px solid rgba(255,255,255,.10);border-radius:12px;background:rgba(255,255,255,.04);transition:background .2s}
  .c-row:hover{background:rgba(217,70,168,.10)}
  .c-label{font-size:13px;color:rgba(244,238,255,.62);font-family:'DM Sans',sans-serif}
  .c-val{font-size:13px;color:#F4EEFF;font-weight:500;font-family:'DM Sans',sans-serif;text-decoration:none;cursor:none}
  .c-val:hover{color:#D946A8}

  .ftab{flex:1;padding:10px;border-radius:10px;border:none;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;letter-spacing:.04em;cursor:none;transition:all .25s}
  .ftab.on{background:linear-gradient(135deg,#D946A8,#9333EA);color:#fff;box-shadow:0 4px 16px rgba(217,70,168,.35)}
  .ftab.off{background:transparent;color:rgba(244,238,255,.55)}
  .ftab.off:hover{color:#fff;background:rgba(255,255,255,.07)}

  .fi{width:100%;padding:13px 16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:12px;color:#F4EEFF;font-family:'DM Sans',sans-serif;font-size:13px;outline:none;transition:border-color .2s,background .2s}
  .fi::placeholder{color:rgba(244,238,255,.38)}
  .fi:focus{border-color:rgba(217,70,168,.55);background:rgba(217,70,168,.06)}
  .fi option{background:#160830;color:#F4EEFF}

  .cblink{display:inline-block;width:2px;height:.9em;background:#D946A8;margin-left:2px;vertical-align:middle;animation:blink .85s step-end infinite}

  @media(max-width:1024px){
    .pgrid{grid-template-columns:1fr 1fr !important}
    .agrid{grid-template-columns:1fr !important}
    .sgrid{grid-template-columns:1fr 1fr !important}
    .cgrid{grid-template-columns:1fr !important}
    .aphoto{display:none !important}
  }
  @media(max-width:640px){
    .pgrid{grid-template-columns:1fr !important}
    .sgrid{grid-template-columns:1fr !important}
    .hcanvas{display:none !important}
    .hmask{display:none !important}
    .navdefault{display:none !important}
  }
`;

/* ═══════════════════════════════
   COMPONENT
═══════════════════════════════ */
export default function Portfolio() {
  const [dot,      setDot]      = useState({ x: -200, y: -200 });
  const [ring,     setRing]     = useState({ x: -200, y: -200 });
  const [hovering, setHovering] = useState(false);
  const [scrollY,  setScrollY]  = useState(0);
  const [navPill,  setNavPill]  = useState(false);
  const [formTab,  setFormTab]  = useState("quick");
  const [formData, setFormData] = useState({ name:"", email:"", type:"Project inquiry", msg:"" });
  const [sent,     setSent]     = useState(false);

  const typed = useTyping("Let's talk!", 80, 2800);
  const ww    = useWindowWidth();
  const isSm  = ww < 640;
  const PAD   = isSm ? "22px" : ww < 1024 ? "40px" : "64px";

  const mouseRef  = useRef({ x: -200, y: -200 });
  const ringRef   = useRef({ x: -200, y: -200 });
  const rafRef    = useRef(null);
  const canvasRef = useRef(null);

  const hov = { onMouseEnter:()=>setHovering(true), onMouseLeave:()=>setHovering(false) };

  const goTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth", block:"start" });
  };

  /* cursor lerp — always active */
  useEffect(() => {
    const lerp = (a,b,t) => a+(b-a)*t;
    const loop = () => {
      ringRef.current.x = lerp(ringRef.current.x, mouseRef.current.x, 0.08);
      ringRef.current.y = lerp(ringRef.current.y, mouseRef.current.y, 0.08);
      setRing({ x:ringRef.current.x, y:ringRef.current.y });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const fn = (e) => { mouseRef.current={x:e.clientX,y:e.clientY}; setDot({x:e.clientX,y:e.clientY}); };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  useEffect(() => {
    const fn = () => { setScrollY(window.scrollY); setNavPill(window.scrollY>80); };
    window.addEventListener("scroll", fn, { passive:true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    els.forEach(el => {
      el.style.opacity="0"; el.style.transform="translateY(36px)";
      el.style.transition="opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)";
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => { entry.target.style.opacity="1"; entry.target.style.transform="translateY(0)"; },
            parseInt(entry.target.dataset.delay||"0",10));
          obs.unobserve(entry.target);
        }
      });
    }, { threshold:0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ═══ Three.js: Network Graph ═══
     Represents the intersection of design systems,
     data relationships and frontend component trees.
  ══════════════════════════════════════════════════ */
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const getSize = () => ({ w:Math.round(window.innerWidth*0.56), h:window.innerHeight });
    let {w,h} = getSize();
    canvas.style.width=w+"px"; canvas.style.height=h+"px";

    const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
    renderer.setSize(w,h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.setClearColor(0x000000,0);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46,w/h,0.1,100);
    camera.position.set(0,0,8);

    const group = new THREE.Group();
    scene.add(group);

    /* ── Node positions: fibonacci sphere for even spread ── */
    const N     = 32;
    const nodes = [];
    const PHI   = Math.PI * (1 + Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const phi   = Math.acos(1 - 2*(i+0.5)/N);
      const theta = PHI * i;
      const r     = 1.55 + (Math.sin(i*1.3)*0.5 + 0.5)*0.75;
      nodes.push(new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      ));
    }

    /* ── Node spheres ── */
    const nodeMeshes = [];
    nodes.forEach((pos, i) => {
      const isHub  = i % 6 === 0;
      const size   = isHub ? 0.115 : 0.058;
      const col    = isHub ? 0xEC4899 : (i%3===0 ? 0xA855F7 : 0xD946A8);
      const emiCol = isHub ? 0xD946A8 : 0x7C3AED;
      const geo = new THREE.SphereGeometry(size,10,10);
      const mat = new THREE.MeshStandardMaterial({
        color:col, roughness:0.2, metalness:0.65,
        emissive:emiCol, emissiveIntensity: isHub ? 0.5 : 0.22,
      });
      const m = new THREE.Mesh(geo,mat);
      m.position.copy(pos);
      m.userData = { baseScale:1, phase: Math.random()*Math.PI*2, speed: 0.6+Math.random()*0.4 };
      group.add(m);
      nodeMeshes.push(m);
    });

    /* ── Connection lines between nearby nodes ── */
    const lineVerts = [];
    const DIST      = 1.35;
    for (let i=0; i<N; i++) {
      for (let j=i+1; j<N; j++) {
        if (nodes[i].distanceTo(nodes[j]) < DIST) {
          lineVerts.push(nodes[i].x, nodes[i].y, nodes[i].z);
          lineVerts.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(lineVerts),3));
    const lineMat = new THREE.LineBasicMaterial({ color:0xA855F7, transparent:true, opacity:0.28 });
    const lineSegs = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lineSegs);

    /* ── Outer boundary ring ── */
    const ringGeos = [], ringMats = [], ringMeshes = [];
    [
      { r:2.85, tube:0.014, col:0xD946A8, op:0.55, rx:Math.PI/2 },
      { r:3.10, tube:0.009, col:0x9333EA, op:0.40, rx:Math.PI/5, rz:Math.PI/4 },
    ].forEach(d => {
      const rg = new THREE.TorusGeometry(d.r,d.tube,8,120);
      const rm = new THREE.MeshBasicMaterial({color:d.col,transparent:true,opacity:d.op});
      const m  = new THREE.Mesh(rg,rm);
      m.rotation.set(d.rx||0, 0, d.rz||0);
      scene.add(m);
      ringGeos.push(rg); ringMats.push(rm); ringMeshes.push(m);
    });

    /* ── Floating particles ── */
    const pCount = 90;
    const pPos   = new Float32Array(pCount*3);
    for (let i=0;i<pCount;i++) {
      const r=4.2+Math.random()*2.5, th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
      pPos[i*3]=r*Math.sin(ph)*Math.cos(th); pPos[i*3+1]=r*Math.sin(ph)*Math.sin(th); pPos[i*3+2]=r*Math.cos(ph);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos,3));
    const pMat     = new THREE.PointsMaterial({color:0xC084FC,size:0.05,transparent:true,opacity:0.60});
    const particles = new THREE.Points(pGeo,pMat);
    scene.add(particles);

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0xA855F7,0.7));
    const dl =new THREE.DirectionalLight(0xEC4899,2.8); dl.position.set(6,8,4);   scene.add(dl);
    const dl2=new THREE.DirectionalLight(0x7C3AED,1.8); dl2.position.set(-6,-4,3); scene.add(dl2);
    const pt =new THREE.PointLight(0xD946A8,3.0,14);    pt.position.set(3,2,3);    scene.add(pt);
    const pt2=new THREE.PointLight(0x9333EA,2.0,10);    pt2.position.set(-3,-2,2); scene.add(pt2);

    /* ── Animation ── */
    const clock = new THREE.Clock(); let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Whole network rotates slowly
      group.rotation.y = t * 0.13;
      group.rotation.x = t * 0.07;

      // Hub nodes breathe/pulse
      nodeMeshes.forEach(nm => {
        if (nm.userData.baseScale) {
          const s = 1 + Math.sin(t * nm.userData.speed + nm.userData.phase) * 0.18;
          nm.scale.setScalar(s);
        }
      });

      // Rings orbit
      ringMeshes[0].rotation.y =  t * 0.38;
      ringMeshes[1].rotation.y = -t * 0.25;
      ringMeshes[1].rotation.x =  ringMeshes[1].rotation.x + 0.002;

      // Particle drift
      particles.rotation.y = t * 0.05;

      // Orbiting lights
      pt.position.x  = Math.sin(t*0.55)*5; pt.position.y  = Math.cos(t*0.40)*4;
      pt2.position.x = Math.cos(t*0.45)*4; pt2.position.z = Math.sin(t*0.35)*3;

      renderer.render(scene,camera);
    };
    animate();

    const onResize = () => {
      const s=getSize(); canvas.style.width=s.w+"px"; canvas.style.height=s.h+"px";
      renderer.setSize(s.w,s.h); camera.aspect=s.w/s.h; camera.updateProjectionMatrix();
    };
    window.addEventListener("resize",onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize",onResize);
      renderer.dispose();
      nodeMeshes.forEach(m=>{ m.geometry.dispose(); m.material.dispose(); });
      [lineGeo,lineMat,pGeo,pMat,...ringGeos,...ringMats].forEach(x=>x.dispose());
    };
  }, []);

  const handleSend = () => {
    setSent(true);
    setFormData({name:"",email:"",type:"Project inquiry",msg:""});
    setTimeout(()=>setSent(false),3500);
  };

  /* ═══ RENDER ═══ */
  return (
    <div style={{fontFamily:"'DM Sans',sans-serif",background:BG,backgroundAttachment:"fixed",color:"#F4EEFF",overflowX:"hidden",minHeight:"100vh"}}>
      <style>{CSS}</style>

      {/* Ambient orbs */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
        <div style={{position:"absolute",width:"72vw",height:"72vw",borderRadius:"50%",top:"-22%",left:"-18%",background:"radial-gradient(circle,rgba(147,51,234,.20) 0%,transparent 65%)",animation:"floatOrb 18s ease-in-out infinite"}}/>
        <div style={{position:"absolute",width:"62vw",height:"62vw",borderRadius:"50%",bottom:"-12%",right:"-12%",background:"radial-gradient(circle,rgba(217,70,168,.18) 0%,transparent 65%)",animation:"floatOrb 22s ease-in-out infinite reverse"}}/>
        <div style={{position:"absolute",width:"42vw",height:"42vw",borderRadius:"50%",top:"40%",left:"50%",background:"radial-gradient(circle,rgba(168,85,247,.12) 0%,transparent 65%)",animation:"floatOrb 15s ease-in-out infinite 3s"}}/>
      </div>

      {/* ── Custom Cursor — always on ── */}
      <div style={{position:"fixed",zIndex:9999,pointerEvents:"none",width:7,height:7,borderRadius:"50%",background:"#D946A8",boxShadow:"0 0 10px rgba(217,70,168,0.8)",left:dot.x-3.5,top:dot.y-3.5,transition:"opacity .2s"}}/>
      <div style={{position:"fixed",zIndex:9998,pointerEvents:"none",borderRadius:"50%",width:hovering?48:34,height:hovering?48:34,border:`1.5px solid ${hovering?"#D946A8":"rgba(255,255,255,.32)"}`,left:ring.x-(hovering?24:17),top:ring.y-(hovering?24:17),transition:"width .32s ease,height .32s ease,border-color .32s ease",backdropFilter:"blur(0px)"}}/>

      {/* ── Navbar ── */}
      <nav style={{position:"fixed",zIndex:1000,left:0,right:0,top:0,transition:"all .45s cubic-bezier(.22,1,.36,1)",...(navPill?{display:"flex",justifyContent:"center",padding:"14px 0"}:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:`20px ${PAD}`})}}>
        {navPill ? (
          <div style={{display:"flex",gap:isSm?20:36,alignItems:"center",padding:"10px 26px",background:"rgba(12,4,24,.72)",backdropFilter:"blur(20px)",borderRadius:100,border:"1px solid rgba(217,70,168,.26)",boxShadow:"0 4px 32px rgba(217,70,168,.14)"}}>
            {["About","Projects","Skills","Contact"].map(s=>(
              <a key={s} href={`#${s.toLowerCase()}`} onClick={goTo(s.toLowerCase())} className="nav-link" {...hov}>{s}</a>
            ))}
          </div>
        ) : (
          <>
            <span style={{fontFamily:"Syne",fontWeight:800,fontSize:15,letterSpacing:".03em"}}>MA<span style={{color:"#D946A8"}}>.</span></span>
            <div className="navdefault" style={{display:"flex",gap:40}}>
              {["About","Projects","Skills","Contact"].map(s=>(
                <a key={s} href={`#${s.toLowerCase()}`} onClick={goTo(s.toLowerCase())} className="nav-link" {...hov}>{s}</a>
              ))}
            </div>
          </>
        )}
      </nav>

      {/* ══════════════════════════════════
          HERO
      ══════════════════════════════════ */}
      <section style={{position:"relative",zIndex:1,minHeight:"100vh",display:"flex",alignItems:"center",overflow:"hidden",padding:`0 ${PAD}`}}>
        <canvas ref={canvasRef} className="hcanvas" style={{position:"absolute",right:-10,top:0,pointerEvents:"none",zIndex:0,transform:`translateY(${scrollY*.14}px)`}}/>
        <div className="hmask" style={{position:"absolute",right:"42%",top:0,bottom:0,width:260,zIndex:1,pointerEvents:"none",background:"linear-gradient(to right,#0C0418 30%,transparent)"}}/>

        {/* Badge */}
        <div className="fade-1" style={{position:"absolute",top:isSm?80:36,right:PAD,zIndex:3,display:"flex",alignItems:"center",gap:8,background:"rgba(217,70,168,.10)",border:"1px solid rgba(217,70,168,.28)",backdropFilter:"blur(10px)",padding:"8px 16px",borderRadius:100}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:"#D946A8",boxShadow:"0 0 8px rgba(217,70,168,.8)"}}/>
          <span style={{fontSize:9,letterSpacing:".16em",color:"rgba(244,238,255,.82)",textTransform:"uppercase"}}>Available for opportunities</span>
        </div>

        <div style={{position:"relative",zIndex:2,maxWidth:isSm?"100%":680,transform:`translateY(${scrollY*-0.08}px)`,paddingTop:isSm?100:0}}>
          <p className="fade-1" style={{fontSize:10,letterSpacing:".24em",color:"rgba(244,238,255,.65)",textTransform:"uppercase",marginBottom:24,display:"flex",alignItems:"center",gap:12}}>
            <span style={{display:"inline-block",width:24,height:1,background:"linear-gradient(to right,#D946A8,transparent)"}}/>
            UI/UX · Frontend · Data Systems
          </p>

          <h1 className="fade-2" style={{fontFamily:"Syne",fontWeight:800,fontSize:"clamp(50px,9.5vw,116px)",lineHeight:.9,letterSpacing:"-.035em",marginBottom:28}}>
            Maame<br/>
            <span style={{background:"linear-gradient(135deg,#F0ABDC,#D946A8,#9333EA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Adepa</span>
            <span style={{color:"rgba(255,255,255,.2)"}}>.</span>
          </h1>

          <p className="fade-3" style={{fontSize:"clamp(14px,1.8vw,18px)",fontWeight:300,lineHeight:1.8,color:"rgba(244,238,255,.88)",maxWidth:420,marginBottom:44}}>
            I Design the Frontend and Structure<br/>the Intelligence Behind It.
          </p>

          <div className="fade-4" style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <a href="#projects" onClick={goTo("projects")} className="btn-primary" {...hov}>View Work</a>
            <a href="#contact"  onClick={goTo("contact")}  className="btn-ghost"   {...hov}>Get in Touch</a>
          </div>
        </div>

        {!isSm && (
          <div className="fade-5" style={{position:"absolute",bottom:36,left:PAD,display:"flex",alignItems:"flex-end",gap:12,opacity:scrollY>60?0:1,transition:"opacity .5s"}}>
            <div style={{width:1,height:52,background:"linear-gradient(to bottom,#D946A8,transparent)",animation:"linePulse 2.2s ease-in-out infinite",transformOrigin:"top"}}/>
            <span style={{fontSize:9,letterSpacing:".22em",color:"rgba(244,238,255,.50)",textTransform:"uppercase",writingMode:"vertical-rl",marginBottom:4}}>Scroll</span>
          </div>
        )}
      </section>

      {/* ══════════════════════════════════
          ABOUT
      ══════════════════════════════════ */}
      <section id="about" style={{position:"relative",zIndex:1,padding:`96px ${PAD}`}}>
        <div className="agrid" style={{maxWidth:1060,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:isSm?40:80,alignItems:"center"}}>
          {/* Photo */}
          <div className="aphoto" data-reveal style={{
            aspectRatio:"3/4",
            borderRadius:22,
            overflow:"hidden",
            position:"relative",
            border:"1px solid rgba(255,255,255,.13)",
            }}>
            <img
                src="/photo.jpeg"
                alt="Maame Adepa"
                style={{
                position:"absolute",
                inset:0,
                width:"100%",
                height:"100%",
                objectFit:"cover",
                objectPosition:"center top",
                }}
            />
          </div>

          {/* Text */}
          <div>
            <p data-reveal className="grad-text" style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase",marginBottom:16}}>About me</p>
            <h2 data-reveal data-delay="80" style={{fontFamily:"Syne",fontWeight:700,fontSize:"clamp(28px,3.6vw,46px)",lineHeight:1.08,letterSpacing:"-.025em",marginBottom:26,color:"#fff"}}>
              Designer who<br/>thinks in systems.
            </h2>
            <p data-reveal data-delay="140" style={{fontSize:15,lineHeight:1.9,color:"rgba(244,238,255,.88)",fontWeight:300,marginBottom:16}}>
              I am Maame Adepa, a multidisciplinary creator at the intersection of visual design, frontend engineering and data intelligence.
            </p>
            <p data-reveal data-delay="190" style={{fontSize:15,lineHeight:1.9,color:"rgba(244,238,255,.88)",fontWeight:300,marginBottom:36}}>
              I believe beautiful interfaces and well structured data are two sides of the same coin. I craft what users see and the systems that make it intelligent.
            </p>
            <div data-reveal data-delay="250"><a href="#contact" onClick={goTo("contact")} className="btn-primary" {...hov}>Let&rsquo;s Talk →</a></div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          PROJECTS
      ══════════════════════════════════ */}
      <section id="projects" style={{position:"relative",zIndex:1,padding:`80px ${PAD} 100px`}}>
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.18)",zIndex:0}}/>
        <div style={{maxWidth:1060,margin:"0 auto",position:"relative",zIndex:1}}>
          <div style={{marginBottom:56}}>
            <p data-reveal className="grad-text" style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase",marginBottom:14}}>Work</p>
            <h2 data-reveal data-delay="60" style={{fontFamily:"Syne",fontWeight:700,fontSize:"clamp(30px,5vw,58px)",letterSpacing:"-.028em",lineHeight:1,color:"#fff"}}>Selected Projects</h2>
          </div>

          <div className="pgrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {PROJECTS.map((p,i)=>(
              <Card3D key={i} onHoverChange={h=>setHovering(h)}>
                <div data-reveal data-delay={`${i*90}`} style={{padding:"34px 28px",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",inset:0,borderRadius:22,background:`radial-gradient(ellipse at 50% 0%,${p.glow} 0%,transparent 65%)`,pointerEvents:"none"}}/>
                  <div style={{position:"relative"}}>
                    <div style={{width:32,height:3,borderRadius:2,marginBottom:24,background:"linear-gradient(135deg,#D946A8,#9333EA)",boxShadow:"0 2px 12px rgba(217,70,168,.45)"}}/>
                    <p style={{fontSize:9,letterSpacing:".2em",color:"rgba(244,238,255,.65)",textTransform:"uppercase",marginBottom:9,fontFamily:"DM Sans"}}>{p.type}</p>
                    <h3 style={{fontFamily:"Syne",fontSize:18,fontWeight:700,letterSpacing:"-.01em",lineHeight:1.25,marginBottom:12,color:"#fff"}}>{p.title}</h3>
                    <p style={{fontSize:13,lineHeight:1.85,color:"rgba(244,238,255,.84)",fontWeight:300,marginBottom:22}}>{p.desc}</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:22}}>
                      {p.tags.map(t=><span key={t} className="tag" {...hov}>{t}</span>)}
                    </div>
                    <div style={{paddingTop:18,borderTop:"1px solid rgba(255,255,255,.10)",display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:5,height:5,borderRadius:"50%",background:"rgba(217,70,168,.42)"}}/>
                      <span style={{fontSize:9,letterSpacing:".14em",color:"rgba(244,238,255,.44)",textTransform:"uppercase",fontFamily:"DM Sans"}}>Placeholder · Coming Soon</span>
                    </div>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          SKILLS
      ══════════════════════════════════ */}
      <section id="skills" style={{position:"relative",zIndex:1,padding:`96px ${PAD}`}}>
        <div style={{maxWidth:1060,margin:"0 auto"}}>
          <div style={{marginBottom:60}}>
            <p data-reveal className="grad-text" style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase",marginBottom:14}}>Toolkit</p>
            <h2 data-reveal data-delay="60" style={{fontFamily:"Syne",fontWeight:700,fontSize:"clamp(30px,5vw,58px)",letterSpacing:"-.028em",color:"#fff"}}>Skills & Tools</h2>
          </div>

          <div className="sgrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:48}}>
            {Object.entries(SKILLS).map(([cat,items],i)=>(
              <div key={cat} data-reveal data-delay={`${i*100}`}>
                <p className="grad-text" style={{fontFamily:"Syne",fontSize:11,fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",marginBottom:16}}>{cat}</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:9}}>
                  {items.map(s=><span key={s} className="tag" {...hov}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div data-reveal data-delay="200" style={{marginTop:72,display:"flex",alignItems:"center",gap:20}}>
            <div style={{flex:1,height:1,background:"rgba(255,255,255,.09)"}}/>
            <span style={{fontSize:9,letterSpacing:".18em",color:"rgba(244,238,255,.40)",textTransform:"uppercase",whiteSpace:"nowrap"}}>Always learning · Always growing</span>
            <div style={{flex:1,height:1,background:"rgba(255,255,255,.09)"}}/>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          CONTACT
      ══════════════════════════════════ */}
      <section id="contact" style={{position:"relative",zIndex:1,padding:`100px ${PAD}`,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"rgba(6,1,16,.52)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:"50%",left:"30%",transform:"translate(-50%,-50%)",width:"70vw",height:"70vw",borderRadius:"50%",background:"radial-gradient(circle,rgba(147,51,234,.12) 0%,transparent 60%)",pointerEvents:"none"}}/>

        <div className="cgrid" style={{maxWidth:1060,margin:"0 auto",position:"relative",zIndex:1,display:"grid",gridTemplateColumns:"1fr 1fr",gap:isSm?48:72,alignItems:"start"}}>

          {/* Left */}
          <div style={{paddingTop:12}}>
            <p data-reveal className="grad-text" style={{fontSize:10,letterSpacing:".22em",textTransform:"uppercase",marginBottom:18}}>Contact</p>

            <h2 data-reveal data-delay="60" style={{fontFamily:"Syne",fontWeight:800,fontSize:"clamp(48px,7vw,90px)",letterSpacing:"-.04em",lineHeight:.9,marginBottom:0,color:"#fff"}}>Contact</h2>

            <div data-reveal data-delay="110" style={{width:"100%",height:2,marginTop:18,marginBottom:28,background:"linear-gradient(to right,rgba(217,70,168,.7),transparent)"}}/>

            <p data-reveal data-delay="150" style={{fontSize:15,lineHeight:1.85,color:"rgba(244,238,255,.88)",fontWeight:300,marginBottom:20,maxWidth:400}}>
              I would love to hear from you. Drop me a message anytime and I will get back to you as soon as possible.
            </p>

            <p data-reveal data-delay="190" style={{fontSize:15,lineHeight:1.85,color:"rgba(244,238,255,.88)",fontWeight:300,maxWidth:400}}>
              Prefer to reach out directly?<br/>
              <a href="mailto:maameyaaobengwiafe@gmail.com" style={{color:"#D946A8",textDecoration:"none",fontWeight:500,cursor:"none"}} {...hov}>
                maameyaaobengwiafe@gmail.com
              </a>
            </p>

            <div data-reveal data-delay="230" style={{width:180,height:2,marginTop:28,background:"linear-gradient(to right,rgba(217,70,168,.45),transparent)"}}/>
          </div>

          {/* Contact Card */}
          <div data-reveal data-delay="100" className="contact-card">
            <div style={{padding:"22px 26px",background:"linear-gradient(135deg,rgba(6,1,18,.96),rgba(22,5,52,.96))",borderBottom:"1px solid rgba(217,70,168,.18)"}}>
              <p style={{fontSize:11,color:"rgba(244,238,255,.54)",letterSpacing:".08em",textTransform:"uppercase",marginBottom:5,fontFamily:"DM Sans"}}>Get in touch with me!</p>
              <p style={{fontFamily:"Syne",fontWeight:700,fontSize:24,letterSpacing:"-.02em",color:"#fff",minHeight:32}}>
                {typed}<span className="cblink"/>
              </p>
            </div>

            <div style={{padding:"20px 24px",display:"flex",flexDirection:"column",gap:9}}>
              {[
                { label:"Email",    value:"maameyaaobengwiafe@gmail.com", href:"mailto:maameyaaobengwiafe@gmail.com" },
                { label:"Phone",    value:"0592311033",                    href:"tel:+233592311033" },
                { label:"GitHub",   value:"maameadepa",                    href:"https://github.com/maameadepa" },
                { label:"LinkedIn", value:"View Profile",                  href:"https://www.linkedin.com/in/maameadepa" },
              ].map(row=>(
                <div key={row.label} className="c-row">
                  <span className="c-label">{row.label}</span>
                  <a href={row.href} className="c-val" target="_blank" rel="noopener noreferrer" {...hov}>{row.value}</a>
                </div>
              ))}
            </div>

            <div style={{padding:"0 24px 16px"}}>
              <div style={{display:"flex",gap:8,background:"rgba(255,255,255,.05)",padding:5,borderRadius:13,border:"1px solid rgba(255,255,255,.09)"}}>
                {["quick","detailed"].map(t=>(
                  <button key={t} className={`ftab ${formTab===t?"on":"off"}`} onClick={()=>setFormTab(t)} {...hov}>
                    {t==="quick"?"Quick Form":"Detailed Form"}
                  </button>
                ))}
              </div>
            </div>

            <div style={{padding:"0 24px 24px",display:"flex",flexDirection:"column",gap:10}}>
              {sent ? (
                <div style={{textAlign:"center",padding:"24px 0"}}>
                  <div style={{fontSize:26,marginBottom:8}}>✨</div>
                  <p style={{fontFamily:"Syne",fontWeight:600,fontSize:15,color:"#fff",marginBottom:6}}>Message sent!</p>
                  <p style={{fontSize:13,color:"rgba(244,238,255,.64)"}}>I will get back to you shortly.</p>
                </div>
              ):(
                <>
                  <input className="fi" placeholder="Your name"  value={formData.name}  onChange={e=>setFormData(p=>({...p,name:e.target.value}))}/>
                  <input className="fi" placeholder="Your email" type="email" value={formData.email} onChange={e=>setFormData(p=>({...p,email:e.target.value}))}/>
                  {formTab==="quick" ? (
                    <select className="fi" value={formData.type} onChange={e=>setFormData(p=>({...p,type:e.target.value}))}>
                      {["Project inquiry","UI/UX Design","Frontend Development","Data Systems","Collaboration","Just saying hi 👋"].map(o=><option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <textarea className="fi" placeholder="Tell me about your project or idea..." rows={4} value={formData.msg} onChange={e=>setFormData(p=>({...p,msg:e.target.value}))} style={{resize:"none"}}/>
                  )}
                  <button onClick={handleSend} {...hov} style={{marginTop:4,padding:"14px",background:"linear-gradient(135deg,#D946A8,#9333EA)",color:"#fff",border:"none",borderRadius:12,fontFamily:"DM Sans",fontSize:14,fontWeight:600,letterSpacing:".05em",cursor:"none",boxShadow:"0 6px 28px rgba(217,70,168,.42)",transition:"opacity .25s"}}>
                    {formTab==="quick" ? "Send Quick Request" : "Send Message"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{position:"relative",zIndex:1,padding:`18px ${PAD}`,borderTop:"1px solid rgba(255,255,255,.07)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,background:"rgba(6,1,16,.45)"}}>
        <span style={{fontFamily:"Syne",fontSize:13,color:"rgba(244,238,255,.24)"}}>© 2025 Maame Adepa Yaa Nkunim</span>
        <span style={{fontSize:10,letterSpacing:".1em",color:"rgba(244,238,255,.24)",textTransform:"uppercase"}}>Designed & built with care</span>
      </footer>
    </div>
  );
}
