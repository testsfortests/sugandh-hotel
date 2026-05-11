import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Menu, X, Phone, MessageCircle, MapPin, Wifi, ParkingCircle,
  UtensilsCrossed, BedDouble, Tv, ShowerHead, Coffee, Star,
  ChevronLeft, ChevronRight, Shield, Zap, Clock, Train,
  Mail, ArrowRight, CheckCircle
} from "lucide-react";

/* ── GOOGLE FONTS ── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,600&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');`;

/* ── GLOBAL STYLES ── */
const GLOBAL_CSS = `
  ${FONTS}
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --gold: #c9a96e;
    --gold-light: #e0c48a;
    --gold-dim: rgba(201,169,110,0.15);
    --black: #080808;
    --surface: #111111;
    --surface2: #181818;
    --white: #f4f0e8;
    --muted: rgba(244,240,232,0.45);
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'DM Sans', sans-serif;
  }
  html { scroll-behavior: smooth; font-size: 16px; }
  body { background: var(--black); color: var(--white); font-family: var(--sans); font-weight: 300; overflow-x: hidden; line-height: 1.7; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--black); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }
  img { display: block; max-width: 100%; object-fit: cover; }
  a { text-decoration: none; color: inherit; }
  @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); } 50% { box-shadow: 0 0 0 12px rgba(201,169,110,0); } }
  @keyframes waPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); } 50% { box-shadow: 0 0 0 12px rgba(37,211,102,0); } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  .float { animation: float 3s ease-in-out infinite; }
`;

/* ── DATA ── */
const PHONE = "9530210019";
const WA_LINK = `https://wa.me/91${PHONE}?text=Hello%2C%20I%20want%20to%20book%20a%20room%20at%20Hotel%20Sugandh%20Retreat`;

const NAV_ITEMS = ["About", "Rooms", "Amenities", "Gallery", "Location", "Contact"];

const ROOMS = [
  {
    name: "Deluxe Room",
    price: "₹1,499",
    tag: "Best Value",
    tagStyle: { background: "#c9a96e", color: "#080808" },
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
    desc: "AC · Double Bed · City View",
    features: ["Free WiFi", "Smart TV", "Hot Water", "Room Service", "AC"],
  },
  {
    name: "Premium Room",
    price: "₹2,199",
    tag: "Premium",
    tagStyle: { background: "#f4f0e8", color: "#080808" },
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80",
    desc: "AC · King Bed · Premium View",
    features: ["Free WiFi", "Smart TV", "Hot Water", "Mini Fridge", "Room Service"],
  },
  {
    name: "Family Suite",
    price: "₹3,499",
    tag: "Family",
    tagStyle: { background: "#c9a96e", color: "#080808" },
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80",
    desc: "AC · 2 Bedrooms · Ideal for Families",
    features: ["Free WiFi", "2 Smart TVs", "Hot Water", "Living Area", "24×7 Service"],
  },
  {
    name: "Standard Room",
    price: "₹899",
    tag: "Budget",
    tagStyle: { background: "#333", color: "#c9a96e" },
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=80",
    desc: "Non-AC · Double Bed · Budget Friendly",
    features: ["Free WiFi", "TV", "Hot Water", "Comfortable Bed"],
  },
];

const AMENITIES = [
  { icon: Wifi, label: "Free WiFi" },
  { icon: ParkingCircle, label: "Free Parking" },
  { icon: Clock, label: "24×7 Reception" },
  { icon: Train, label: "Station Nearby" },
  { icon: UtensilsCrossed, label: "Restaurant" },
  { icon: BedDouble, label: "Room Service" },
  { icon: Shield, label: "CCTV Security" },
  { icon: Zap, label: "Power Backup" },
  { icon: Coffee, label: "Air Conditioning" },
  { icon: CheckCircle, label: "Family Rooms" },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80", label: "Hotel Exterior", span: "2 / 3" },
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", label: "Luxury Room" },
  { src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80", label: "Reception" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80", label: "Restaurant", span: "2" },
  { src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80", label: "Lounge" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80", label: "Night View" },
];

const TESTIMONIALS = [
  { name: "Ravi Sharma", from: "Delhi · Family Stay", stars: 5, text: "Absolutely loved our stay! The location is unbeatable — we walked off the train and were at the hotel in minutes. Rooms are spotless and staff is incredibly warm." },
  { name: "Priya Mehta", from: "Mumbai · Family Vacation", stars: 5, text: "Best value hotel in Jaipur. The family suite was spacious, clean, and very comfortable for our kids too. Will definitely return on our next Jaipur trip!" },
  { name: "Ankit Agarwal", from: "Jaipur · Business Travel", stars: 5, text: "The premium room was elegant and the hot water, WiFi, and AC all worked perfectly. Breakfast was delicious. A true hidden gem near the station." },
  { name: "Sunita Patel", from: "Ahmedabad · Weekend Trip", stars: 5, text: "24/7 reception made our late-night arrival stress-free. Very impressed with the security and cleanliness. Highly recommend!" },
  { name: "Deepak Verma", from: "Pune · Solo Traveler", stars: 4, text: "Great location and friendly staff. The deluxe room was comfortable and neat. A solid choice for anyone traveling to Jaipur by train." },
  { name: "Neha & Rahul", from: "Jaipur · Honeymoon", stars: 5, text: "Came for our honeymoon and the hotel treated us like royalty. The premium suite was beautifully set up. Highly recommend Hotel Sugandh Retreat!" },
];

const NEARBY = [
  ["Hawa Mahal", "3 km"],
  ["City Palace", "4 km"],
  ["Jantar Mantar", "4 km"],
  ["Amber Fort", "12 km"],
  ["Johari Bazaar", "3 km"],
  ["Nahargarh Fort", "9 km"],
];

/* ── REUSABLE COMPONENTS ── */
const Eyebrow = ({ children }) => (
  <p style={{ fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.6rem", fontWeight: 400 }}>
    ✦ {children} ✦
  </p>
);

const SectionHeader = ({ eyebrow, title, sub }) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
    style={{ textAlign: "center", marginBottom: "3.5rem" }}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--white)", marginBottom: sub ? "0.75rem" : 0 }}
      dangerouslySetInnerHTML={{ __html: title }} />
    {sub && <p style={{ color: "var(--muted)", fontSize: "0.9rem", maxWidth: 500, margin: "0 auto", lineHeight: 1.9 }}>{sub}</p>}
  </motion.div>
);

const BtnPrimary = ({ href, children, onClick, style: s = {} }) => {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "var(--gold)", color: "var(--black)",
    fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 3,
    textTransform: "uppercase", padding: "14px 36px", fontWeight: 500,
    border: "none", cursor: "pointer", transition: "background 0.3s, transform 0.2s",
    textDecoration: "none", ...s,
  };
  if (href) return <a href={href} style={base} onMouseEnter={e => e.currentTarget.style.background = "var(--gold-light)"} onMouseLeave={e => e.currentTarget.style.background = "var(--gold)"}>{children}</a>;
  return <button onClick={onClick} style={base} onMouseEnter={e => e.currentTarget.style.background = "var(--gold-light)"} onMouseLeave={e => e.currentTarget.style.background = "var(--gold)"}>{children}</button>;
};

const BtnOutline = ({ href, children, style: s = {}, green }) => (
  <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
    style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      background: "transparent",
      border: `1px solid ${green ? "rgba(37,211,102,0.5)" : "rgba(201,169,110,0.45)"}`,
      color: green ? "#25d366" : "var(--gold)",
      fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 3,
      textTransform: "uppercase", padding: "14px 32px", fontWeight: 400,
      cursor: "pointer", transition: "all 0.3s", textDecoration: "none", ...s,
    }}
    onMouseEnter={e => { e.currentTarget.style.background = green ? "rgba(37,211,102,0.08)" : "var(--gold-dim)"; }}
    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
    {children}
  </a>
);

/* ── WHATSAPP ICON ── */
const WAIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, width: "100%", zIndex: 1000,
        padding: "0 2.5rem", height: scrolled ? 68 : 80,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.5s ease",
        background: scrolled ? "rgba(8,8,8,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--gold-dim)" : "none",
      }}>
        {/* Brand */}
        <div style={{ cursor: "pointer" }} onClick={() => scrollTo("hero")}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.55rem", fontWeight: 600, color: "var(--gold)", letterSpacing: 3, lineHeight: 1 }}>
            SUGANDH RETREAT
          </div>
          <div style={{ fontSize: 8, letterSpacing: 5, textTransform: "uppercase", color: "rgba(201,169,110,0.45)", marginTop: 3 }}>
            Luxury Hotel · Jaipur
          </div>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          {NAV_ITEMS.map(item => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase())}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "var(--sans)", fontSize: 11, letterSpacing: 2.5,
                textTransform: "uppercase", fontWeight: 400,
                color: active === item ? "var(--gold)" : "rgba(244,240,232,0.6)",
                borderBottom: active === item ? "1px solid var(--gold)" : "1px solid transparent",
                paddingBottom: 2, transition: "all 0.3s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
              onMouseLeave={e => { if (active !== item) e.currentTarget.style.color = "rgba(244,240,232,0.6)"; }}>
              {item}
            </button>
          ))}
          <a href={`tel:${PHONE}`} style={{
            background: "var(--gold)", color: "var(--black)",
            fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 2,
            textTransform: "uppercase", padding: "10px 22px", fontWeight: 500,
            transition: "background 0.3s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--gold-light)"}
            onMouseLeave={e => e.currentTarget.style.background = "var(--gold)"}>
            Book Now
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "var(--gold)", padding: 4 }}
          className="hamburger-btn">
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{
              position: "fixed", inset: 0, background: "rgba(8,8,8,0.98)", zIndex: 999,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem",
            }}>
            <button onClick={() => setMobileOpen(false)}
              style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", cursor: "pointer", color: "var(--gold)", fontSize: "1.8rem", lineHeight: 1 }}>
              ✕
            </button>
            {NAV_ITEMS.map((item, i) => (
              <motion.button key={item} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(item.toLowerCase())}
                style={{
                  fontFamily: "var(--serif)", fontSize: "2rem", color: "var(--white)",
                  background: "none", border: "none", cursor: "pointer", letterSpacing: 2,
                  transition: "color 0.3s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--white)"}>
                {item}
              </motion.button>
            ))}
            <a href={`tel:${PHONE}`} style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontSize: "1.5rem" }}>
              📞 {PHONE}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media(max-width:900px){
          nav > div:nth-child(2){ display:none !important; }
          .hamburger-btn{ display:flex !important; }
        }
      `}</style>
    </>
  );
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="hero" ref={ref} style={{ position: "relative", height: "100vh", minHeight: 600, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* Parallax BG */}
      <motion.div style={{ y: yBg, position: "absolute", inset: 0 }}>
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=85" alt="Hotel Sugandh Retreat"
          style={{ width: "100%", height: "115%", objectFit: "cover", objectPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.55) 55%, rgba(8,8,8,1) 100%)" }} />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity: opacityContent, position: "relative", zIndex: 2, textAlign: "center", padding: "0 1.5rem", maxWidth: 900 }}>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontFamily: "var(--sans)", fontSize: 10, letterSpacing: 7, textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.5rem" }}>
          ✦ Welcome to Jaipur's Finest ✦
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5 }}
          style={{ fontFamily: "var(--serif)", fontSize: "clamp(3rem,8vw,6.5rem)", fontWeight: 300, lineHeight: 1.05, color: "var(--white)", marginBottom: "0.6rem" }}>
          Hotel Sugandh<br />
          <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Retreat</em>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.8 }}
          style={{ fontFamily: "var(--sans)", fontSize: "clamp(0.8rem,2vw,1rem)", fontWeight: 300, color: "rgba(244,240,232,0.65)", letterSpacing: 2, marginBottom: "2.5rem" }}>
          Near Jaipur Railway Station &nbsp;·&nbsp; Luxury &amp; Comfort
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <BtnPrimary href="#rooms" onClick={e => { e.preventDefault(); document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" }); }}>
            Explore Rooms
          </BtnPrimary>
          <BtnOutline href={`tel:${PHONE}`}>
            <Phone size={14} /> Call Now
          </BtnOutline>
          <BtnOutline href={WA_LINK} green>
            <WAIcon size={14} color="#25d366" /> WhatsApp
          </BtnOutline>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="float" style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, transparent, var(--gold))" }} />
        <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "rgba(201,169,110,0.5)" }}>Scroll</span>
      </div>
    </section>
  );
}

/* ── QUICK BAR ── */
function QuickBar() {
  return (
    <div style={{ background: "var(--surface)", borderTop: "1px solid var(--gold-dim)", borderBottom: "1px solid var(--gold-dim)", padding: "0.9rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "center", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
        {[
          { href: `tel:${PHONE}`, icon: <Phone size={13} color="var(--gold)" />, label: `Call: ${PHONE}` },
          { href: WA_LINK, icon: <WAIcon size={13} color="#25d366" />, label: "WhatsApp: 9530210019", green: true },
          { href: "#location", icon: <MapPin size={13} color="var(--gold)" />, label: "Near Jaipur Railway Station" },
        ].map(({ href, icon, label, green }, i) => (
          <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: green ? "rgba(37,211,102,0.7)" : "rgba(244,240,232,0.55)", transition: "color 0.3s" }}
            onMouseEnter={e => e.currentTarget.style.color = green ? "#25d366" : "var(--gold)"}
            onMouseLeave={e => e.currentTarget.style.color = green ? "rgba(37,211,102,0.7)" : "rgba(244,240,232,0.55)"}>
            {icon}{label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   ABOUT
══════════════════════════════════════════ */
function About() {
  return (
    <section id="about" style={{ padding: "7rem 2rem", background: "var(--black)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Image */}
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}
          style={{ position: "relative" }}>
          <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=85" alt="Hotel Interior"
            style={{ width: "100%", height: 520, objectFit: "cover" }} />
          <div style={{ position: "absolute", bottom: -20, right: -20, background: "var(--gold)", padding: "1.5rem 2rem", textAlign: "center" }}>
            <span style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", color: "var(--black)", fontWeight: 600, display: "block", lineHeight: 1 }}>Pink</span>
            <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "rgba(0,0,0,0.55)", display: "block", marginTop: 3 }}>City Pride</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }} viewport={{ once: true }}>
          <Eyebrow>Our Story</Eyebrow>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "1.25rem" }}>
            A Sanctuary of<br /><em style={{ fontStyle: "italic", color: "var(--gold)" }}>Warmth &amp; Elegance</em>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.9, marginBottom: "0.85rem" }}>
            Hotel Sugandh Retreat is Jaipur's premier boutique luxury hotel, perfectly positioned steps away from the Jaipur Railway Station. We offer the finest blend of Rajasthani heritage charm and modern comfort.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.9, marginBottom: "1.75rem" }}>
            Whether you're arriving for business, a family vacation, or a romantic getaway — our attentive team ensures you feel at home from the moment you arrive.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "2rem" }}>
            {["Steps from Railway Station", "Family-Friendly Suites", "24×7 Concierge Service", "Premium AC Rooms", "Free High-Speed WiFi", "In-House Restaurant", "Secure Parking", "CCTV & Power Backup"].map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "rgba(244,240,232,0.6)" }}>
                <span style={{ color: "var(--gold)", fontSize: 8 }}>✦</span> {f}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <BtnPrimary href={`tel:${PHONE}`}><Phone size={14} /> Call Now</BtnPrimary>
            <BtnOutline href={WA_LINK} green><WAIcon size={14} color="#25d366" /> WhatsApp</BtnOutline>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 900, margin: "5rem auto 0", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1px", background: "var(--gold-dim)" }}>
        {[["50+", "Luxury Rooms"], ["5★", "Guest Rating"], ["24/7", "Reception"], ["2 Min", "To Station"]].map(([num, label]) => (
          <div key={label} style={{ background: "var(--black)", padding: "2rem", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", color: "var(--gold)", lineHeight: 1 }}>{num}</div>
            <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(244,240,232,0.35)", marginTop: 6 }}>{label}</div>
          </div>
        ))}
      </div>

      <style>{`@media(max-width:900px){ #about > div:first-child{ grid-template-columns:1fr!important; } #about > div:first-child > div:first-child{ order:-1; } }`}</style>
    </section>
  );
}

/* ══════════════════════════════════════════
   ROOMS
══════════════════════════════════════════ */
function Rooms() {
  return (
    <section id="rooms" style={{ padding: "7rem 2rem", background: "var(--surface)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <SectionHeader eyebrow="Accommodations" title='Rooms &amp; <em style="color:var(--gold)">Suites</em>'
          sub="Each room is a carefully crafted sanctuary — combining plush comfort, thoughtful design, and all the amenities you need." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: "1.5rem" }}>
          {ROOMS.map((room, i) => (
            <motion.div key={room.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
              style={{ background: "var(--surface2)", overflow: "hidden", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.transition = "transform 0.4s ease"; e.currentTarget.querySelector("img").style.transform = "scale(1.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.querySelector("img").style.transform = "scale(1)"; }}>

              {/* Image */}
              <div style={{ position: "relative", height: 230, overflow: "hidden" }}>
                <img src={room.img} alt={room.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }} />
                <div style={{ position: "absolute", top: 14, left: 14, ...room.tagStyle, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", padding: "5px 12px", fontWeight: 500 }}>
                  {room.tag}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: "1.4rem" }}>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", color: "var(--white)", marginBottom: 4 }}>{room.name}</h3>
                <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.9rem" }}>{room.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1.1rem" }}>
                  {room.features.map(f => (
                    <span key={f} style={{ fontSize: 9, letterSpacing: 1, textTransform: "uppercase", color: "rgba(201,169,110,0.7)", border: "1px solid rgba(201,169,110,0.2)", padding: "3px 9px" }}>{f}</span>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(244,240,232,0.06)", paddingTop: "1rem" }}>
                  <div>
                    <span style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--gold)" }}>{room.price}</span>
                    <span style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--muted)", marginLeft: 4 }}>/night</span>
                  </div>
                  <a href={`tel:${PHONE}`}
                    style={{ background: "var(--gold)", color: "var(--black)", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", padding: "9px 18px", fontWeight: 500, transition: "background 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--gold-light)"}
                    onMouseLeave={e => e.currentTarget.style.background = "var(--gold)"}>
                    Book Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}
          style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <BtnPrimary href={`tel:${PHONE}`}><Phone size={14} /> Check Availability — Call {PHONE}</BtnPrimary>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   AMENITIES
══════════════════════════════════════════ */
function Amenities() {
  return (
    <section id="amenities" style={{ padding: "7rem 2rem", background: "var(--black)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader eyebrow="What We Offer" title='Hotel <em style="color:var(--gold)">Amenities</em>'
          sub="Everything you need for a comfortable, secure, and memorable stay — all under one roof." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "1px", background: "var(--gold-dim)" }}>
          {AMENITIES.map(({ icon: Icon, label }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.05 }} viewport={{ once: true }}
              style={{ background: "var(--black)", padding: "2.5rem 1.5rem", textAlign: "center", transition: "background 0.3s, transform 0.3s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--surface)"; e.currentTarget.style.transform = "scale(1.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "var(--black)"; e.currentTarget.style.transform = "scale(1)"; }}>
              <Icon size={28} color="var(--gold)" style={{ margin: "0 auto 0.75rem" }} />
              <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(244,240,232,0.45)" }}>{label}</div>
            </motion.div>
          ))}
        </div>

        <style>{`@media(max-width:768px){ #amenities .amenities-grid{ grid-template-columns:repeat(2,1fr)!important; } }`}</style>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   GALLERY
══════════════════════════════════════════ */
function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" style={{ padding: "7rem 2rem", background: "var(--surface)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <SectionHeader eyebrow="Visual Tour" title='Our <em style="color:var(--gold)">Gallery</em>' />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gridTemplateRows: "repeat(2,220px)", gap: 4 }}>
          {GALLERY.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: i * 0.08 }} viewport={{ once: true }}
              onClick={() => setLightbox(item.src)}
              style={{
                overflow: "hidden", position: "relative", cursor: "pointer",
                gridColumn: i === 0 ? "span 2" : i === 3 ? "span 2" : "span 1",
              }}>
              <img src={item.src} alt={item.label}
                style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease, filter 0.4s" }}
                onMouseEnter={e => { e.target.style.transform = "scale(1.08)"; e.target.style.filter = "brightness(0.7)"; }}
                onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.filter = "brightness(1)"; }} />
              <div style={{ position: "absolute", bottom: 12, left: 14, fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(244,240,232,0.6)", pointerEvents: "none" }}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", cursor: "zoom-out" }}>
              <button onClick={() => setLightbox(null)}
                style={{ position: "absolute", top: 24, right: 24, background: "none", border: "none", color: "var(--gold)", fontSize: "2rem", cursor: "pointer" }}>✕</button>
              <img src={lightbox} alt="Gallery" style={{ maxWidth: "90vw", maxHeight: "85vh", objectFit: "contain", boxShadow: "0 0 60px rgba(0,0,0,0.8)" }} />
            </motion.div>
          )}
        </AnimatePresence>

        <style>{`@media(max-width:768px){ #gallery > div > div{ grid-template-columns:repeat(2,1fr)!important; grid-template-rows:auto!important; } #gallery > div > div > div{ grid-column:span 1!important; height:160px; } }`}</style>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   LOCATION
══════════════════════════════════════════ */
function Location() {
  return (
    <section id="location" style={{ padding: "7rem 2rem", background: "var(--black)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <SectionHeader eyebrow="Find Us" title='Prime <em style="color:var(--gold)">Location</em>'
          sub="Ideally situated near Jaipur Railway Station — your journey to comfort starts the moment you step off the train." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          {/* Map */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
            style={{ border: "1px solid var(--gold-dim)", overflow: "hidden" }}>
            <iframe
              title="Hotel Sugandh Retreat Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8!2d75.7873!3d26.9194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3cff834b6fb%3A0x7e8a3d8ac7c08b4e!2sJaipur%20Junction%20Railway%20Station!5e0!3m2!1sen!2sin!4v1680000000000"
              width="100%" height="400" style={{ border: "none", display: "block", filter: "grayscale(20%)" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", color: "var(--white)", marginBottom: "1.5rem" }}>How to Reach Us</h3>

            {[
              { icon: "📍", title: "Address", text: "Hotel Sugandh Retreat, Near Jaipur Railway Station, Jaipur, Rajasthan — 302006" },
              { icon: "🚆", title: "Jaipur Railway Station", text: "Just 2–5 minutes walk — extremely convenient for all rail travelers" },
              { icon: "✈️", title: "Jaipur Airport (JAI)", text: "Approx. 12 km · 20–25 minutes by cab" },
              { icon: "🚌", title: "Sindhi Camp Bus Stand", text: "Approx. 1.5 km · 5 minutes" },
            ].map(({ icon, title, text }) => (
              <div key={title} style={{ display: "flex", gap: 14, marginBottom: "1.4rem", alignItems: "flex-start" }}>
                <div style={{ width: 40, height: 40, border: "1px solid var(--gold-dim)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1rem" }}>{icon}</div>
                <div>
                  <strong style={{ display: "block", color: "rgba(244,240,232,0.85)", fontWeight: 400, fontSize: "0.9rem", marginBottom: 2 }}>{title}</strong>
                  <span style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8 }}>{text}</span>
                </div>
              </div>
            ))}

            {/* Nearby */}
            <div style={{ marginTop: "1.75rem" }}>
              <p style={{ fontFamily: "var(--sans)", fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "var(--gold)", marginBottom: "0.9rem" }}>Nearby Attractions</p>
              {NEARBY.map(([place, dist]) => (
                <div key={place} style={{ display: "flex", justifyContent: "space-between", padding: "0.55rem 0", borderBottom: "1px solid rgba(244,240,232,0.05)", fontSize: "0.85rem", color: "var(--muted)" }}>
                  <span>{place}</span>
                  <span style={{ color: "var(--gold)", fontSize: "0.8rem" }}>{dist}</span>
                </div>
              ))}
            </div>

            <a href="https://maps.google.com/?q=Jaipur+Railway+Station" target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: "1.75rem", ...{} }}>
              <BtnPrimary href="https://maps.google.com/?q=Jaipur+Railway+Station">
                <MapPin size={14} /> Open in Google Maps
              </BtnPrimary>
            </a>
          </motion.div>
        </div>

        <style>{`@media(max-width:900px){ #location > div > div:last-child{ grid-template-columns:1fr!important; } }`}</style>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   TESTIMONIALS
══════════════════════════════════════════ */
function Testimonials() {
  const trackRef = useRef(null);
  const scroll = (dir) => trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <section id="testimonials" style={{ padding: "7rem 2rem", background: "var(--surface)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <SectionHeader eyebrow="Guest Reviews" title='What Our Guests <em style="color:var(--gold)">Say</em>' />

        <div ref={trackRef} style={{ display: "flex", gap: "1.5rem", overflowX: "auto", scrollbarWidth: "none", paddingBottom: "0.5rem", scrollSnapType: "x mandatory" }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
              style={{ background: "var(--black)", border: "1px solid var(--gold-dim)", padding: "2rem", minWidth: 300, maxWidth: 360, flexShrink: 0, scrollSnapAlign: "start" }}>
              <div style={{ display: "flex", gap: 3, marginBottom: "1rem" }}>
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={13} fill={j < t.stars ? "var(--gold)" : "none"} color="var(--gold)" />
                ))}
              </div>
              <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "1.05rem", lineHeight: 1.7, color: "rgba(244,240,232,0.75)", marginBottom: "1.25rem" }}>
                "{t.text}"
              </p>
              <div>
                <strong style={{ display: "block", color: "var(--gold)", fontWeight: 400, fontSize: "0.9rem", letterSpacing: 1 }}>{t.name}</strong>
                <span style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "var(--muted)" }}>{t.from}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "2rem" }}>
          {[<ChevronLeft size={18} />, <ChevronRight size={18} />].map((icon, i) => (
            <button key={i} onClick={() => scroll(i === 0 ? -1 : 1)}
              style={{ width: 40, height: 40, border: "1px solid var(--gold-dim)", background: "none", color: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--gold-dim)"}
              onMouseLeave={e => e.currentTarget.style.background = "none"}>
              {icon}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   CONTACT
══════════════════════════════════════════ */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", checkin: "", checkout: "", room: "", msg: "" });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim()) { alert("Please enter your name and phone number."); return; }
    const text = encodeURIComponent(
      `Hello Hotel Sugandh Retreat!\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "N/A"}\nRoom: ${form.room || "Not specified"}\nCheck-in: ${form.checkin || "TBD"}\nCheck-out: ${form.checkout || "TBD"}\n\nMessage: ${form.msg || "Inquiry for booking"}`
    );
    window.open(`https://wa.me/91${PHONE}?text=${text}`, "_blank");
    setSent(true);
  };

  const inp = (id, label, props = {}) => (
    <div style={{ marginBottom: "1.2rem" }}>
      <label style={{ display: "block", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(201,169,110,0.65)", marginBottom: 7 }}>{label}</label>
      <input id={id} value={form[id]} onChange={e => setForm({ ...form, [id]: e.target.value })}
        {...props}
        style={{ width: "100%", background: "var(--black)", border: "1px solid rgba(201,169,110,0.2)", color: "var(--white)", fontFamily: "var(--sans)", fontSize: "0.9rem", padding: "11px 14px", outline: "none", transition: "border-color 0.3s" }}
        onFocus={e => e.target.style.borderColor = "var(--gold)"}
        onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.2)"} />
    </div>
  );

  return (
    <section id="contact" style={{ padding: "7rem 2rem", background: "var(--black)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <SectionHeader eyebrow="Reach Out" title='Book Your <em style="color:var(--gold)">Stay</em>'
          sub="Call, WhatsApp, or fill out our inquiry form and our team will confirm your reservation promptly." />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "4rem", alignItems: "start" }}>
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <div style={{ background: "var(--surface2)", padding: "2.5rem", border: "1px solid var(--gold-dim)", marginBottom: "1rem" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--white)", marginBottom: "1.5rem" }}>Get In Touch</h3>
              {[
                { icon: <Phone size={18} color="var(--gold)" />, title: "Call Us", value: PHONE, href: `tel:${PHONE}`, note: "Available 24×7" },
                { icon: <WAIcon size={18} color="#25d366" />, title: "WhatsApp", value: PHONE, href: WA_LINK, note: "Quick response guaranteed", green: true },
                { icon: <Mail size={18} color="var(--gold)" />, title: "Email", value: "info@sugandhretreat.com", href: "mailto:info@sugandhretreat.com" },
                { icon: <MapPin size={18} color="var(--gold)" />, title: "Address", value: "Near Jaipur Railway Station, Jaipur — 302006" },
              ].map(({ icon, title, value, href, note, green }) => (
                <div key={title} style={{ display: "flex", gap: 14, padding: "1rem 0", borderBottom: "1px solid rgba(244,240,232,0.05)", alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, background: green ? "rgba(37,211,102,0.08)" : "var(--gold-dim)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <strong style={{ display: "block", color: "rgba(244,240,232,0.8)", fontWeight: 400, fontSize: "0.85rem", marginBottom: 3 }}>{title}</strong>
                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                      style={{ color: green ? "#25d366" : "var(--gold)", fontSize: "0.95rem" }}>{value}</a>
                      : <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{value}</span>}
                    {note && <span style={{ display: "block", fontSize: "0.8rem", color: "var(--muted)", marginTop: 1 }}>{note}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <BtnPrimary href={`tel:${PHONE}`} style={{ justifyContent: "center" }}><Phone size={14} /> Call Now</BtnPrimary>
              <BtnOutline href={WA_LINK} green style={{ justifyContent: "center" }}><WAIcon size={14} color="#25d366" /> WhatsApp</BtnOutline>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
            style={{ background: "var(--surface2)", padding: "2.5rem", border: "1px solid var(--gold-dim)" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "3rem 0" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", color: "var(--gold)", marginBottom: "1rem" }}>✦ Thank You!</div>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Your inquiry has been sent via WhatsApp. Our team will confirm your booking shortly.</p>
                <button onClick={() => setSent(false)}
                  style={{ marginTop: "1.5rem", background: "none", border: "1px solid var(--gold-dim)", color: "var(--gold)", padding: "10px 24px", cursor: "pointer", fontSize: 11, letterSpacing: 2 }}>
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", color: "var(--white)", marginBottom: "1.75rem" }}>Send an Inquiry</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>{inp("name", "Full Name", { placeholder: "Your full name" })}</div>
                  <div>{inp("phone", "Phone Number", { type: "tel", placeholder: "+91 XXXXX XXXXX" })}</div>
                </div>
                {inp("email", "Email Address", { type: "email", placeholder: "your@email.com" })}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>{inp("checkin", "Check-in Date", { type: "date" })}</div>
                  <div>{inp("checkout", "Check-out Date", { type: "date" })}</div>
                </div>
                <div style={{ marginBottom: "1.2rem" }}>
                  <label style={{ display: "block", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(201,169,110,0.65)", marginBottom: 7 }}>Room Type</label>
                  <select value={form.room} onChange={e => setForm({ ...form, room: e.target.value })}
                    style={{ width: "100%", background: "var(--black)", border: "1px solid rgba(201,169,110,0.2)", color: "var(--white)", fontFamily: "var(--sans)", fontSize: "0.9rem", padding: "11px 14px", outline: "none" }}>
                    <option value="">Select room type</option>
                    <option>Deluxe Room — ₹1,499/night</option>
                    <option>Premium Room — ₹2,199/night</option>
                    <option>Family Suite — ₹3,499/night</option>
                    <option>Standard Room — ₹899/night</option>
                  </select>
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ display: "block", fontSize: 9, letterSpacing: 2, textTransform: "uppercase", color: "rgba(201,169,110,0.65)", marginBottom: 7 }}>Special Requests</label>
                  <textarea value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })}
                    rows={3} placeholder="Any special requests or questions..."
                    style={{ width: "100%", background: "var(--black)", border: "1px solid rgba(201,169,110,0.2)", color: "var(--white)", fontFamily: "var(--sans)", fontSize: "0.9rem", padding: "11px 14px", outline: "none", resize: "vertical", transition: "border-color 0.3s" }}
                    onFocus={e => e.target.style.borderColor = "var(--gold)"}
                    onBlur={e => e.target.style.borderColor = "rgba(201,169,110,0.2)"} />
                </div>
                <BtnPrimary onClick={submit} style={{ width: "100%", justifyContent: "center" }}>
                  Send via WhatsApp <ArrowRight size={14} />
                </BtnPrimary>
              </>
            )}
          </motion.div>
        </div>
        <style>{`@media(max-width:900px){ #contact > div > div:last-child{ grid-template-columns:1fr!important; } }`}</style>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */
function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--gold-dim)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "4.5rem 2rem 3rem", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.3fr", gap: "3rem" }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: "var(--serif)", fontSize: "1.7rem", color: "var(--gold)", letterSpacing: 3, display: "block", marginBottom: 4 }}>SUGANDH RETREAT</div>
          <div style={{ fontSize: 8, letterSpacing: 4, textTransform: "uppercase", color: "rgba(201,169,110,0.4)", marginBottom: "1rem" }}>Luxury Hotel · Jaipur</div>
          <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.8, maxWidth: 240 }}>
            A premium boutique hotel near Jaipur Railway Station. Where warmth, elegance, and Rajasthani hospitality converge.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
            {["f", "📷", "💬", "📞"].map((icon, i) => (
              <a key={i} href={i === 2 ? WA_LINK : i === 3 ? `tel:${PHONE}` : "#"}
                target={i === 2 ? "_blank" : undefined} rel="noreferrer"
                style={{ width: 36, height: 36, border: "1px solid var(--gold-dim)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: "0.9rem", transition: "all 0.3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--gold-dim)"; e.currentTarget.style.color = "var(--muted)"; }}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.2rem" }}>Quick Links</h4>
          <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {NAV_ITEMS.map(item => (
              <li key={item}>
                <button onClick={() => scrollTo(item.toLowerCase())}
                  style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)", fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.3s", padding: 0, textAlign: "left" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Rooms */}
        <div>
          <h4 style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.2rem" }}>Rooms</h4>
          <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {ROOMS.map(r => <li key={r.name} style={{ fontSize: "0.85rem", color: "var(--muted)" }}>{r.name}</li>)}
            <li style={{ fontSize: "0.85rem", color: "var(--muted)" }}>AC &amp; Non-AC Options</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.2rem" }}>Contact</h4>
          <ul style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            <li><a href={`tel:${PHONE}`} style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>📞 {PHONE}</a></li>
            <li><a href={WA_LINK} target="_blank" rel="noreferrer" style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#25d366"} onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>💬 WhatsApp Chat</a></li>
            <li><a href="mailto:info@sugandhretreat.com" style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"} onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>✉️ info@sugandhretreat.com</a></li>
            <li style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7 }}>📍 Near Jaipur Railway Station, Jaipur — 302006</li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--gold-dim)", padding: "1.25rem 2rem", maxWidth: 1160, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
        <span style={{ fontSize: 11, color: "rgba(244,240,232,0.2)" }}>© 2026 Hotel Sugandh Retreat. All Rights Reserved.</span>
        <span style={{ fontSize: 11, color: "rgba(244,240,232,0.2)" }}>Jaipur, Rajasthan, India</span>
      </div>

      <style>{`@media(max-width:768px){ footer > div:first-child{ grid-template-columns:1fr!important; } }`}</style>
    </footer>
  );
}

/* ══════════════════════════════════════════
   STICKY BUTTONS
══════════════════════════════════════════ */
function StickyButtons() {
  return (
    <div style={{ position: "fixed", bottom: "1.75rem", right: "1.5rem", zIndex: 900, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}
        onMouseEnter={e => e.currentTarget.querySelector(".label").style.opacity = "1"}
        onMouseLeave={e => e.currentTarget.querySelector(".label").style.opacity = "0"}>
        <span className="label" style={{ position: "absolute", right: 60, background: "var(--surface2)", color: "var(--white)", fontSize: 11, letterSpacing: 1, padding: "4px 10px", whiteSpace: "nowrap", border: "1px solid var(--gold-dim)", opacity: 0, transition: "opacity 0.3s", pointerEvents: "none" }}>WhatsApp Us</span>
        <a href={WA_LINK} target="_blank" rel="noreferrer"
          style={{ width: 52, height: 52, borderRadius: "50%", background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", animation: "waPulse 2s ease infinite" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.background = "#1ebe57"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.background = "#25d366"; }}>
          <WAIcon size={22} color="white" />
        </a>
      </div>
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}
        onMouseEnter={e => e.currentTarget.querySelector(".label").style.opacity = "1"}
        onMouseLeave={e => e.currentTarget.querySelector(".label").style.opacity = "0"}>
        <span className="label" style={{ position: "absolute", right: 60, background: "var(--surface2)", color: "var(--white)", fontSize: 11, letterSpacing: 1, padding: "4px 10px", whiteSpace: "nowrap", border: "1px solid var(--gold-dim)", opacity: 0, transition: "opacity 0.3s", pointerEvents: "none" }}>Call Now</span>
        <a href={`tel:${PHONE}`}
          style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", animation: "pulse 2.5s ease infinite" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.background = "var(--gold-light)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.background = "var(--gold)"; }}>
          <Phone size={20} color="#080808" />
        </a>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════ */
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "rooms", "amenities", "gallery", "location", "testimonials", "contact"];
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
    }, { threshold: 0.3 });
    sections.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const activeNav = NAV_ITEMS.find(n => n.toLowerCase() === activeSection) || "";

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Navbar active={activeNav} setActive={() => {}} />
      <main>
        <Hero />
        <QuickBar />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Location />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <StickyButtons />
    </>
  );
}