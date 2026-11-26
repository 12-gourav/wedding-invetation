import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Music2, VolumeX, Menu, X, ChevronDown, MapPin, CalendarDays,
  Clock3, Heart, Flower2, Sparkles, Phone, Navigation, Crown, Flower,
  ArrowUp, Share2
} from "lucide-react";
import "./styles.css";

const weddingDate = new Date("2026-12-07T00:00:00+05:30");
const musicSrc = `${import.meta.env.BASE_URL}paulyudin-wedding-wedding-music-574002.mp3`;
const MUSIC_VOLUME = 0.4;

const events = [
  {
    day: "सोमवार", date: "07 दिसंबर 2026", title: "द्वारपूजन एवं शुभ विवाह",
    time: "शुभ लग्नानुसार", icon: "शुभारंभ",
    description: "मंगलमय वैवाहिक समारोह में सपरिवार पधारकर नवयुगल को अपना स्नेह एवं आशीर्वाद प्रदान करें।"
  },
  {
    day: "मंगलवार", date: "08 दिसंबर 2026", title: "केलवा एवं विदाई",
    time: "प्रातः 09:00 बजे", icon: "मंगल बेला",
    description: "नवजीवन की मंगल यात्रा के इस भावुक एवं पावन अवसर पर आपका स्नेहिल साथ अपेक्षित है।"
  }
];

// Located by address search, not a dropped pin. For an exact pin, replace the address with "lat,lng" coordinates.
const mapQuery = encodeURIComponent("Shankarpur Bakshohiya, Parshehanath, Sitapur, Uttar Pradesh");
const venue = {
  name: "शंकरपुर बक्शोहिया",
  address: "पोस्ट परशेहानाथ, ज़िला सीतापुर, उत्तर प्रदेश",
  openUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } } };
const rise = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] } }
};

// Autoplay is blocked until a user gesture, so play() must be called from a click handler
// (the gate button). Volume fades are a no-op on iOS Safari, where volume is read-only.
function useBackgroundMusic(src) {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const wantRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audio.addEventListener("play", () => setPlaying(true));
      audio.addEventListener("pause", () => setPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [src]);

  const fadeTo = useCallback((target, ms, done) => {
    const audio = getAudio();
    clearInterval(fadeRef.current);
    const from = audio.volume;
    const steps = Math.max(1, Math.round(ms / 50));
    let step = 0;
    fadeRef.current = setInterval(() => {
      step += 1;
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * (step / steps)));
      if (step >= steps) { clearInterval(fadeRef.current); done?.(); }
    }, 50);
  }, [getAudio]);

  const play = useCallback(async () => {
    wantRef.current = true;
    const audio = getAudio();
    try {
      await audio.play();
      fadeTo(MUSIC_VOLUME, 2500);
    } catch {
      const retry = () => { if (wantRef.current) play(); };
      document.addEventListener("pointerdown", retry, { once: true });
    }
  }, [getAudio, fadeTo]);

  const pause = useCallback(() => {
    wantRef.current = false;
    fadeTo(0, 600, () => audioRef.current?.pause());
  }, [fadeTo]);

  const toggle = useCallback(() => (wantRef.current ? pause() : play()), [play, pause]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else if (wantRef.current) audio.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearInterval(fadeRef.current);
      audioRef.current?.pause();
    };
  }, []);

  return { playing, play, toggle };
}

function useReveal(active) {
  useEffect(() => {
    if (!active) return;
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [active]);
}

function Mandala({ className }) {
  return <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth=".55">
      <circle r="97" /><circle r="92" strokeDasharray="1 3" />
      {Array.from({ length: 24 }, (_, i) => <path key={`a${i}`} d="M0-90C11-72 11-60 0-51C-11-60-11-72 0-90Z" transform={`rotate(${i * 15})`} />)}
      {Array.from({ length: 24 }, (_, i) => <circle key={`b${i}`} r="1.6" cy="-94" transform={`rotate(${i * 15 + 7.5})`} />)}
      <circle r="50" /><circle r="46" strokeDasharray="2 2" />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={`c${i}`} rx="4.5" ry="13" cy="-62" transform={`rotate(${i * 30 + 7.5})`} />)}
      {Array.from({ length: 16 }, (_, i) => <path key={`d${i}`} d="M0-44C8-33 8-26 0-20C-8-26-8-33 0-44Z" transform={`rotate(${i * 22.5})`} />)}
      <circle r="18" /><circle r="12" strokeDasharray="2 2" />
      {Array.from({ length: 8 }, (_, i) => <path key={`e${i}`} d="M0-18L4-9L0-4L-4-9Z" transform={`rotate(${i * 45})`} />)}
    </g>
  </svg>;
}

function GoldDivider({ glyph = "❖" }) {
  return <div className="gold-divider" aria-hidden="true"><span /><b>{glyph}</b><span /></div>;
}

function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return <div className={`section-heading reveal ${light ? "light" : ""}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    <GoldDivider />
    {subtitle && <p>{subtitle}</p>}
  </div>;
}

function Petals() {
  const petals = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    x: `${Math.round(Math.random() * 100)}%`,
    s: `${10 + Math.round(Math.random() * 10)}px`,
    d: `${13 + Math.random() * 10}s`,
    delay: `${-Math.random() * 20}s`,
    sw: `${2.5 + Math.random() * 2.5}s`,
    c: ["#c2183d", "#e8890c", "#f2b33d", "#9b5fd0", "#f7c6c9"][i % 5]
  })), []);
  return <div className="petals" aria-hidden="true">
    {petals.map((p, i) => <span key={i} className="petal" style={{ "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--sw": p.sw, "--c": p.c }}><i /></span>)}
  </div>;
}

// Scroll-linked: unrolls from the middle as the section enters view and rolls back up on the way out.
function RoyalScroll({ children }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "center 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 24, restDelta: 0.001 });
  const inset = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [50, 0]);
  const clipPath = useMotionTemplate`inset(${inset}% 0 ${inset}% 0)`;
  const rodTop = useMotionTemplate`${inset}%`;
  const contentOpacity = useTransform(progress, [0.45, 0.9], reduceMotion ? [1, 1] : [0, 1]);
  return <div className="royal-scroll" ref={ref}>
    <motion.div className="scroll-rod top" style={{ top: rodTop }} aria-hidden="true" />
    <motion.div className="scroll-paper" style={{ clipPath }}>
      <span className="paper-corner tl">❦</span><span className="paper-corner tr">❦</span>
      <span className="paper-corner bl">❦</span><span className="paper-corner br">❦</span>
      <motion.div className="scroll-content" style={{ opacity: contentOpacity }}>{children}</motion.div>
    </motion.div>
    <motion.div className="scroll-rod bottom" style={{ bottom: rodTop }} aria-hidden="true" />
  </div>;
}

function Gate({ onOpen, onDone }) {
  const [opening, setOpening] = useState(false);
  const open = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    setTimeout(onDone, 1750);
  };
  const doorEase = { duration: 1.35, delay: 0.35, ease: [0.7, 0, 0.2, 1] };
  return <div className="gate" role="dialog" aria-modal="true" aria-label="विवाह निमंत्रण">
    <motion.div className="gate-door left" animate={{ x: opening ? "-101%" : 0 }} transition={doorEase}>
      <Mandala className="door-mandala" />
    </motion.div>
    <motion.div className="gate-door right" animate={{ x: opening ? "101%" : 0 }} transition={doorEase}>
      <Mandala className="door-mandala" />
    </motion.div>
    <motion.div className="gate-content"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={opening ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
      transition={{ duration: opening ? 0.45 : 1.1, ease: [0.2, 0.7, 0.2, 1] }}>
      <div className="gate-ganesh">॥ श्री गणेशाय नमः ॥</div>
      <div className="gate-seal">
        <Mandala className="seal-mandala" />
        <span className="seal-mono foil">अ<i>♥</i>र</span>
      </div>
      <p className="gate-kicker">शुभ विवाह</p>
      <div className="gate-names foil">अभिषेक <span>♥</span> रैना</div>
      <p className="gate-date">07 · दिसंबर · 2026</p>
      <button className="gate-button" onClick={open} autoFocus><span>निमंत्रण खोलें</span></button>
      <small className="gate-hint"><Music2 size={13} /> मधुर संगीत के साथ</small>
    </motion.div>
  </div>;
}

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const diff = Math.max(0, weddingDate.getTime() - now);
  const units = [
    ["दिन", Math.floor(diff / 86400000)],
    ["घंटे", Math.floor((diff / 3600000) % 24)],
    ["मिनट", Math.floor((diff / 60000) % 60)],
    ["सेकंड", Math.floor((diff / 1000) % 60)]
  ];
  return <div className="countdown" aria-label="विवाह तक शेष समय">
    {units.map(([label, value]) => <div className="count-box" key={label}>
      <strong className="foil">{String(value).padStart(2, "0")}</strong><span>{label}</span>
    </div>)}
  </div>;
}

function App() {
  const [gateVisible, setGateVisible] = useState(true);
  const [opened, setOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const music = useBackgroundMusic(musicSrc);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  useReveal(opened);

  useEffect(() => {
    document.body.style.overflow = gateVisible ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [gateVisible]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openInvitation = () => { music.play(); setOpened(true); };

  const navItems = [
    ["#home", "आमंत्रण"], ["#couple", "वर-वधू"], ["#events", "कार्यक्रम"],
    ["#family", "परिवार"], ["#venue", "स्थान"]
  ];
  const closeMenu = () => setMenuOpen(false);

  const shareInvite = async () => {
    const shareData = { title: "अभिषेक ♥ रैना — शुभ विवाह", text: "सादर आमंत्रण — अभिषेक सिंह एवं रैना सिंह के शुभ विवाह में सपरिवार पधारें।", url: window.location.href };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch {}
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      alert("निमंत्रण लिंक कॉपी हो गया।");
    }
  };

  return <>
    <AnimatePresence>
      {gateVisible && <motion.div key="gate" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        <Gate onOpen={openInvitation} onDone={() => setGateVisible(false)} />
      </motion.div>}
    </AnimatePresence>

    {opened && <Petals />}
    <motion.div className="scroll-progress" style={{ scaleX }} />

    <header className={`topbar ${scrolled || menuOpen ? "scrolled" : ""}`}>
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">श्री</span>
        <span>शुभ विवाह<small>ABHISHEK ♥ RAINA</small></span>
      </a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map(([href, label]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="मेन्यू" aria-expanded={menuOpen}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>

    <main>
      <section className="hero" id="home">
        <Mandala className="hero-mandala" />
        <div className="hero-glow" />
        <div className="ladi ladi-1" /><div className="ladi ladi-2" /><div className="ladi ladi-3" /><div className="ladi ladi-4" />
        <motion.div className="hero-arch" variants={stagger} initial="hidden" animate={opened ? "show" : "hidden"}>
          <motion.div className="ganesh" variants={rise}>॥ श्री गणेशाय नमः ॥</motion.div>
          <motion.div className="hero-kicker" variants={rise}>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः</motion.div>
          <motion.div className="om-medallion" variants={rise}><span className="foil">ॐ</span></motion.div>
          <motion.p className="hero-invite" variants={rise}>स्नेही स्वजन<br />परमपिता परमात्मा की असीम अनुकम्पा से</motion.p>
          <motion.h1 className="foil" variants={rise}>अभिषेक <span className="ampersand">♥</span> रैना</motion.h1>
          <motion.div className="hero-subtitle" variants={rise}>के शुभ परिणय का स्नेहिल निमंत्रण</motion.div>
          <motion.div variants={rise}><GoldDivider glyph="❀" /></motion.div>
          <motion.div className="hero-date" variants={rise}>
            <span>सोमवार</span><strong className="foil">07</strong><span>दिसंबर 2026</span>
          </motion.div>
          <motion.p className="hero-blessing" variants={rise}>आपकी गरिमामयी उपस्थिति एवं शुभाशीष की अभिलाषा है।</motion.p>
          <motion.a href="#couple" className="scroll-cue" variants={rise}><span>आगे पधारें</span><ChevronDown size={17} /></motion.a>
        </motion.div>
      </section>

      <section className="blessing-strip">
        <div className="marquee">
          {Array.from({ length: 2 }, (_, k) => <div className="marquee-track" key={k} aria-hidden={k === 1}>
            <span>मंगलमय हो यह पावन बंधन</span><b>✦</b><span>शुभमस्तु • मंगलमस्तु</span><b>✦</b>
            <span>सात जन्मों का साथ</span><b>✦</b><span>मंगलमय हो यह पावन बंधन</span><b>✦</b>
            <span>शुभमस्तु • मंगलमस्तु</span><b>✦</b><span>सात जन्मों का साथ</span><b>✦</b>
          </div>)}
        </div>
      </section>

      <section className="couple-section section-pad paper" id="couple">
        <SectionHeading eyebrow="A Celebration of Love" title="शुभ परिणय" subtitle="दो परिवारों के स्नेह और आशीर्वाद से एक नए जीवन का शुभारंभ" />
        <div className="couple-grid">
          <motion.article className="person-card reveal" whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
            <div className="person-medallion"><Crown size={22} /><span>वर</span></div>
            <div className="person-label">चि०</div>
            <h3>अभिषेक सिंह</h3>
            <div className="thin-rule" />
            <p>सुपौत्र स्मृतिशेष<br /><b>शैलेन्द्र सिंह चौहान</b></p>
            <p>सुपुत्र<br /><b>श्री संजय सिंह चौहान</b></p>
            <div className="card-flower">❦</div>
          </motion.article>
          <div className="couple-heart reveal"><span className="foil">♥</span><small>सदा संग</small></div>
          <motion.article className="person-card reveal" whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
            <div className="person-medallion"><Flower2 size={22} /><span>वधू</span></div>
            <div className="person-label">आयु०</div>
            <h3>रैना सिंह</h3>
            <div className="thin-rule" />
            <p>सुपौत्री स्मृतिशेष<br /><b>श्री नवाब सिंह तोमर</b></p>
            <p>सुपुत्री<br /><b>श्री बलवीर सिंह तोमर</b></p>
            <p className="address-line">ग्राम — फिरोजपुर, हरगाँव, सीतापुर</p>
            <div className="card-flower">❦</div>
          </motion.article>
        </div>
        <div className="couple-quote reveal">“सात जन्मों का साथ, प्रेम और विश्वास का पावन वचन”</div>
      </section>

      <section className="countdown-section velvet">
        <Mandala className="section-mandala" />
        <div className="countdown-inner reveal">
          <span className="eyebrow">The Wedding Day</span>
          <h2>शुभ घड़ी का इंतज़ार</h2>
          <p>मंगल परिणय में अब शेष समय</p>
          <Countdown />
          <div className="countdown-date"><CalendarDays size={16} /> 07 दिसंबर 2026 · सोमवार</div>
        </div>
      </section>

      <section className="events-section section-pad paper" id="events">
        <SectionHeading eyebrow="Wedding Celebrations" title="मांगलिक कार्यक्रम" subtitle="आपका स्नेहिल सान्निध्य ही हमारे उत्सव की शोभा है" />
        <div className="timeline">
          {events.map((event, index) => <motion.article className={`event-card ${index % 2 ? "event-right" : ""}`} key={event.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay: index * 0.12, ease: [0.2, 0.7, 0.2, 1] }}>
            <div className="event-number foil">0{index + 1}</div>
            <div className="event-content">
              <span className="event-day">{event.day} · {event.date}</span>
              <h3>{event.title}</h3>
              <div className="event-time"><Clock3 size={15} />{event.time}</div>
              <p>{event.description}</p>
            </div>
            <div className="event-stamp"><Sparkles size={18} /><span>{event.icon}</span></div>
          </motion.article>)}
        </div>
      </section>

      <section className="poem-section velvet">
        <RoyalScroll>
          <span className="scroll-shri">॥ श्री ॥</span>
          <span className="eyebrow">बाल आग्रह</span>
          <h2>नन्हें-नन्हें पाँव हमारे</h2>
          <GoldDivider glyph="❦" />
          <p>नन्हें-नन्हें पाँव हमारे कैसे आज बुलाने को<br />मेले चाचू की शादी में भूल ना जाना आने को</p>
          <div className="poem-sign">— आर्य सिंह</div>
        </RoyalScroll>
      </section>

      <section className="family-section section-pad paper" id="family">
        <SectionHeading eyebrow="With Love & Blessings" title="स्नेहिल आमंत्रण" subtitle="आपका आगमन हमारे लिए सौभाग्य एवं हर्ष का विषय होगा" />
        <div className="invitation-note reveal">
          <span className="note-corner tl">❧</span><span className="note-corner tr">❧</span>
          <span className="note-corner bl">❧</span><span className="note-corner br">❧</span>
          <div className="note-top">॥ श्री गणेशाय नमः ॥</div>
          <p>की मांगलिक मधुर बेला पर सपरिवार पधारकर नवयुगल दम्पत्ति को अपने स्नेहिल आशीर्वाद से अभिसिंचित कर हमें अनुगृहीत करें।</p>
          <GoldDivider glyph="❦" />
          <h3>सादर आमंत्रित</h3>
          <p className="note-small">आपकी उपस्थिति ही हमारे लिए सबसे अनमोल उपहार है।</p>
        </div>
        <div className="family-grid">
          <div className="family-card reveal">
            <span className="family-icon"><Heart size={19} /></span>
            <span className="eyebrow">वर पक्ष</span>
            <h3>स्नेहाकांक्षी</h3>
            <p>बलवीर सिंह, वीरेन्द्र सिंह<br />श्यामलाल सिंह, राजेन्द्र प्रकाश सिंह<br />सर्वेश सिंह, राहुल सिंह, अक्षय सिंह<br />एवं समस्त चौहान परिवार व मित्रगण</p>
          </div>
          <div className="family-card reveal">
            <span className="family-icon"><Flower size={19} /></span>
            <span className="eyebrow">विशेष आमंत्रण</span>
            <h3>विनीत</h3>
            <p><b>लाखन सिंह चौहान</b><br />शंकरपुर बक्शोहिया, पो० परशेहानाथ<br />जिला सीतापुर</p>
            <p className="phone-line">
              <Phone size={14} />
              <a href="tel:+919839032412">9839032412</a> · <a href="tel:+918303824349">8303824349</a>
            </p>
          </div>
        </div>
      </section>

      <section className="venue-section section-pad paper alt" id="venue">
        <SectionHeading eyebrow="Location" title="कहाँ पहुँचना है" subtitle="शादी की जगह, पता और बारात का समय" />
        <div className="venue-card reveal">
          <div className="venue-emblem"><MapPin size={26} /></div>
          <span className="eyebrow">शादी की जगह</span>
          <h3>{venue.name}</h3>
          <p>{venue.address}</p>
          <GoldDivider />
          <div className="departure">
            <CalendarDays size={20} />
            <div><b>बारात निकलने का समय</b><span>सोमवार, 7 दिसंबर 2026 · शाम 5 बजे</span></div>
          </div>
          <div className="venue-actions">
            <a className="map-link" href={venue.openUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> गूगल मैप में देखें</a>
            <a className="map-link ghost" href={venue.directionsUrl} target="_blank" rel="noreferrer"><Navigation size={16} /> रास्ता देखें</a>
          </div>
          <p className="venue-footnote">जगह पते से ढूँढी गई है। निकलने से पहले एक बार फ़ोन करके पक्का कर लें।</p>
        </div>
      </section>

      <section className="final-section velvet">
        <Mandala className="section-mandala" />
        <div className="final-inner reveal">
          <div className="om-medallion big"><span className="foil">ॐ</span></div>
          <p className="final-kicker">शुभमस्तु • मंगलमस्तु</p>
          <h2>आप सपरिवार सादर आमंत्रित हैं</h2>
          <div className="final-names foil">अभिषेक <span>♥</span> रैना</div>
          <p className="final-date">07 — 08 दिसंबर 2026</p>
          <button className="gold-button" onClick={shareInvite}><Share2 size={16} /> निमंत्रण साझा करें</button>
        </div>
      </section>
    </main>

    <footer className="footer">
      <span>॥ श्री गणेशाय नमः ॥</span>
      <p>प्रेम, परंपरा और आशीर्वाद के साथ</p>
      <small>ABHISHEK ♥ RAINA · शुभ विवाह २०२६</small>
    </footer>

    {!gateVisible && <button className={`sound-dock ${music.playing ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.playing} aria-label={music.playing ? "संगीत बंद करें" : "संगीत चलाएं"}>
      {music.playing ? <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span> : <VolumeX size={16} />}
      <span className="sound-label">{music.playing ? "संगीत" : "मौन"}</span>
    </button>}
    {showTop && <button className="fab back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="ऊपर जाएं"><ArrowUp size={18} /></button>}
    {!gateVisible && <button className="fab floating-share" onClick={shareInvite} aria-label="निमंत्रण साझा करें"><Share2 size={17} /></button>}
  </>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
