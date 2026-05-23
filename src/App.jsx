import { useState, useEffect, useRef } from "react";

// ─── Team data (corrected roles from PDF) ───────────────────────────────────
const team = [
  {
    name: "Bachouche Rymene",
    group: "A1",
    icon: "🖥️",
    role: "Front-End Developer",
    tags: ["React", "UI/UX"],
    glow: "#A78BFA",
    desc: "Designs and builds the user experience of Pathway. Creates responsive interfaces, animations, and polished interactions that make the platform intuitive and modern.",
  },
  {
    name: "Souibes Sofia Malika",
    group: "B2",
    icon: "🌐",
    role: "Head of External Relations",
    tags: ["Networking", "Branding"],
    glow: "#7EB8F7",
    desc: "Builds partnerships, manages communication strategy, develops the brand identity, and strengthens relationships with sponsors and collaborators.",
  },
  {
    name: "Messaoudi Thanina Ferroudja",
    group: "B4",
    icon: "👑",
    role: "CEO",
    tags: ["Leadership", "Strategy"],
    glow: "#FACC15",
    desc: "Leads the overall vision of Pathway, coordinates the team, manages long-term strategy, and ensures the platform evolves toward meaningful impact.",
  },
  {
    name: "Douaa Oukhlif",
    group: "B1",
    icon: "💳",
    role: "Head of Finance",
    tags: ["Budgeting", "Funding"],
    glow: "#34D399",
    desc: "Handles budgeting, financial planning, investment projections, and revenue strategy to ensure the sustainability and growth of Pathway.",
  },
  {
    name: "Yacine Bergheul",
    group: "B3",
    icon: "📊",
    role: "Data Scientist",
    tags: ["Analytics", "Matching AI"],
    glow: "#60A5FA",
    desc: "Develops the intelligent matching logic behind Pathway by analyzing user behavior, opportunities, and recommendation systems.",
  },
  {
    name: "Khaled Belabbas",
    group: "A4",
    icon: "🗄️",
    role: "Back-End Developer",
    tags: ["APIs", "Databases"],
    glow: "#818CF8",
    desc: "Builds the server-side infrastructure powering Pathway, including APIs, authentication, databases, and scalable backend systems.",
    note: "& his kitten Ghost 🐱",
  },
];

const features = [
  { icon: "💼", name: "Part-Time Jobs", desc: "Flexible roles designed to fit around your lecture schedule and exam periods." },
  { icon: "⚡", name: "Quick Tasks", desc: "Events, deliveries, admin help — earn in hours, not weeks." },
  { icon: "📚", name: "Academic Mentoring", desc: "Connect with mentors in your exact field for guidance on studies and career." },
  { icon: "🌐", name: "Remote First", desc: "Work from your dorm, library, or a café — no commute required." },
  { icon: "💰", name: "Fair & Safe Pay", desc: "Transparent El Dahabia payments. Pay before service, no surprises." },
  { icon: "✅", name: "Verified Employers", desc: "Every employer and mentor is verified. Every student stays safe." },
];

const pitfalls = [
  { icon: "🔐", name: "Data Security", desc: "BCDR-compliant, DRaaS-protected. Your personal data stays yours — never sold." },
  { icon: "💳", name: "Safe Payments", desc: "El Dahabia (Algeria Post) integration. Users pay before receiving services." },
  { icon: "🤖", name: "No Bots or Scams", desc: "National ID required on signup. Every account is a real, accountable person." },
  { icon: "🛡️", name: "Women Safe Spaces", desc: "Female-only hire/mentor filter plus an emergency hotline always available." },
];

const steps = [
  { num: "01", icon: "👤", title: "Create Your Profile", desc: "Enter your major, year, skills, and goals. Your profile is your passport." },
  { num: "02", icon: "🔍", title: "Browse Matches", desc: "Our algorithm surfaces jobs and mentors aligned to your actual field." },
  { num: "03", icon: "🤝", title: "Connect & Apply", desc: "Apply to roles or request mentoring in one tap. No long forms." },
  { num: "04", icon: "🚀", title: "Grow & Earn", desc: "Build real experience, gain financial independence, launch your career." },
];

const categories = [
  { icon: "💻", name: "Tech & Dev", count: "120+ jobs" },
  { icon: "📣", name: "Marketing", count: "85+ jobs" },
  { icon: "🎓", name: "Tutoring", count: "200+ jobs" },
  { icon: "📦", name: "Delivery", count: "60+ jobs" },
  { icon: "🎉", name: "Events", count: "95+ jobs" },
  { icon: "✍️", name: "Admin & Office", count: "45+ jobs" },
];

const testimonials = [
  { name: "Amira K.", major: "Computer Science, USTHB", text: "I found a part-time dev internship in one week. Before Pathway I spent months sending emails into the void." },
  { name: "Youssef M.", major: "Marketing, Université d'Alger", text: "The mentor I found through Pathway helped me land my first real marketing gig. Game changer." },
  { name: "Lina B.", major: "Civil Engineering, ENP", text: "As a female student I always felt unsafe on random job platforms. Pathway's women-only filter changed everything." },
];

// ─── Starfield component ─────────────────────────────────────────────────────
function Stars({ count = 80 }) {
  const stars = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      dur: Math.random() * 3 + 2,
      delay: Math.random() * 4,
    }))
  ).current;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {stars.map(s => (
        <div key={s.id} style={{
          position: "absolute",
          top: `${s.top}%`, left: `${s.left}%`,
          width: s.size, height: s.size,
          borderRadius: "50%",
          background: "#fff",
          opacity: s.opacity,
          animation: `twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
        }} />
      ))}
    </div>
  );
}

// ─── Sparkle decoration ──────────────────────────────────────────────────────
const Sparkle = ({ style = {} }) => (
  <span style={{ color: "#C4B5FD", opacity: 0.7, fontSize: 18, ...style }}>✦</span>
);

// ─── Section badge ───────────────────────────────────────────────────────────
const Badge = ({ children, color = "#A78BFA" }) => (
  <div style={{
    display: "inline-flex", alignItems: "center", gap: 8,
    background: `${color}15`, border: `1px solid ${color}40`,
    borderRadius: 100, padding: "6px 18px", marginBottom: 16,
  }}>
    <span style={{ color, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em" }}>{children}</span>
  </div>
);

// ─── Glow orb ────────────────────────────────────────────────────────────────
const Orb = ({ color, size, top, left, right, bottom, opacity = 0.18 }) => (
  <div style={{
    position: "absolute", width: size, height: size, borderRadius: "50%",
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    top, left, right, bottom,
    opacity, pointerEvents: "none",
  }} />
);

export default function PathwayLanding() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeOnboarding, setActiveOnboarding] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const accentColors = ["#7EB8F7","#A78BFA","#C4B5FD","#93C5FD","#818CF8","#B8A9F8"];

  return (
    <div style={{
      background: "linear-gradient(160deg, #07081A 0%, #0E0B2A 35%, #100D30 60%, #0A0A1E 100%)",
      minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif",
      color: "#E8E8FF",
      overflowX: "hidden",
      position: "relative",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,700&family=Orbitron:wght@700;900&family=Sora:wght@300;400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes twinkle { 0%,100%{opacity:0.2} 50%{opacity:0.9} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes floatDelay { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes pulse-orb { 0%,100%{opacity:0.15} 50%{opacity:0.28} }
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes glow-title { 0%,100%{text-shadow:0 0 30px rgba(167,139,250,0.4),0 0 60px rgba(126,184,247,0.15)} 50%{text-shadow:0 0 50px rgba(167,139,250,0.75),0 0 100px rgba(126,184,247,0.3),0 0 140px rgba(196,181,253,0.15)} }
        @keyframes nebula-pulse { 0%,100%{opacity:0.12} 50%{opacity:0.22} }
        @keyframes slide-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes border-glow { 0%,100%{box-shadow:0 0 0 1px rgba(167,139,250,0.2)} 50%{box-shadow:0 0 0 1px rgba(167,139,250,0.5),0 0 24px rgba(167,139,250,0.12)} }
        .float { animation: float 5s ease-in-out infinite; }
        .float-d { animation: floatDelay 5s ease-in-out 1.5s infinite; }
        .title-glow { animation: glow-title 4s ease-in-out infinite; }
        .card { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: default; }
        .card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow:
            0 20px 80px rgba(126,184,247,0.12),
            0 0 30px rgba(167,139,250,0.08);
        }
        .btn { transition: all 0.22s ease; cursor: pointer; border: none; }
        .btn:hover { transform: scale(1.05); filter: brightness(1.1); }
        .ticker-wrap { overflow: hidden; white-space: nowrap; }
        .ticker { display: inline-flex; animation: ticker 24s linear infinite; }
        .nav-a { color: rgba(200,200,255,0.55); font-size: 14px; text-decoration: none; font-weight: 500; transition: color 0.2s; letter-spacing: 0.02em; }
        .nav-a:hover { color: #C4B5FD; }
        @media(max-width:680px){ .nav-links { display:none !important; } }
        .section-label {
          font-family: 'Sora', sans-serif;
          font-size: 11px; font-weight: 700; letter-spacing: 0.18em;
          text-transform: uppercase; color: rgba(196,181,253,0.6);
          margin-bottom: 12px;
        }
        .cosmic-card {
          background: linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(167,139,250,0.04) 100%);
          border: 1px solid rgba(167,139,250,0.18);
          border-radius: 20px;
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }
        .cosmic-card::before {
          content:''; position:absolute; inset:0; border-radius:inherit;
          background: radial-gradient(ellipse at top left, rgba(167,139,250,0.07) 0%, transparent 60%);
          pointer-events:none;
        }
        .step-connector { width:1.5px; flex-shrink:0; background:linear-gradient(to bottom, rgba(167,139,250,0.5), rgba(126,184,247,0.15)); margin: 4px auto; }
        .accent-dot { width:6px; height:6px; border-radius:50%; background:#A78BFA; display:inline-block; margin-right:8px; box-shadow:0 0 8px #A78BFA; }
        hr.cosmic { border:none; border-top:1px solid rgba(167,139,250,0.12); margin: 0; }
      `}</style>

      {/* ── Global nebula atmosphere ── */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position:"absolute", top:"-10%", left:"-5%", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle, rgba(88,28,220,0.18) 0%, transparent 65%)", animation:"nebula-pulse 8s ease-in-out infinite" }} />
        <div style={{ position:"absolute", top:"30%", right:"-10%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 65%)", animation:"nebula-pulse 10s ease-in-out 2s infinite" }} />
        <div style={{ position:"absolute", bottom:"5%", left:"20%", width:600, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(109,40,217,0.1) 0%, transparent 70%)", animation:"nebula-pulse 7s ease-in-out 4s infinite" }} />
        <Stars count={100} />
      </div>

      {/* ══════════════════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════════════════ */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:200,
        height:60,
        background: scrollY > 50 ? "rgba(7,8,26,0.88)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(167,139,250,0.15)" : "none",
        transition:"all 0.3s",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 36px",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <div style={{
            width:34, height:34, borderRadius:10,
            background:"linear-gradient(135deg, #6D28D9, #3B82F6)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontFamily:"'Orbitron', sans-serif", fontWeight:900, fontSize:15, color:"#fff",
            boxShadow:"0 0 18px rgba(109,40,217,0.5)",
          }}>P</div>
          <span style={{ fontFamily:"'Orbitron', sans-serif", fontWeight:700, fontSize:15, letterSpacing:"0.1em", color:"#E0D9FF" }}>PATHWAY</span>
        </div>
        <div className="nav-links" style={{ display:"flex", gap:32, alignItems:"center" }}>
          {["Features","How It Works","Safety","Team"].map(item => (
            <a key={item} className="nav-a" href={`#${item.toLowerCase().replace(/ /g,"-")}`}>{item}</a>
          ))}
        </div>
        <button className="btn" style={{
          background:"linear-gradient(135deg, #6D28D9, #3B82F6)",
          color:"#fff", borderRadius:100, padding:"9px 22px",
          fontWeight:600, fontSize:13, fontFamily:"'Sora', sans-serif",
          boxShadow:"0 4px 20px rgba(109,40,217,0.4)", flexShrink:0,
        }}>Get Early Access</button>
      </nav>

      {/* ══════════════════════════════════════════════════
          TICKER
      ══════════════════════════════════════════════════ */}
      <div style={{ marginTop:60, background:"linear-gradient(90deg, rgba(109,40,217,0.7), rgba(59,130,246,0.7), rgba(109,40,217,0.7))", borderTop:"1px solid rgba(167,139,250,0.25)", borderBottom:"1px solid rgba(167,139,250,0.25)", padding:"8px 0", position:"relative", zIndex:10 }}>
        <div className="ticker-wrap">
          <div className="ticker">
            {[...Array(2)].map((_,i)=>(
              <span key={i} style={{ display:"inline-flex", gap:48, paddingRight:48 }}>
                {["✦ Built for Algerian Students","💼 Job Opportunities","📚 Academic Mentoring","⚡ Quick Tasks","🛡️ Verified & Secure","💳 El Dahabia Payments","🌟 NHSM 2025/2026","✦ Two Modules, One Platform"].map(t=>(
                  <span key={t} style={{ color:"rgba(255,255,255,0.85)", fontWeight:600, fontSize:12, letterSpacing:"0.06em", fontFamily:"'Sora', sans-serif" }}>{t}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"100px 24px 80px", textAlign:"center", overflow:"hidden" }}>
        <Orb color="rgba(109,40,217,0.7)" size={500} top="-80px" left="5%" />
        <Orb color="rgba(59,130,246,0.5)" size={350} top="60px" right="8%" />
        
        {/* Live badge */}
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(109,40,217,0.2)", border:"1px solid rgba(167,139,250,0.35)", borderRadius:100, padding:"7px 18px", marginBottom:32 }}>
          <span style={{ width:7, height:7, borderRadius:"50%", background:"#A78BFA", display:"inline-block", boxShadow:"0 0 8px #A78BFA", animation:"twinkle 2s ease-in-out infinite" }} />
          <span style={{ color:"#C4B5FD", fontSize:12, fontWeight:600, letterSpacing:"0.1em", fontFamily:"'Sora',sans-serif" }}>NOW LIVE — ALGERIA'S STUDENT PLATFORM</span>
        </div>

        {/* Main title — Orbitron like the poster */}
        <h1 className="title-glow" style={{
          fontFamily:"'Orbitron', sans-serif",
          fontWeight:900,
          fontSize:"clamp(48px, 11vw, 96px)",
          letterSpacing:"0.08em",
          lineHeight:1,
          marginBottom:24,
          background:"linear-gradient(135deg, #E0D9FF 0%, #A78BFA 40%, #7EB8F7 80%, #C4B5FD 100%)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>PATHWAY</h1>

        <p style={{ fontFamily:"'Sora',sans-serif", fontSize:"clamp(16px,3vw,22px)", color:"rgba(220,216,255,0.8)", maxWidth:640, margin:"0 auto 16px", lineHeight:1.65, fontWeight:300 }}>
          A platform that helps Algerian students find <strong style={{color:"#C4B5FD",fontWeight:600}}>jobs and internships</strong>,<br />
          while connecting them with <strong style={{color:"#7EB8F7",fontWeight:600}}>academic mentors</strong>.
        </p>

        <p style={{ color:"rgba(160,155,200,0.6)", fontSize:14, marginBottom:48, fontFamily:"'Sora',sans-serif" }}>
          Two modules · One platform · Zero technical experience required
        </p>

        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:72 }}>
          <button className="btn" style={{
            background:"linear-gradient(135deg, #6D28D9, #3B82F6)",
            color:"#fff", borderRadius:100, padding:"15px 38px",
            fontWeight:700, fontSize:15, fontFamily:"'Sora',sans-serif",
            boxShadow:"0 8px 40px rgba(109,40,217,0.45)",
          }}>I'm a Student →</button>
          <button className="btn" style={{
            background:"transparent", color:"#C4B5FD", borderRadius:100,
            padding:"15px 38px", fontWeight:600, fontSize:15,
            border:"1.5px solid rgba(196,181,253,0.3)",
            fontFamily:"'Sora',sans-serif",
          }}>Post a Job / Mentor ◇</button>
        </div>

        {/* Two module pills */}
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          {[
            { icon:"💼", label:"Job Opportunities", sub:"Part-time · Quick tasks · Internships", color:"#7EB8F7" },
            { icon:"📚", label:"Academic Mentoring", sub:"Mentors · Field guidance · Career support", color:"#A78BFA" },
          ].map((m,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:"20px 28px", display:"flex", alignItems:"center", gap:16, maxWidth:280 }}>
              <div style={{ fontSize:28, filter:`drop-shadow(0 0 12px ${m.color})` }}>{m.icon}</div>
              <div style={{ textAlign:"left" }}>
                <p style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:m.color, marginBottom:4 }}>{m.label}</p>
                <p style={{ color:"rgba(160,155,200,0.7)", fontSize:12, lineHeight:1.5 }}>{m.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating stat badges */}
        <div className="float-d" style={{ position:"absolute", top:120, right:"6%", display:"none" }}>
          <div className="cosmic-card" style={{ padding:"14px 18px", whiteSpace:"nowrap" }}>
            <p style={{ color:"#7EB8F7", fontSize:15, fontWeight:800 }}>+2,400</p>
            <p style={{ color:"rgba(160,155,200,0.7)", fontSize:11 }}>Students matched</p>
          </div>
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          WHY PATHWAY
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:900, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Sparkle /> <span style={{ margin:"0 12px" }}><Badge>✦ WHY PATHWAY?</Badge></span> <Sparkle />
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>
            Born from a shared frustration
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:24 }}>
          {[
            { icon:"🎓", title:"Students Want to Work", body:"A generation of capable students eager to contribute — held back by traditional employment barriers and lack of flexible opportunities." },
            { icon:"🏢", title:"Employers Need Flexible Talent", body:"Small businesses, event organizers, and companies constantly need short-task workers — but have no easy way to find motivated students." },
            { icon:"🌉", title:"Pathway Bridges the Gap", body:"We built the infrastructure that was missing: a reliable, safe, and smart platform that matches student schedules with real opportunities." },
          ].map((c,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:28 }}>
              <div style={{ fontSize:32, marginBottom:14, filter:`drop-shadow(0 0 10px rgba(167,139,250,0.5))` }}>{c.icon}</div>
              <h3 style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:17, color:"#C4B5FD", marginBottom:10 }}>{c.title}</h3>
              <p style={{ color:"rgba(160,155,200,0.8)", fontSize:14, lineHeight:1.75 }}>{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════════════ */}
      <section id="features" style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Badge color="#7EB8F7">✦ THE FULL TOOLKIT</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,46px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>
            Everything You Need
          </h2>
          <p style={{ color:"rgba(160,155,200,0.6)", fontSize:15, marginTop:8, fontFamily:"'Sora',sans-serif" }}>to thrive in Algeria's economy</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))", gap:18 }}>
          {features.map((f,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:26 }}>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:12 }}>
                <div style={{ width:44, height:44, borderRadius:14, background:"rgba(167,139,250,0.12)", border:"1px solid rgba(167,139,250,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{f.icon}</div>
                <h3 style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:accentColors[i] }}>{f.name}</h3>
              </div>
              <p style={{ color:"rgba(160,155,200,0.75)", fontSize:13.5, lineHeight:1.75, paddingLeft:58 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════ */}
      <section id="how-it-works" style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:680, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Badge color="#C4B5FD">✦ STEP BY STEP</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>How It Works</h2>
        </div>
        {steps.map((s,i)=>(
          <div key={i} style={{ display:"flex", gap:0 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", width:64, flexShrink:0 }}>
              <div style={{
                width:56, height:56, borderRadius:"50%",
                background:"linear-gradient(135deg, rgba(109,40,217,0.3), rgba(59,130,246,0.2))",
                border:"1.5px solid rgba(167,139,250,0.4)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:22, flexShrink:0,
                boxShadow:"0 0 20px rgba(109,40,217,0.2)",
              }}>{s.icon}</div>
              {i < steps.length-1 && <div className="step-connector" style={{ height:56 }} />}
            </div>
            <div style={{ paddingLeft:20, paddingBottom:36, paddingTop:6 }}>
              <span style={{ color:"rgba(167,139,250,0.6)", fontSize:11, fontWeight:800, letterSpacing:"0.12em", fontFamily:"'Sora',sans-serif" }}>{s.num}</span>
              <h3 style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:18, color:"#E0D9FF", marginBottom:8, marginTop:4 }}>{s.title}</h3>
              <p style={{ color:"rgba(160,155,200,0.75)", fontSize:14, lineHeight:1.75 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          CATEGORIES
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Badge color="#93C5FD">✦ EXPLORE</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>Browse by Category</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:14 }}>
          {categories.map((c,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:"20px 22px", display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ width:46, height:46, borderRadius:14, background:"rgba(167,139,250,0.1)", border:"1px solid rgba(167,139,250,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{c.icon}</div>
              <div style={{ flex:1 }}>
                <p style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#E0D9FF", marginBottom:2 }}>{c.name}</p>
                <p style={{ color:accentColors[i], fontSize:13, fontWeight:700 }}>{c.count}</p>
              </div>
              <span style={{ color:"rgba(167,139,250,0.4)", fontSize:18 }}>→</span>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          SAFETY
      ══════════════════════════════════════════════════ */}
      <section id="safety" style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Badge color="#818CF8">✦ COMMON PITFALLS WE AVOIDED</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>Built to Keep You Safe</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:18 }}>
          {pitfalls.map((f,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:28, textAlign:"center" }}>
              <div style={{ fontSize:36, marginBottom:16, filter:"drop-shadow(0 0 12px rgba(167,139,250,0.4))" }}>{f.icon}</div>
              <h3 style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:accentColors[i], marginBottom:10 }}>{f.name}</h3>
              <p style={{ color:"rgba(160,155,200,0.75)", fontSize:13, lineHeight:1.75 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          WHO ARE YOU
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:700, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <Badge color="#A78BFA">✦ YOUR ROLE</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>Who Are You?</h2>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {[
            { icon:"🎓", title:"I'm a Student", sub:"Find flexible jobs, quick tasks & academic mentoring", color:"#C4B5FD" },
            { icon:"🏢", title:"I'm an Employer", sub:"Post listings and find motivated, available students", color:"#7EB8F7" },
            { icon:"🌟", title:"I'm a Mentor", sub:"Guide students in your academic or professional field", color:"#A78BFA" },
          ].map((b,i)=>(
            <div key={i} className="cosmic-card card" style={{ padding:"20px 24px", display:"flex", alignItems:"center", gap:18, cursor:"pointer" }}>
              <div style={{ width:50, height:50, borderRadius:16, background:`${b.color}15`, border:`1px solid ${b.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{b.icon}</div>
              <div style={{ flex:1 }}>
                <p style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:16, color:b.color, marginBottom:3 }}>{b.title}</p>
                <p style={{ color:"rgba(160,155,200,0.7)", fontSize:13 }}>{b.sub}</p>
              </div>
              <span style={{ color:b.color, fontSize:20 }}>→</span>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          ONBOARDING
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:680, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <Badge color="#7EB8F7">✦ GET STARTED</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>Getting On Board</h2>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[
            { title:"Download & Sign Up", desc:"Create your account with your National ID for full security and accountability.", icon:"📱" },
            { title:"Choose Your Role", desc:"Student, Employer, or Mentor — each gets a tailored, dedicated experience.", icon:"🎭" },
            { title:"Set Your Preferences", desc:"Tell us your field, availability, skills, and goals. More detail = better matches.", icon:"⚙️" },
            { title:"Get Matched", desc:"Our algorithm instantly surfaces relevant jobs and mentors based on your profile.", icon:"✨" },
            { title:"Start Earning", desc:"Apply, connect, and get paid via El Dahabia — safely and transparently.", icon:"💸" },
          ].map((s,i)=>{
            const active = i === activeOnboarding;
            return (
              <div key={i} onClick={()=>setActiveOnboarding(i)} style={{
                background: active ? "linear-gradient(145deg, rgba(109,40,217,0.15), rgba(59,130,246,0.08))" : "rgba(255,255,255,0.02)",
                border: active ? "1.5px solid rgba(167,139,250,0.4)" : "1px solid rgba(167,139,250,0.1)",
                borderRadius:16, padding: active ? 22 : 16,
                cursor:"pointer", transition:"all 0.3s ease",
                boxShadow: active ? "0 0 30px rgba(109,40,217,0.12)" : "none",
              }}>
                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:40, height:40, borderRadius:12, background: active ? "rgba(167,139,250,0.2)" : "rgba(255,255,255,0.04)", border: active ? "1px solid rgba(167,139,250,0.4)" : "1px solid rgba(167,139,250,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{s.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <span style={{ color: active ? "#A78BFA" : "rgba(167,139,250,0.35)", fontSize:10, fontWeight:800, fontFamily:"'Sora',sans-serif" }}>0{i+1}</span>
                      <h3 style={{ fontWeight:700, fontSize:14, color: active ? "#E0D9FF" : "rgba(160,155,200,0.55)" }}>{s.title}</h3>
                    </div>
                    {active && <p style={{ color:"rgba(160,155,200,0.75)", fontSize:13, lineHeight:1.7, marginTop:8 }}>{s.desc}</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:20 }}>
          {[0,1,2,3,4].map(i=>(
            <div key={i} onClick={()=>setActiveOnboarding(i)} style={{ width: i===activeOnboarding ? 22:7, height:7, borderRadius:4, background: i===activeOnboarding ? "#A78BFA" : "rgba(167,139,250,0.2)", cursor:"pointer", transition:"all 0.3s" }} />
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:680, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <Badge color="#93C5FD">✦ REAL STUDENTS</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,44px)", letterSpacing:"-0.8px", color:"#E0D9FF" }}>What Students Say</h2>
        </div>
        <div className="cosmic-card" style={{ padding:40, textAlign:"center", minHeight:200, display:"flex", flexDirection:"column", justifyContent:"center" }}>
          <div style={{ display:"flex", justifyContent:"center", gap:3, marginBottom:20 }}>
            {[...Array(5)].map((_,i)=><span key={i} style={{ color:"#818CF8", fontSize:18 }}>★</span>)}
          </div>
          <p style={{ color:"rgba(220,216,255,0.9)", fontSize:17, lineHeight:1.85, fontStyle:"italic", marginBottom:24 }}>
            "{testimonials[activeTestimonial].text}"
          </p>
          <p style={{ color:"#C4B5FD", fontWeight:700, fontSize:14 }}>{testimonials[activeTestimonial].name}</p>
          <p style={{ color:"rgba(160,155,200,0.6)", fontSize:13 }}>{testimonials[activeTestimonial].major}</p>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:20 }}>
          {testimonials.map((_,i)=>(
            <div key={i} onClick={()=>setActiveTestimonial(i)} style={{ width: i===activeTestimonial?22:7, height:7, borderRadius:4, background: i===activeTestimonial?"#C4B5FD":"rgba(167,139,250,0.2)", cursor:"pointer", transition:"all 0.3s" }} />
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          TEAM
      ══════════════════════════════════════════════════ */}
      <section id="team" style={{ position:"relative", zIndex:10, padding:"80px 24px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(109,40,217,0.15)", border:"1px solid rgba(167,139,250,0.3)", borderRadius:100, padding:"7px 18px", marginBottom:16 }}>
            <span style={{ color:"#C4B5FD", fontSize:12, fontWeight:700, letterSpacing:"0.12em", fontFamily:"'Sora',sans-serif" }}>🏫 NHSM 2025/2026</span>
          </div>
          <Badge>✦ MEET THE TEAM</Badge>
          <h2 style={{ fontFamily:"'Sora',sans-serif", fontWeight:800, fontSize:"clamp(28px,5vw,46px)", letterSpacing:"-0.8px", color:"#E0D9FF", marginBottom:12 }}>The Builders</h2>
          <p style={{ color:"rgba(160,155,200,0.65)", fontSize:15, maxWidth:500, margin:"0 auto", lineHeight:1.7, fontFamily:"'Sora',sans-serif" }}>
            Six students from NHSM turning a shared frustration into Algeria's most needed student platform.
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(310px, 1fr))", gap:20 }}>
          {team.map((m,i)=>{
            const accent = accentColors[i];
            return (
              <div key={i} className="cosmic-card card" style={{
                padding: 28,
                position: "relative",
                backdropFilter: "blur(18px)",
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.05), rgba(167,139,250,0.03))",
                boxShadow: `0 0 40px ${m.glow}15`,
                transition: "all 0.35s ease",
                overflow: "hidden",
              }}>
                <div
                  style={{
                    position: "absolute",
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${m.glow}25 0%, transparent 70%)`,
                    top: -60,
                    right: -60,
                    pointerEvents: "none",
                  }}
                />
                {/* Top accent line */}
                <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(to right, ${accent}, transparent)`, borderRadius:"20px 20px 0 0" }} />
                <div style={{ display:"flex", alignItems:"flex-start", gap:14, marginBottom:14 }}>
                  <div style={{ width:48, height:48, borderRadius:15, background:`${accent}18`, border:`1px solid ${accent}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                    <div style={{
                      fontSize: 24,
                      filter: `drop-shadow(0 0 12px ${m.glow})`,
                    }}>
                      {m.icon}
                    </div>
                  </div>
                  <div>
                    <h3 style={{ fontFamily:"'Sora',sans-serif", fontWeight:700, fontSize:15, color:"#E0D9FF", marginBottom:3 }}>{m.name}</h3>
                    <span style={{ color:accent, fontSize:12, fontWeight:700 }}>{m.role}</span>
                    <div style={{
                      display: "flex",
                      gap: 6,
                      flexWrap: "wrap",
                      marginTop: 10,
                    }}>
                      {m.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          style={{
                            background: `${m.glow}18`,
                            border: `1px solid ${m.glow}35`,
                            color: m.glow,
                            padding: "4px 10px",
                            borderRadius: 999,
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: "0.04em",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span style={{ color:"rgba(160,155,200,0.4)", fontSize:11, marginLeft:8 }}>· {m.group}</span>
                  </div>
                </div>
                <p style={{ color:"rgba(160,155,200,0.72)", fontSize:13, lineHeight:1.75 }}>{m.desc}</p>
                {m.note && <p style={{ color:"#C4B5FD", fontSize:12, marginTop:10, opacity:0.8 }}>{m.note}</p>}
              </div>
            );
          })}
        </div>
        {/* Stats */}
        <div style={{
          marginTop:40,
          background:"linear-gradient(145deg, rgba(109,40,217,0.1), rgba(59,130,246,0.06))",
          border:"1px solid rgba(167,139,250,0.2)", borderRadius:24, padding:"36px 32px",
          display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(150px,1fr))", gap:28, textAlign:"center"
        }}>
          {[
            { val:"2", label:"Platform Modules", color:"#7EB8F7" },
            { val:"6", label:"Core Team Members", color:"#A78BFA" },
            { val:"3", label:"Telecom Partners", color:"#C4B5FD" },
            { val:"∞", label:"Student Potential", color:"#93C5FD" },
          ].map((s,i)=>(
            <div key={i}>
              <p style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:44, color:s.color, lineHeight:1, marginBottom:8, textShadow:`0 0 20px ${s.color}60` }}>{s.val}</p>
              <p style={{ color:"rgba(160,155,200,0.65)", fontSize:13, fontFamily:"'Sora',sans-serif" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          PARTNERS
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"60px 24px", maxWidth:900, margin:"0 auto", textAlign:"center" }}>
        <p className="section-label">TRUSTED PARTNERS & COLLABORATORS</p>
        <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:14, flexWrap:"wrap", marginTop:24 }}>
          {[
            "🏛️ Algeria Post",
            "📱 Mobilis",
            "📡 Djezzy",
            "🛰️ Ooredoo",
            "🎓 NHSM"
          ].map(p=>(
            <div key={p} className="cosmic-card" style={{ padding:"11px 20px", color:"rgba(160,155,200,0.7)", fontSize:13, fontWeight:600, fontFamily:"'Sora',sans-serif" }}>{p}</div>
          ))}
        </div>
      </section>

      <hr className="cosmic" style={{ position:"relative", zIndex:10 }} />

      {/* ══════════════════════════════════════════════════
          CTA
      ══════════════════════════════════════════════════ */}
      <section style={{ position:"relative", zIndex:10, padding:"90px 24px", textAlign:"center" }}>
        <Orb color="rgba(109,40,217,0.5)" size={500} top="50%" left="50%" opacity={0.12}
          style={{ transform:"translate(-50%,-50%)" }}
        />
        <p className="section-label" style={{ marginBottom:16 }}>YOUR FUTURE STARTS TODAY</p>
        <h2 style={{
          fontFamily:"'Orbitron',sans-serif", fontWeight:900,
          fontSize:"clamp(32px,7vw,68px)", letterSpacing:"0.04em", lineHeight:1.1,
          marginBottom:24, maxWidth:700, margin:"0 auto 24px",
          background:"linear-gradient(135deg, #E0D9FF 0%, #A78BFA 50%, #7EB8F7 100%)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>
          Build Your Future.<br />One Opportunity at a Time.
        </h2>
        <p style={{ color:"rgba(160,155,200,0.7)", fontSize:16, maxWidth:460, margin:"0 auto 48px", lineHeight:1.75, fontFamily:"'Sora',sans-serif" }}>
          Join thousands of Algerian students already building their financial independence through Pathway.
        </p>
        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button className="btn" style={{
            background:"linear-gradient(135deg, #6D28D9, #3B82F6)",
            color:"#fff", borderRadius:100, padding:"17px 46px",
            fontWeight:700, fontSize:16, fontFamily:"'Sora',sans-serif",
            boxShadow:"0 12px 40px rgba(109,40,217,0.4)",
          }}>Download Pathway →</button>
          <button className="btn" style={{
            background:"transparent", color:"rgba(200,200,255,0.8)", borderRadius:100,
            padding:"17px 46px", fontWeight:600, fontSize:16,
            border:"1.5px solid rgba(167,139,250,0.25)", fontFamily:"'Sora',sans-serif",
          }}>Learn More</button>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════ */}
      <footer style={{ position:"relative", zIndex:10, borderTop:"1px solid rgba(167,139,250,0.12)", padding:"36px 24px", textAlign:"center" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:14 }}>
          <div style={{ width:32, height:32, borderRadius:10, background:"linear-gradient(135deg,#6D28D9,#3B82F6)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:13, color:"#fff", boxShadow:"0 0 14px rgba(109,40,217,0.4)" }}>P</div>
          <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:700, fontSize:14, letterSpacing:"0.12em", color:"#C4B5FD" }}>PATHWAY</span>
        </div>
        <p style={{ color:"rgba(160,155,200,0.55)", fontSize:13, marginBottom:8, fontFamily:"'Sora',sans-serif" }}>Connecting Algerian students with opportunities that match their ambitions.</p>
        <p style={{ color:"rgba(160,155,200,0.3)", fontSize:12, fontFamily:"'Sora',sans-serif" }}>© 2026 Pathway · NHSM 2025/2026 · Crafted in Algeria ✦ Built for Students</p>
      </footer>
    </div>
  );
}