import { useState, useEffect, useRef } from "react";

const services = [
  {
    icon: "🛍️",
    title: "Shop Websites",
    desc: "Beautiful online stores for local shops — sell your products 24/7, even while you sleep.",
    price: "Starting ₹4,999",
  },
  {
    icon: "🍽️",
    title: "Restaurant Sites",
    desc: "Menu display, location maps, table booking & food ordering — all in one place.",
    price: "Starting ₹3,999",
  },
  {
    icon: "💼",
    title: "Business Portfolios",
    desc: "Make your business look professional online. Attract more customers every day.",
    price: "Starting ₹2,999",
  },
  {
    icon: "📱",
    title: "Mobile-First Design",
    desc: "Every website I build works perfectly on phones, tablets, and computers.",
    price: "Included Free",
  },
];

const portfolio = [
  { name: "Sharma Sweets", type: "Sweet Shop", color: "#FF6B35", emoji: "🍬" },
  { name: "City Medicals", type: "Medical Store", color: "#2EC4B6", emoji: "💊" },
  { name: "Raj Tailors", type: "Clothing Shop", color: "#8338EC", emoji: "👔" },
  { name: "Fresh Bakes", type: "Bakery", color: "#FB5607", emoji: "🥐" },
  { name: "Tech Repair Hub", type: "Electronics", color: "#3A86FF", emoji: "🔧" },
  { name: "Green Grocers", type: "Grocery Store", color: "#06D6A0", emoji: "🥦" },
];

const testimonials = [
  {
    name: "Ravi Kumar",
    shop: "Kumar Electronics, Panipat",
    text: "My website brought 3x more customers in just 2 months! Best investment for my shop.",
    rating: 5,
  },
  {
    name: "Sunita Devi",
    shop: "Sunita Boutique, Panipat",
    text: "Now my customers can see my collection online. Orders from WhatsApp doubled!",
    rating: 5,
  },
  {
    name: "Manoj Sharma",
    shop: "Sharma Sweets, Panipat",
    text: "Professional website at very affordable price. Highly recommended!",
    rating: 5,
  },
];

const steps = [
  { num: "01", title: "Call / Message Me", desc: "Tell me about your shop and what you need." },
  { num: "02", title: "I Design For You", desc: "I create a beautiful design tailored to your business." },
  { num: "03", title: "You Review & Approve", desc: "See your website, give feedback, we perfect it together." },
  { num: "04", title: "Go Live!", desc: "Your website is live and customers start finding you online." },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [formData, setFormData] = useState({ name: "", shop: "", phone: "", service: "" });
  const [submitted, setSubmitted] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouse = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouse);
    return () => { window.removeEventListener("scroll", handleScroll); window.removeEventListener("mousemove", handleMouse); };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    if (formData.name && formData.phone) setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0a0a0f", color: "#fff", minHeight: "100vh", overflowX: "hidden", cursor: "none" }}>

      {/* Custom Cursor */}
      <div style={{
        position: "fixed", top: cursorPos.y - 10, left: cursorPos.x - 10,
        width: 20, height: 20, borderRadius: "50%", background: "#FF6B35",
        pointerEvents: "none", zIndex: 9999, mixBlendMode: "difference",
        transition: "top 0.05s, left 0.05s",
      }} />

      {/* Animated Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 300 + i * 80,
            height: 300 + i * 80,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${["#FF6B3515", "#8338EC15", "#3A86FF15", "#FF6B3510", "#06D6A010", "#2EC4B610"][i]} 0%, transparent 70%)`,
            top: `${[10, 60, 30, 80, 20, 50][i]}%`,
            left: `${[70, 10, 80, 20, 50, 40][i]}%`,
            transform: `translate(-50%, -50%) translateY(${scrollY * [0.05, 0.08, 0.03, 0.07, 0.04, 0.06][i]}px)`,
            transition: "transform 0.1s ease",
          }} />
        ))}
      </div>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "1rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrollY > 50 ? "rgba(10,10,15,0.95)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #FF6B35, #8338EC)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }}>W</div>
          <span style={{ fontWeight: 800, fontSize: 20, background: "linear-gradient(135deg, #FF6B35, #8338EC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sethi's Freelance</span>
          <span style={{ fontSize: 11, color: "#888", marginLeft: 4, background: "rgba(255,107,53,0.1)", padding: "2px 8px", borderRadius: 20, border: "1px solid rgba(255,107,53,0.2)" }}>Panipat</span>
        </div>

        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {["Services", "Portfolio", "Process", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              style={{ color: "#aaa", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color 0.3s", cursor: "none" }}
              onMouseEnter={(e) => e.target.style.color = "#FF6B35"}
              onMouseLeave={(e) => e.target.style.color = "#aaa"}
            >{item}</a>
          ))}
          <a href="#contact" style={{ background: "linear-gradient(135deg, #FF6B35, #FF8C00)", color: "#fff", padding: "0.5rem 1.2rem", borderRadius: 50, textDecoration: "none", fontSize: 13, fontWeight: 700, cursor: "none", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 4px 20px rgba(255,107,53,0.3)" }}
            onMouseEnter={(e) => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = "0 6px 30px rgba(255,107,53,0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 20px rgba(255,107,53,0.3)"; }}
          >Get Started Free</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "8rem 2rem 4rem", position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{ maxWidth: 800 }}>
          <div style={{ display: "inline-block", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.3)", padding: "6px 18px", borderRadius: 50, fontSize: 13, color: "#FF6B35", fontWeight: 600, marginBottom: "2rem", animation: "fadeInDown 1s ease" }}>
            🚀 Local Businesses in Panipat — Get Online Today!
          </div>

          <h1 style={{
            fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: "1.5rem",
            animation: "fadeInUp 1s ease 0.2s both",
          }}>
            Your Shop Deserves a<br />
            <span style={{ background: "linear-gradient(135deg, #FF6B35 0%, #FF8C00 40%, #8338EC 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Stunning Website
            </span>
          </h1>

          <p style={{ fontSize: "1.2rem", color: "#aaa", maxWidth: 580, margin: "0 auto 2.5rem", lineHeight: 1.7, animation: "fadeInUp 1s ease 0.4s both" }}>
            I build beautiful, fast websites for local shops & businesses. Affordable prices. Quick delivery. No tech knowledge needed.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 1s ease 0.6s both" }}>
            <a href="#contact" style={{ background: "linear-gradient(135deg, #FF6B35, #FF8C00)", color: "#fff", padding: "1rem 2rem", borderRadius: 50, textDecoration: "none", fontWeight: 700, fontSize: 16, cursor: "none", boxShadow: "0 8px 30px rgba(255,107,53,0.4)", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 12px 40px rgba(255,107,53,0.6)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 8px 30px rgba(255,107,53,0.4)"; }}
            >📞 Call Me Now — Free Consult</a>
            <a href="#portfolio" style={{ background: "transparent", color: "#fff", padding: "1rem 2rem", borderRadius: 50, textDecoration: "none", fontWeight: 600, fontSize: 16, cursor: "none", border: "1px solid rgba(255,255,255,0.2)", transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.target.style.borderColor = "#FF6B35"; e.target.style.color = "#FF6B35"; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "#fff"; }}
            >See My Work ↓</a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "3rem", justifyContent: "center", marginTop: "4rem", animation: "fadeInUp 1s ease 0.8s both" }}>
            {[["50+", "Websites Built"], ["100%", "Client Satisfaction"], ["48hr", "Fast Delivery"]].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", fontWeight: 800, background: "linear-gradient(135deg, #FF6B35, #8338EC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</div>
                <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", animation: "bounce 2s infinite" }}>
          <div style={{ width: 24, height: 40, border: "2px solid rgba(255,255,255,0.2)", borderRadius: 12, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "6px 0" }}>
            <div style={{ width: 4, height: 8, background: "#FF6B35", borderRadius: 2, animation: "scrollDot 2s infinite" }} />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "6rem 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ color: "#FF6B35", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>What I Offer</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, margin: 0 }}>Services for Every Business</h2>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {services.map((s, i) => (
              <AnimSection key={s.title} delay={i * 100}>
                <div style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 20, padding: "2rem", transition: "all 0.4s ease", cursor: "none",
                  backdropFilter: "blur(10px)",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,107,53,0.05)"; e.currentTarget.style.border = "1px solid rgba(255,107,53,0.3)"; e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(255,107,53,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 36, marginBottom: "1rem" }}>{s.icon}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 0.75rem" }}>{s.title}</h3>
                  <p style={{ color: "#888", lineHeight: 1.6, fontSize: 14, margin: "0 0 1.5rem" }}>{s.desc}</p>
                  <div style={{ color: "#FF6B35", fontWeight: 700, fontSize: 15 }}>{s.price}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding: "6rem 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ color: "#8338EC", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>My Work</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, margin: 0 }}>Businesses I've Helped</h2>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.5rem" }}>
            {portfolio.map((p, i) => (
              <AnimSection key={p.name} delay={i * 80}>
                <div style={{
                  background: `linear-gradient(135deg, ${p.color}15, ${p.color}05)`,
                  border: `1px solid ${p.color}30`,
                  borderRadius: 20, padding: "2rem 1.5rem", textAlign: "center",
                  transition: "all 0.4s ease", cursor: "none",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-10px) scale(1.03)"; e.currentTarget.style.boxShadow = `0 20px 60px ${p.color}25`; e.currentTarget.style.border = `1px solid ${p.color}60`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0) scale(1)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.border = `1px solid ${p.color}30`; }}
                >
                  <div style={{ fontSize: 40, marginBottom: "1rem" }}>{p.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{p.name}</div>
                  <div style={{ color: p.color, fontSize: 13, fontWeight: 600, background: `${p.color}15`, padding: "3px 10px", borderRadius: 20, display: "inline-block" }}>{p.type}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" style={{ padding: "6rem 2rem", position: "relative", zIndex: 1, background: "rgba(255,255,255,0.01)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ color: "#06D6A0", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>How It Works</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, margin: 0 }}>Simple & Easy Process</h2>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
            {steps.map((s, i) => (
              <AnimSection key={s.num} delay={i * 150}>
                <div style={{ textAlign: "center", padding: "1.5rem", position: "relative" }}>
                  {i < steps.length - 1 && (
                    <div style={{ position: "absolute", top: "2.5rem", right: "-1rem", width: "2rem", height: 2, background: "linear-gradient(90deg, rgba(6,214,160,0.5), transparent)", display: "none" }} />
                  )}
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, #06D6A0, #3A86FF)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", fontSize: 20, fontWeight: 800 }}>
                    {s.num}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: "0.75rem" }}>{s.title}</h3>
                  <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "6rem 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <AnimSection>
            <div style={{ color: "#FF6B35", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Happy Clients</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "3rem" }}>What They Say</h2>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "3rem 2.5rem", position: "relative", minHeight: 220, transition: "all 0.5s ease" }}>
              <div style={{ fontSize: 40, marginBottom: "1.5rem", opacity: 0.3 }}>"</div>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: "#ddd", marginBottom: "2rem", fontStyle: "italic" }}>
                {testimonials[activeTestimonial].text}
              </p>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{testimonials[activeTestimonial].name}</div>
                <div style={{ color: "#888", fontSize: 13, marginTop: 4 }}>{testimonials[activeTestimonial].shop}</div>
                <div style={{ marginTop: 8 }}>{"⭐".repeat(testimonials[activeTestimonial].rating)}</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1.5rem" }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                  width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 4,
                  background: i === activeTestimonial ? "#FF6B35" : "rgba(255,255,255,0.2)",
                  border: "none", padding: 0, cursor: "none", transition: "all 0.3s ease",
                }} />
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* WHY ME STRIP */}
      <AnimSection>
        <div style={{ background: "linear-gradient(135deg, rgba(255,107,53,0.08), rgba(131,56,236,0.08))", border: "1px solid rgba(255,107,53,0.1)", margin: "0 2rem", borderRadius: 24, padding: "3rem 2rem" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", textAlign: "center" }}>
            {[
              ["🏠", "Local Expert", "I live in Panipat. I know your customers."],
              ["💰", "Best Price", "Premium quality at local prices."],
              ["⚡", "Super Fast", "Website ready in 48-72 hours."],
              ["🤝", "Lifetime Support", "I'm always here if you need help."],
            ].map(([icon, title, desc]) => (
              <div key={title}>
                <div style={{ fontSize: 30, marginBottom: "0.75rem" }}>{icon}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: "0.4rem" }}>{title}</div>
                <div style={{ color: "#888", fontSize: 14 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </AnimSection>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "6rem 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ color: "#3A86FF", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Let's Work Together</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "1rem" }}>Get Your Free Website Consultation</h2>
            <p style={{ color: "#888", fontSize: 16 }}>Fill this form and I'll call you back within 2 hours!</p>
          </AnimSection>

          {submitted ? (
            <AnimSection>
              <div style={{ background: "rgba(6,214,160,0.1)", border: "1px solid rgba(6,214,160,0.3)", borderRadius: 24, padding: "3rem", textAlign: "center" }}>
                <div style={{ fontSize: 60, marginBottom: "1rem" }}>🎉</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: "#06D6A0", marginBottom: "1rem" }}>Thank You, {formData.name}!</h3>
                <p style={{ color: "#aaa", lineHeight: 1.6 }}>I'll call you on <strong style={{ color: "#fff" }}>{formData.phone}</strong> within 2 hours to discuss your website. Looking forward to working with you!</p>
              </div>
            </AnimSection>
          ) : (
            <AnimSection>
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: "2.5rem" }}>
                {[
                  { key: "name", label: "Your Name *", placeholder: "e.g. Rajesh Kumar", type: "text" },
                  { key: "shop", label: "Shop / Business Name", placeholder: "e.g. Kumar Electronics", type: "text" },
                  { key: "phone", label: "Phone Number *", placeholder: "e.g. 98765 43210", type: "tel" },
                ].map((field) => (
                  <div key={field.key} style={{ marginBottom: "1.5rem" }}>
                    <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: "0.5rem", color: "#ddd" }}>{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.key]}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      style={{
                        width: "100%", padding: "0.9rem 1.2rem", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)",
                        background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: 15, outline: "none",
                        boxSizing: "border-box", transition: "border 0.3s", cursor: "none",
                      }}
                      onFocus={(e) => e.target.style.border = "1px solid #FF6B35"}
                      onBlur={(e) => e.target.style.border = "1px solid rgba(255,255,255,0.1)"}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: "2rem" }}>
                  <label style={{ display: "block", fontSize: 14, fontWeight: 600, marginBottom: "0.5rem", color: "#ddd" }}>What do you need?</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    style={{
                      width: "100%", padding: "0.9rem 1.2rem", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(10,10,15,0.9)", color: formData.service ? "#fff" : "#666", fontSize: 15, outline: "none", cursor: "none",
                    }}
                  >
                    <option value="">Select a service...</option>
                    <option value="shop">Shop / E-commerce Website</option>
                    <option value="restaurant">Restaurant / Food Website</option>
                    <option value="portfolio">Business Portfolio</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <button
                  onClick={handleSubmit}
                  style={{
                    width: "100%", padding: "1.1rem", borderRadius: 50, border: "none",
                    background: formData.name && formData.phone ? "linear-gradient(135deg, #FF6B35, #FF8C00)" : "rgba(255,255,255,0.1)",
                    color: "#fff", fontSize: 16, fontWeight: 700, cursor: "none",
                    transition: "all 0.3s", boxShadow: formData.name && formData.phone ? "0 8px 30px rgba(255,107,53,0.4)" : "none",
                  }}
                  onMouseEnter={(e) => { if (formData.name && formData.phone) e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  🚀 Get Free Consultation Now
                </button>

                <p style={{ textAlign: "center", color: "#666", fontSize: 13, marginTop: "1rem" }}>
                  Or call directly: <a href="tel:+919896817490" style={{ color: "#FF6B35", textDecoration: "none", fontWeight: 700 }}>+91 98968 17490</a>
                </p>
              </div>
            </AnimSection>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "3rem 2rem", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #FF6B35, #8338EC)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>W</div>
              <span style={{ fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, #FF6B35, #8338EC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sethi's Freelance</span>
            </div>
            <p style={{ color: "#555", fontSize: 13, margin: 0 }}>Building digital futures for local businesses 🚀</p>
          </div>
          <div style={{ display: "flex", gap: "2rem" }}>
            {["WhatsApp", "Instagram", "Facebook"].map((s) => (
              <a key={s} href="#" style={{ color: "#555", textDecoration: "none", fontSize: 13, transition: "color 0.3s", cursor: "none" }}
                onMouseEnter={(e) => e.target.style.color = "#FF6B35"}
                onMouseLeave={(e) => e.target.style.color = "#555"}
              >{s}</a>
            ))}
          </div>
          <p style={{ color: "#333", fontSize: 12, margin: 0 }}>© 2025 Sethi's Freelance. </p>
        </div>
      </footer>

      <style>{`
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(8px); } }
        @keyframes scrollDot { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(14px); } }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        input::placeholder { color: #444; }
        select option { background: #0a0a0f; color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #FF6B35; border-radius: 4px; }
      `}</style>
    </div>
  );
}
