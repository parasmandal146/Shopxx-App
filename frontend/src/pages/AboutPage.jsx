import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ── data ─────────────────────────────────────────────────────────────────── */
const TEAM = [
  { role: "Founder & CEO",        emoji: "👑", name: "Paras Mandal", color: "from-indigo-500 to-indigo-600", photo: "/paras.jpg" },
  { role: "Designed & Built by",  emoji: "🎨", name: "Paras Mandal", color: "from-indigo-500 to-rose-500",    photo: null },
  { role: "Full Stack Developer", emoji: "💻", name: "Paras Mandal", color: "from-green-500 to-gray-500", photo: null },
  { role: "Product & Strategy",   emoji: "🚀", name: "Paras Mandal", color: "from-amber-500 to-indigo-500", photo: null },
];
const STATS = [
  { end: 100000, suffix: "+", label: "Happy Customers",  icon: "😊" },
  { end: 5000,   suffix: "+", label: "Products Listed",  icon: "📦" },
  { end: 50,     suffix: "+", label: "Cities Served",    icon: "🏙️" },
  { end: 4.8,    suffix: "★", label: "Average Rating",   icon: "⭐", decimal: true },
];
const VALUES = [
  { icon: "🛡️", title: "Trust & Quality",  desc: "Every product is manually verified and quality-checked before it ever reaches our platform. We list only what we'd buy ourselves.", color: "from-blue-500 to-indigo-500" },
  { icon: "↩️", title: "Easy Returns",      desc: "Changed your mind? No problem. 30-day hassle-free returns on every single order — zero questions asked, full refund guaranteed.", color: "from-gray-500 to-green-500" },
  { icon: "🚚", title: "Fast Delivery",     desc: "Same-day delivery in metro cities. Reliable 3-day shipping pan-India. We partner only with trusted logistics providers.", color: "from-indigo-500 to-indigo-600" },
  { icon: "💳", title: "Secure Payments",   desc: "Powered by Razorpay with 256-bit encryption. Your financial data is fully protected and never leaves Indian servers.", color: "from-rose-500 to-indigo-600" },
  { icon: "🎯", title: "Best Prices",       desc: "We negotiate directly with brands and cut out middlemen. Every deal on ShopXX is the sharpest price you'll find anywhere.", color: "from-amber-500 to-indigo-500" },
  { icon: "🤝", title: "Customer First",    desc: "Real humans, 24/7 support. Every issue resolved within 2 hours. Because your satisfaction isn't a metric — it's our mission.", color: "from-green-500 to-gray-500" },
];

const DEV_QUOTES = [
  { quote: "Code is poetry. Every function you write is a verse that machines recite perfectly.", author: "— On clean code" },
  { quote: "The best error message is the one that never shows up. Build with empathy for the user.", author: "— On UX thinking" },
  { quote: "Don't just write code that works. Write code that future-you will understand at 2am.", author: "— On readability" },
  { quote: "Every bug you fix makes you a better developer. Every feature you ship makes you a builder.", author: "— On growth" },
  { quote: "Solo development is not a limitation — it's a superpower. You own every decision, every pixel.", author: "— On indie building" },
  { quote: "Ship early, iterate fast, listen to users. The best software is never finished — it evolves.", author: "— On product mindset" },
];
const TIMELINE = [
  { year: "2022", title: "The Idea",       desc: "Paras sketched the first ShopXX wireframe in a college notebook.", icon: "💡" },
  { year: "2023", title: "Launch",         desc: "Went live with 50 products. 100 customers in week 1.",             icon: "🚀" },
  { year: "2024", title: "Scale Up",       desc: "10,000+ orders, 30 cities, 200+ brand partners onboarded.",        icon: "📈" },
  { year: "2025", title: "Going National", desc: "50+ cities, 5000+ products, ₹1 Cr+ monthly GMV.",                  icon: "🌏" },
];
const STACK = [
  "⚛️ React 19","⚡ Vite 8","🎨 Tailwind CSS","🗃️ Redux Toolkit",
  "🔗 React Router","🌐 Node.js","🍃 MongoDB","🔐 JWT Auth",
  "📧 Nodemailer","💳 Razorpay","☁️ Cloudinary","🔄 Nodemon",
];

/* ── Animated particle canvas BFX ──────────────────────────────────────────── */
function ParticleBG({ height = "100%" }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf, W, H;
    const resize = () => {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const N = 80;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * 1920, y: Math.random() * 900,
      vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
      r: Math.random() * 2 + 1,
    }));

    function draw() {
      ctx.clearRect(0, 0, W, H);
      // deep gradient bg
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0,   "#0d0721");
      g.addColorStop(.45, "#120933");
      g.addColorStop(1,   "#0a0520");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // connections
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 130) * 0.35})`;
            ctx.lineWidth = .6;
            ctx.stroke();
          }
        }
      }
      // dots
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167,139,250,0.7)";
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });

      // floating glows
      const now = Date.now() / 1000;
      [[W*.2, H*.3, 180, "120,40,255"], [W*.75, H*.6, 140, "80,60,220"]].forEach(([cx, cy, r, rgb]) => {
        const gr = ctx.createRadialGradient(cx, cy + Math.sin(now) * 20, 0, cx, cy, r);
        gr.addColorStop(0, `rgba(${rgb},.18)`);
        gr.addColorStop(1, "transparent");
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden />;
}

/* ── Animated counter ───────────────────────────────────────────────────────── */
function Counter({ end, suffix, decimal }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const dur = 1800, step = 16;
      const steps = dur / step;
      let i = 0;
      const t = setInterval(() => {
        i++;
        const progress = 1 - Math.pow(1 - i / steps, 3); // ease-out-cubic
        setVal(+(end * progress).toFixed(decimal ? 1 : 0));
        if (i >= steps) { setVal(end); clearInterval(t); }
      }, step);
    }, { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, decimal]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── Scroll-reveal wrapper ──────────────────────────────────────────────────── */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      {children}
    </div>
  );
}

/* ── Main page ──────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#080614] font-sans overflow-x-hidden">

      {/* ════ HERO with particle BFX ════ */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <ParticleBG />
        {/* grid overlay */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "50px 50px" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[11px] font-black uppercase tracking-widest px-5 py-2 rounded-full mb-8">
              🇮🇳 Made in India
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-6xl md:text-7xl font-black leading-none mb-6">
              <span className="text-white">We're </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-400 to-indigo-400 drop-shadow-[0_0_40px_rgba(139,92,246,0.6)]">
                ShopXX
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-indigo-200/80 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              India's fastest-growing e-commerce platform — designed, built & shipped solo by one passionate developer.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-600 text-white font-black text-sm rounded-2xl hover:from-indigo-500 hover:to-indigo-500 transition-all shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] hover:-translate-y-0.5">
                Start Shopping →
              </Link>
              <Link to="/deals"
                className="px-8 py-4 bg-white/5 border border-white/20 text-white font-black text-sm rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm">
                ⚡ View Deals
              </Link>
            </div>
          </Reveal>
          {/* scroll hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-indigo-400/50 text-xs">scroll</span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-400/50 to-transparent" />
          </div>
        </div>
      </section>

      {/* ════ STATS ════ */}
      <section className="relative bg-[#0d0a1e] py-20 px-4 border-y border-indigo-900/40">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ end, suffix, label, icon, decimal }, i) => (
            <Reveal key={label} delay={i * 80}>
              <div className="group relative bg-white/[.04] border border-white/[.08] rounded-2xl p-6 text-center overflow-hidden hover:border-indigo-500/50 transition-all hover:-translate-y-1">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(139,92,246,.12), transparent 70%)" }} />
                <span className="text-3xl block mb-2">{icon}</span>
                <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-300 tabular-nums">
                  <Counter end={end} suffix={suffix} decimal={decimal} />
                </p>
                <p className="text-xs text-indigo-300/60 mt-1 font-semibold">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════ STORY ════ */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
          <Reveal>
            <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Our Story</span>
            <h2 className="text-4xl font-black text-white mt-2 mb-6 leading-tight">
              One developer.<br />One big dream.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-400">Built for India.</span>
            </h2>
            <div className="space-y-4 text-indigo-200/70 text-sm leading-relaxed">
              <p>ShopXX was born from a simple frustration — quality products were expensive and hard to find. Paras Mandal decided to build the solution himself.</p>
              <p>Starting with just a laptop and chai, the entire platform — backend API to every pixel of the UI — was designed and built by one person.</p>
              <p>Today ShopXX serves customers across 50+ Indian cities. Great products, honest prices, delivered fast — for everyone, everywhere.</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {[["☕","Built with chai & passion"],["🏗️","Full-stack from scratch"],["📱","Mobile-first design"],["🇮🇳","Proudly made in India"]].map(([emoji, text]) => (
                <div key={text}
                  className="group bg-white/[.04] border border-white/[.08] rounded-2xl p-5 flex flex-col items-center text-center gap-3 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all cursor-default">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{emoji}</span>
                  <p className="text-xs font-bold text-indigo-200/80 leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════ TIMELINE ════ */}
      <section className="relative bg-[#0d0a1e] py-24 px-4 border-y border-indigo-900/40 overflow-hidden">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-indigo-500/40 to-transparent" />
        <div className="max-w-3xl mx-auto relative z-10">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Journey</span>
              <h2 className="text-3xl font-black text-white mt-2">From Idea to Impact</h2>
            </div>
          </Reveal>
          <div className="flex flex-col gap-10">
            {TIMELINE.map(({ year, title, desc, icon }, i) => (
              <Reveal key={year} delay={i * 100}>
                <div className={`flex items-start gap-6 ${i % 2 === 1 ? "flex-row-reverse" : ""}`}>
                  {/* year badge */}
                  <div className="flex flex-col items-center gap-2 flex-shrink-0 w-20">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-600 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                      {icon}
                    </div>
                    <span className="text-[11px] font-black text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">{year}</span>
                  </div>
                  {/* card */}
                  <div className="flex-1 bg-white/[.04] border border-white/[.08] rounded-2xl p-5 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all">
                    <h3 className="font-black text-white text-base mb-1">{title}</h3>
                    <p className="text-xs text-indigo-200/60 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════ VALUES — fully detailed cards ════ */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-400">What We Stand For</span>
              <h2 className="text-3xl font-black text-white mt-2">Why Choose ShopXX?</h2>
              <p className="text-indigo-300/50 text-sm mt-2 max-w-xl mx-auto">Six pillars that define every decision we make — from the products we list to the way we treat every customer.</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {VALUES.map(({ icon, title, desc, color }, i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="group relative bg-white/[.04] border border-white/[.07] rounded-2xl p-6 hover:border-indigo-500/50 hover:-translate-y-1 transition-all overflow-hidden h-full">
                  {/* gradient glow on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${color} opacity-0 group-hover:opacity-[.07] rounded-2xl`} />
                  {/* icon badge */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                    {icon}
                  </div>
                  <h3 className="font-black text-white text-base mb-2 group-hover:text-indigo-300 transition-colors">{title}</h3>
                  <p className="text-xs text-indigo-200/50 leading-relaxed">{desc}</p>
                  {/* bottom accent line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-60 transition-opacity`} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════ TEAM — CEO gets real photo ════ */}
      <section className="relative bg-[#0d0a1e] py-24 px-4 border-y border-indigo-900/40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-400">The Team</span>
              <h2 className="text-3xl font-black text-white mt-2">Behind the Scenes</h2>
              <p className="text-indigo-300/50 text-sm mt-2">Every role. One person. Infinite passion.</p>
            </div>
          </Reveal>

          {/* CEO spotlight card — full width hero card */}
          <Reveal delay={80}>
            <div className="relative mb-8 rounded-3xl overflow-hidden border border-indigo-500/25 bg-gradient-to-br from-indigo-900/60 to-indigo-900/60 backdrop-blur-sm">
              <div className="absolute inset-0 opacity-30"
                style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(139,92,246,.4), transparent 60%)" }} />
              {/* circuit grid */}
              <div className="absolute inset-0 opacity-[.04]"
                style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)", backgroundSize: "30px 30px" }} />

              <div className="relative z-10 flex flex-col lg:flex-row gap-8 p-8 md:p-10">

                {/* ── LEFT: Photo + name ── */}
                <div className="flex flex-col items-center gap-4 flex-shrink-0">
                  <div className="relative">
                    {/* glow ring */}
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-500 opacity-60 blur-md" />
                    <div className="relative w-44 h-52 md:w-52 md:h-64 rounded-3xl overflow-hidden ring-2 ring-indigo-400/60 shadow-2xl">
                      <img
                        src="/paras.jpg"
                        alt="Paras Mandal — Founder & CEO"
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentNode.innerHTML = '<div style="width:100%;height:100%;background:linear-gradient(135deg,#7c3aed,#4f46e5);display:flex;align-items:center;justify-content:center;font-size:4rem;">👑</div>';
                        }}
                      />
                    </div>
                    {/* CEO badge */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-indigo-400 text-gray-900 text-xs font-black px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      👑 Founder & CEO
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <h3 className="text-2xl font-black text-white">Paras Mandal</h3>
                    <p className="text-indigo-300/70 text-xs mt-1">Full Stack · Design · Strategy</p>
                  </div>
                  {/* social/skills pills */}
                  <div className="flex flex-wrap gap-2 justify-center max-w-[200px]">
                    {["React","Node.js","MongoDB","UI/UX","Razorpay"].map((s) => (
                      <span key={s} className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-[10px] font-bold px-2.5 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>

                {/* ── RIGHT: Bio + value badges ── */}
                <div className="flex-1 flex flex-col gap-5">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">About the Founder</span>
                    <p className="text-indigo-100/80 text-sm leading-relaxed mt-2">
                      Paras Mandal is a self-taught full stack developer who built ShopXX entirely from scratch — every route, every component, every pixel. Starting from a college notebook sketch, he turned an idea into a platform serving customers across 50+ Indian cities.
                    </p>
                    <p className="text-indigo-200/60 text-sm leading-relaxed mt-3">
                      He believes technology should be beautiful, fast, and accessible to everyone. With ShopXX, he's proving that one determined developer can build something that competes with the best.
                    </p>
                  </div>

                  {/* Value pillars on CEO card */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-3">Built on these principles</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {VALUES.map(({ icon, title, color }) => (
                        <div key={title} className={`flex items-center gap-2 bg-white/[.05] border border-white/[.08] rounded-xl px-3 py-2 hover:border-indigo-400/40 transition-all group`}>
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-sm flex-shrink-0`}>{icon}</div>
                          <span className="text-[10px] font-bold text-indigo-200/70 group-hover:text-indigo-200 transition-colors leading-tight">{title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inspirational quote */}
                  <blockquote className="bg-white/[.04] border-l-4 border-indigo-500 rounded-r-2xl px-4 py-3">
                    <p className="text-indigo-200/80 text-sm italic leading-relaxed">
                      "Build things that matter. Code with purpose. Ship with pride. The best product is the one your users can't imagine living without."
                    </p>
                    <footer className="text-indigo-400/60 text-[10px] font-bold mt-1.5">— Paras Mandal, Founder ShopXX</footer>
                  </blockquote>
                </div>
              </div>
            </div>
          </Reveal>

          {/* other 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TEAM.slice(1).map(({ role, emoji, name, color }, i) => (
              <Reveal key={role} delay={i * 80 + 160}>
                <div className={`group relative bg-white/[.04] border border-white/[.08] rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:border-indigo-500/50 hover:-translate-y-1 transition-all overflow-hidden`}>
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br ${color} transition-opacity`} />
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl shadow-lg`}>{emoji}</div>
                  <div className="relative z-10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">{role}</p>
                    <p className="font-black text-white">{name}</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Reveal>
            ))}
          </div>

          {/* solo badge */}
          <Reveal delay={400}>
            <div className="mt-10 flex justify-center">
              <div className="inline-flex items-center gap-4 bg-white/[.04] border border-white/[.1] rounded-2xl px-8 py-5">
                <span className="text-3xl">⚡</span>
                <div>
                  <p className="text-white font-black text-sm">Solo Built & Shipped</p>
                  <p className="text-indigo-400/70 text-xs mt-0.5">Design · Development · Strategy · Operations — all by Paras Mandal</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════ DEVELOPER QUOTES ════ */}
      <section className="py-20 px-4 bg-[#0d0a1e] border-y border-indigo-900/40">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-400">For Every Developer</span>
              <h2 className="text-3xl font-black text-white mt-2">Thoughts That Keep You Going</h2>
              <p className="text-indigo-300/40 text-sm mt-2">From one builder to another 🧡</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {DEV_QUOTES.map(({ quote, author }, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="group relative bg-white/[.03] border border-white/[.07] rounded-2xl p-5 hover:border-indigo-500/40 hover:-translate-y-1 transition-all overflow-hidden h-full flex flex-col">
                  {/* quote mark */}
                  <span className="text-6xl font-black text-indigo-500/20 leading-none mb-2 select-none">"</span>
                  <p className="text-indigo-100/80 text-sm leading-relaxed flex-1 italic">{quote}</p>
                  <p className="text-indigo-400/50 text-[10px] font-bold mt-3 not-italic">{author}</p>
                  {/* glow on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
                    style={{ background: "radial-gradient(circle at 50% 100%, rgba(139,92,246,.08), transparent 70%)" }} />
                </div>
              </Reveal>
            ))}
          </div>
          {/* personal note */}
          <Reveal delay={400}>
            <div className="mt-10 text-center">
              <div className="inline-block bg-gradient-to-r from-indigo-500/10 to-indigo-500/10 border border-indigo-500/20 rounded-2xl px-8 py-5 max-w-2xl">
                <p className="text-indigo-200/80 text-sm leading-relaxed">
                  To every developer who's ever stayed up late debugging, who pushed through self-doubt to ship something real — <span className="text-indigo-300 font-bold">you're not alone, and what you're building matters.</span> Keep going. 💜
                </p>
                <p className="text-indigo-400/60 text-xs font-bold mt-2">— Paras Mandal, ShopXX</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ════ TECH STACK ════ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Tech Stack</span>
            <h2 className="text-2xl font-black text-white mt-2 mb-10">Built With</h2>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {STACK.map((tech, i) => (
              <Reveal key={tech} delay={i * 30}>
                <span className="bg-white/[.05] border border-white/[.1] text-indigo-200/80 text-xs font-bold px-4 py-2.5 rounded-xl hover:border-indigo-400/50 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all cursor-default">
                  {tech}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════ CTA ════ */}
      <section className="relative bg-[#0d0a1e] py-24 px-4 border-t border-indigo-900/40 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl" />
        </div>
        <div className="absolute inset-0 opacity-[.04]"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        <Reveal>
          <div className="max-w-xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-400">shop?</span>
            </h2>
            <p className="text-indigo-200/60 text-sm mb-10 leading-relaxed">
              Join over 1 lakh happy customers. New deals added every single day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop"
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-600 text-white font-black text-sm rounded-2xl hover:from-indigo-500 hover:to-indigo-500 transition-all shadow-[0_0_30px_rgba(139,92,246,.4)] hover:shadow-[0_0_50px_rgba(139,92,246,.6)] hover:-translate-y-0.5">
                Browse All Products
              </Link>
              <Link to="/deals"
                className="px-8 py-4 bg-white/[.06] border border-white/[.15] text-white font-black text-sm rounded-2xl hover:bg-white/[.12] transition-all">
                Today's Deals ⚡
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ════ FOOTER ════ */}
      <div className="py-8 text-center border-t border-indigo-900/30">
        <p className="text-xs text-indigo-400/50">
          © {new Date().getFullYear()} ShopXX · Designed & Developed with ❤️ by{" "}
          <span className="font-bold text-indigo-400">Paras Mandal</span>
        </p>
      </div>

    </div>
  );
}
