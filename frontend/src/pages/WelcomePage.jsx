import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/* ── Particle + 3D BFX canvas ─────────────────────────────────────────────── */
function WelcomeBFX() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf, W, H;
    const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    // Stars
    const STARS = Array.from({ length: 120 }, () => ({
      x: Math.random() * 2000, y: Math.random() * 1200,
      r: Math.random() * 1.5 + .3, a: Math.random(),
      va: (Math.random() - .5) * .012,
    }));

    // 3D Cubes
    const CUBES = Array.from({ length: 18 }, () => ({
      x: Math.random() * 2000, y: Math.random() * 1200,
      z: Math.random() * 500 + 60,
      s: Math.random() * 45 + 18,
      vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6,
      vz: (Math.random() - .5) * .4,
      hue: 250 + Math.random() * 80,
    }));

    // Rings
    const RINGS = Array.from({ length: 6 }, (_, i) => ({
      x: (i % 3) * .33 * 2000 + 333,
      y: (Math.floor(i / 3)) * .5 * 1200 + 300,
      r: 80 + i * 40, phase: i * 1.05,
    }));

    function drawCube(b) {
      const sc = 600 / (600 + b.z), s = b.s * sc;
      const a = Math.max(.04, .5 - b.z / 700);
      const h = s * .55, hw = s * .5;
      const { x: cx, y: cy, hue } = b;
      [[  [0,-h],[hw,-h/2],[0,0],[-hw,-h/2]  , `hsla(${hue},70%,70%,${a})`  , `hsla(${hue},60%,85%,${a*.5})`],
       [ [-hw,-h/2],[0,0],[0,h*.7],[-hw,h*.2] , `hsla(${hue},50%,50%,${a*.75})`, `hsla(${hue},55%,65%,${a*.35})`],
       [  [hw,-h/2],[0,0],[0,h*.7],[hw,h*.2]  , `hsla(${hue},52%,45%,${a*.65})`, `hsla(${hue},55%,60%,${a*.35})`],
      ].forEach(([pts, fill, stroke]) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0]+cx, pts[0][1]+cy);
        pts.slice(1).forEach(p => ctx.lineTo(p[0]+cx, p[1]+cy));
        ctx.closePath();
        ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = .7;
        ctx.fill(); ctx.stroke();
      });
    }

    let t = 0;
    function draw() {
      t += .012;
      ctx.clearRect(0, 0, W, H);
      // bg
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#050310"); g.addColorStop(.5, "#0a061a"); g.addColorStop(1, "#060214");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // rings
      RINGS.forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(r.x % W, r.y % H, r.r + Math.sin(t + r.phase) * 15, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139,92,246,${.06 + Math.sin(t + r.phase) * .04})`;
        ctx.lineWidth = 1.5; ctx.stroke();
      });

      // stars
      STARS.forEach(s => {
        s.a += s.va; if (s.a > 1 || s.a < 0) s.va *= -1;
        ctx.beginPath(); ctx.arc(s.x % W, s.y % H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,200,255,${s.a * .8})`; ctx.fill();
      });

      // cubes
      CUBES.sort((a, b) => b.z - a.z).forEach(b => {
        drawCube(b);
        b.x += b.vx; b.y += b.vy; b.z += b.vz;
        if (b.x < -80) b.x = W + 80; if (b.x > W + 80) b.x = -80;
        if (b.y < -80) b.y = H + 80; if (b.y > H + 80) b.y = -80;
        if (b.z < 20) b.z = 520; if (b.z > 520) b.z = 20;
      });

      // center glow
      const cg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.min(W,H)*.6);
      cg.addColorStop(0, `rgba(120,60,255,${.08 + Math.sin(t) * .03})`);
      cg.addColorStop(1, "transparent");
      ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);

      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />;
}

/* ── Animated text reveal ────────────────────────────────────────────────────── */
function TypeWriter({ text, delay = 0 }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setShown(text.slice(0, i));
        if (i >= text.length) clearInterval(iv);
      }, 35);
      return () => clearInterval(iv);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay]);
  return <span>{shown}<span className="animate-pulse">|</span></span>;
}

/* ── Floating badge ─────────────────────────────────────────────────────────── */
function FloatBadge({ icon, text, style }) {
  return (
    <div className="absolute hidden md:flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl px-4 py-2.5 text-white text-xs font-bold shadow-xl animate-bounce"
      style={{ animationDuration: "3s", ...style }}>
      <span className="text-lg">{icon}</span> {text}
    </div>
  );
}

/* ── Welcome page ───────────────────────────────────────────────────────────── */
export default function WelcomePage({ destination = "/shop" }) {
  const navigate = useNavigate();
  const { isAuth, user } = useAuth();
  const [step, setStep] = useState(0); // 0=welcome, 1=exiting

  const name = user?.username ?? user?.name ?? null;
  const isDeals = destination === "/deals";

  function handleEnter() {
    setStep(1);
    setTimeout(() => navigate(destination), 700);
  }

  // Auto-proceed after 6s if no interaction
  useEffect(() => {
    const t = setTimeout(handleEnter, 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-700 ${step === 1 ? "opacity-0 scale-110" : "opacity-100 scale-100"}`}>
      <WelcomeBFX />

      {/* Floating badges */}
      <FloatBadge icon="🛡️" text="Trust & Quality" style={{ top: "15%", left: "5%" }} />
      <FloatBadge icon="🚚" text="Fast Delivery" style={{ top: "20%", right: "5%", animationDelay: ".5s" }} />
      <FloatBadge icon="↩️" text="Easy Returns" style={{ bottom: "25%", left: "4%", animationDelay: "1s" }} />
      <FloatBadge icon="💳" text="Secure Payments" style={{ bottom: "30%", right: "4%", animationDelay: "1.5s" }} />
      <FloatBadge icon="🎯" text="Best Prices" style={{ top: "55%", left: "2%", animationDelay: ".8s" }} />
      <FloatBadge icon="🤝" text="Customer First" style={{ top: "50%", right: "2%", animationDelay: "1.2s" }} />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl mx-auto">

        {/* Logo */}
        <div className="mb-6 flex items-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-2xl font-black text-white shadow-[0_0_30px_rgba(139,92,246,.6)]">
            S
          </div>
          <span className="text-3xl font-black text-white tracking-tight">Shop<span className="text-violet-400">XX</span></span>
        </div>

        {/* Greeting */}
        {isAuth && name ? (
          <div className="mb-3">
            <span className="inline-block bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full">
              Welcome back 👋
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white mt-3 leading-tight">
              Hey, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">{name}!</span>
            </h1>
          </div>
        ) : (
          <h1 className="text-5xl md:text-6xl font-black text-white mb-3 leading-tight">
            {isDeals ? (
              <><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">⚡ Hot Deals</span><br />await you!</>
            ) : (
              <>Welcome to<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">ShopXX</span></>
            )}
          </h1>
        )}

        <p className="text-violet-200/70 text-base md:text-lg mb-2 leading-relaxed">
          {isDeals
            ? "The biggest discounts. The best brands. All in one place."
            : "500+ products across every category — delivered across India."}
        </p>

        {/* Typewriter */}
        <p className="text-violet-300/50 text-sm mb-8 h-6 font-mono">
          <TypeWriter
            text={isDeals ? "Up to 60% off on top brands today only..." : "Phones · Shoes · Kitchen · Fashion · Sports · More..."}
            delay={400}
          />
        </p>

        {/* CTA */}
        <button onClick={handleEnter}
          className="group relative px-10 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-base rounded-2xl shadow-[0_0_40px_rgba(139,92,246,.5)] hover:shadow-[0_0_60px_rgba(139,92,246,.7)] hover:-translate-y-1 transition-all active:scale-95 overflow-hidden">
          <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
          <span className="relative">{isDeals ? "⚡ Show Me Deals" : "🛒 Start Shopping"} →</span>
        </button>

        {/* Skip */}
        <button onClick={handleEnter} className="mt-4 text-xs text-violet-400/50 hover:text-violet-400 transition-colors">
          Skip →
        </button>

        {/* Value pills row */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {[
            ["🛡️","Trust & Quality"], ["🚚","Fast Delivery"], ["↩️","Easy Returns"],
            ["💳","Secure Payments"], ["🎯","Best Prices"], ["🤝","Customer First"],
          ].map(([icon, label]) => (
            <span key={label} className="flex items-center gap-1.5 bg-white/[.06] border border-white/[.1] text-white/70 text-[10px] font-semibold px-3 py-1.5 rounded-full">
              {icon} {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
