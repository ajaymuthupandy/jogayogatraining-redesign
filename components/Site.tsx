"use client";

import Image from "next/image";
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const whatsapp = "https://wa.me/6281229875331?text=Hello%20Joga%20Yoga%2C%20I%27d%20like%20to%20apply%20for%20teacher%20training.";

const programs = [
  {
    hours: "100",
    title: "100 hour yoga teacher training",
    duration: "12 nights in Canggu, Bali",
    next: "Next training: 4–14 January 2027",
    image: "/images/about.webp",
    text: "A focused foundation in practice, teaching and yogic living.",
    includes: ["Vegan breakfast & lunch", "Yoga Alliance certification", "Books, resources & massage", "Airport pickup & student portal"],
  },
  {
    hours: "200",
    title: "200 hour yoga teacher training",
    duration: "21 days in Canggu, Bali",
    next: "Next training: 4–25 January 2027",
    image: "/images/community.webp",
    text: "Build the confidence and practical skills to teach worldwide.",
    includes: ["22 nights accommodation", "Experienced accredited teachers", "Meals, books & yoga journal", "Water temple excursion & recovery"],
  },
  {
    hours: "300",
    title: "300 hour yoga teacher training",
    duration: "Advanced studies in Canggu, Bali",
    next: "Ask us for upcoming dates",
    image: "/images/practice.webp",
    text: "Refine your teaching, philosophy and personal practice.",
    includes: ["Advanced teaching practice", "Yoga philosophy & anatomy", "Personalised teacher guidance", "International certification"],
  },
];

const curriculum = [
  { title: "Techniques, training & practice", text: "Asana, pranayama, meditation, alignment and safe, confident practice." },
  { title: "Teaching methodology", text: "Sequencing, cueing, observation, adjustments and inclusive classes." },
  { title: "Anatomy & physiology", text: "Functional movement, body systems and injury-aware teaching." },
  { title: "Philosophy, lifestyle & ethics", text: "Traditional yoga wisdom translated into modern life and teaching." },
  { title: "Teaching practicum", text: "Lead real classes with individual feedback from senior teachers." },
];

const teachers = [
  { name: "Joseph", role: "Founder & lead yoga teacher", image: "/images/joseph.webp" },
  { name: "Nitish", role: "Lead yoga & anatomy teacher", image: "/images/nitish.webp" },
  { name: "Dada", role: "Yoga philosophy & meditation", image: "/images/dada.webp" },
  { name: "Marion", role: "All levels Vinyasa teacher", image: "/images/marion.webp" },
  { name: "Chloe", role: "Hatha & Vinyasa teacher", image: "/images/chloe.webp" },
  { name: "Gus Wira", role: "Sound healing & breathwork", image: "/images/gus.webp" },
];

const pricing = [
  { name: "Non-accommodation", price: "€1,650", old: "€2,350", idr: "IDR 34 Mio", image: "/images/practice.webp", features: ["Full 200 hour training", "Vegan breakfast & lunch", "Certificate, books & resources", "Massage and student portal"] },
  { name: "Dorm room", price: "€1,799", old: "€2,600", idr: "IDR 37 Mio", image: "/images/room-dorm.webp", features: ["22 nights accommodation", "AC, hot water & Wi-Fi", "Lush garden and pool", "Meals and full training"] },
  { name: "Premium private", price: "€2,599", old: "€3,750", idr: "IDR 53 Mio", image: "/images/room-private.webp", features: ["22 nights private stay", "King-sized bed", "Garden, pool & full training", "Meals, books & massage"] },
];

const experiences = [
  { name: "Sacred Bali", image: "/images/temple.webp", text: "Opening ceremonies and melukat water purification in Ubud." },
  { name: "Community", image: "/images/food-large.webp", text: "A like-minded holistic community and lifelong connections." },
  { name: "Canggu living", image: "/images/location-alt.webp", text: "A green shala, vegan cafe and pool, five minutes from the beach." },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={direction === "left" ? "flip" : ""}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function Check() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>;
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [program, setProgram] = useState(1);
  const [topic, setTopic] = useState(0);
  const [teacher, setTeacher] = useState(0);
  const [teacherHoverPaused, setTeacherHoverPaused] = useState(false);
  const [teachersInView, setTeachersInView] = useState(false);
  const [room, setRoom] = useState(1);
  const [experience, setExperience] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const teacherSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
    }, { threshold: 0.15 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = teacherSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setTeachersInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || teacherHoverPaused || !teachersInView) return;
    const autoplay = window.setInterval(() => setTeacher((current) => (current + 1) % teachers.length), 4500);
    return () => window.clearInterval(autoplay);
  }, [reducedMotion, teacherHoverPaused, teachersInView]);

  useEffect(() => {
    const section = teacherSectionRef.current;
    if (!section || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out", immediateRender: false },
        onStart: () => section.classList.add("gsap-enter"),
        onComplete: () => section.classList.remove("gsap-enter"),
      });
      timeline
        .from(".teachers .section-heading > *", { y: 28, opacity: 0, duration: 0.4, stagger: 0.06, clearProps: "transform,opacity" })
        .from(".teacher-card", { y: 70, rotationX: 18, opacity: 0, duration: 0.5, stagger: { each: 0.04, from: "center" }, clearProps: "transform,opacity" }, "-=0.25")
        .from(".teacher-dots", { y: 10, opacity: 0, duration: 0.25, clearProps: "transform,opacity" }, "-=0.35");
      ScrollTrigger.create({ trigger: section, start: "top 78%", once: true, onEnter: () => timeline.play() });
    }, section);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      section.classList.remove("gsap-enter");
      context.revert();
      window.removeEventListener("load", refresh);
    };
  }, [reducedMotion]);

  const tilt = (event: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 900) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `perspective(1200px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg)`;
  };

  const resetTilt = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  const moveTeacher = (step: number) => setTeacher((current) => (current + step + teachers.length) % teachers.length);
  const teacherKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); moveTeacher(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); moveTeacher(-1); }
  };
  const activeProgram = programs[program];
  const activeRoom = pricing[room];

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Joga Yoga, I'm ${data.get("name")}. I'm interested in the ${data.get("course")} training. My email is ${data.get("email")}.`;
    setSubmitted(true);
    window.open(`https://wa.me/6281229875331?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Joga Yoga home">
          <Image src="/images/logo.webp" width={58} height={58} priority alt="Joga Yoga" />
          <span>Joga Yoga<span>Training · Bali</span></span>
        </a>
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#programs" onClick={closeMenu}>Training</a>
          <a href="#curriculum" onClick={closeMenu}>Curriculum</a>
          <a href="#teachers" onClick={closeMenu}>Teachers</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="button small mobile-apply" href={whatsapp} target="_blank" rel="noreferrer">Apply now <Arrow /></a>
        </nav>
        <a className="button small desktop-apply" href={whatsapp} target="_blank" rel="noreferrer">Apply now <Arrow /></a>
        <button className={menuOpen ? "menu-toggle active" : "menu-toggle"} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </header>

      <main>
        <section id="home" className="section hero">
          <div className="hero-orbit" aria-hidden="true"><span>ॐ</span></div>
          <div className="section-inner hero-grid">
            <div className="hero-copy">
              <h1>Find your voice.<br /><em>Teach from within.</em></h1>
              <p>Yoga Alliance certified teacher training in Canggu, Bali.</p>
              <div className="hero-actions">
                <a className="button" href="#programs">Explore training <Arrow /></a>
                <a className="text-link" href="#contact">Book a free call <Arrow /></a>
              </div>
              <div className="hero-proof">
                <div className="proof-faces">
                  {teachers.slice(0, 3).map((item) => <Image key={item.name} src={item.image} width={44} height={44} alt="" />)}
                </div>
                <span>2,000+ graduates<br /><strong>Teaching worldwide since 2017</strong></span>
              </div>
            </div>
            <div className="hero-visual tilt" ref={heroRef} onPointerMove={tilt} onPointerLeave={resetTilt}>
              {reducedMotion ? <Image className="hero-poster" src="/images/hero.webp" fill sizes="(max-width: 900px) 100vw, 55vw" alt="Joga Yoga teacher training community in Bali" /> : <video autoPlay muted loop playsInline preload="metadata" poster="/images/hero.webp" disablePictureInPicture disableRemotePlayback aria-label="Joga Yoga teacher training community in Bali" tabIndex={-1}>
                <source src="/video/joga-yoga.mp4" type="video/mp4" />
              </video>}
              <div className="hero-seal"><span>Yoga Alliance</span><strong>Certified<br />training</strong></div>
            </div>
          </div>
          <div className="hero-bottom"><span>Canggu, Bali</span><span>Internationally recognised certification</span></div>
        </section>

        <section id="about" className="section about">
          <div className="section-inner about-grid reveal">
            <div className="about-photo photo-frame">
              <Image src="/images/about.webp" fill sizes="(max-width: 800px) 100vw, 52vw" alt="Joga Yoga graduates celebrating their certification" />
              <div className="cert-badge"><strong>Yoga<br />Alliance</strong><span>Certified school</span></div>
            </div>
            <div className="about-copy">
              <h2>A training that changes<br /><em>how you live and teach.</em></h2>
              <p>Deepen your practice in a green Canggu shala guided by experienced, accredited teachers.</p>
              <div className="about-points">
                <div><strong>Practical skills</strong><span>Teach with confidence, not just theory.</span></div>
                <div><strong>Global community</strong><span>Lifetime connection with like-minded students.</span></div>
                <div><strong>Personal journey</strong><span>Space for growth, self-discovery and nature.</span></div>
              </div>
              <a className="text-link" href="#curriculum">Discover the curriculum <Arrow /></a>
            </div>
          </div>
        </section>

        <section id="programs" className="section programs">
          <div className="section-inner reveal">
            <div className="section-heading inline-heading">
              <h2>Choose your <em>training path.</em></h2>
              <div className="program-tabs" role="tablist" aria-label="Training hours">
                {programs.map((item, index) => <button key={item.hours} role="tab" aria-selected={program === index} className={program === index ? "active" : ""} onClick={() => setProgram(index)}>{item.hours} hours</button>)}
              </div>
            </div>
            <div className="program-stage" key={activeProgram.hours}>
              <div className="program-image">
                <Image src={activeProgram.image} fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" alt={`${activeProgram.hours} hour training at Joga Yoga`} />
              </div>
              <div className="program-info">
                <h3>{activeProgram.title}</h3>
                <p>{activeProgram.text}</p>
                <div className="program-meta"><span>{activeProgram.duration}</span><strong>{activeProgram.next}</strong></div>
                <ul className="check-grid">{activeProgram.includes.map((item) => <li key={item}><Check />{item}</li>)}</ul>
                <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Reserve your spot <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="curriculum" className="section curriculum">
          <div className="section-inner curriculum-grid reveal">
            <div className="curriculum-title">
              <h2>Learn the practice.<br /><em>Become the teacher.</em></h2>
              <div className="curriculum-image photo-frame"><Image src="/images/location-alt.webp" fill unoptimized sizes="(max-width: 800px) 100vw, 40vw" alt="Joga Yoga graduates celebrating in the Canggu shala" /></div>
            </div>
            <div className="accordion">
              {curriculum.map((item, index) => (
                <div className={topic === index ? "accordion-item active" : "accordion-item"} key={item.title}>
                  <button aria-expanded={topic === index} onClick={() => setTopic(topic === index ? -1 : index)}><span>{item.title}</span><b>{topic === index ? "−" : "+"}</b></button>
                  <div className="accordion-content"><p>{item.text}</p></div>
                </div>
              ))}
              <div className="course-facts"><span>Maximum 20 students</span><span>Taught in English</span><span>Hybrid option available</span></div>
            </div>
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-inner experience-grid reveal">
            <div className="experience-copy">
              <h2>More than a course.<br /><em>A Bali experience.</em></h2>
              <p>{experiences[experience].text}</p>
              <div className="experience-list" role="tablist" aria-label="Bali experiences">
                {experiences.map((item, index) => <button role="tab" aria-selected={experience === index} className={experience === index ? "active" : ""} onClick={() => setExperience(index)} key={item.name}><span>{item.name}</span><Arrow /></button>)}
              </div>
            </div>
            <div className="experience-visual tilt" onPointerMove={tilt} onPointerLeave={resetTilt}>
              {experiences.map((item, index) => <Image key={item.name} className={experience === index ? "active" : ""} src={item.image} fill unoptimized sizes="(max-width: 800px) 100vw, 58vw" alt={item.name} />)}
              <div className="experience-caption"><span>{experiences[experience].name}</span><strong>Included in your training</strong></div>
            </div>
          </div>
        </section>

        <section id="teachers" ref={teacherSectionRef} className={`section teachers ${teacherHoverPaused || !teachersInView || reducedMotion ? "is-paused" : ""}`} onKeyDown={teacherKeys} onFocusCapture={() => setTeacherHoverPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setTeacherHoverPaused(false); }}>
          <div className="section-inner reveal">
            <div className="section-heading inline-heading">
              <h2>Meet the people<br /><em>beside your practice.</em></h2>
            </div>
            <div className="teacher-stage" role="group" aria-roledescription="carousel" aria-label="Joga Yoga teachers" onPointerEnter={() => setTeacherHoverPaused(true)} onPointerLeave={() => setTeacherHoverPaused(false)}>
              {teachers.map((item, index) => {
                const offset = (index - teacher + teachers.length) % teachers.length;
                return <button key={item.name} className={`teacher-card pos-${offset}`} onClick={() => setTeacher(index)} aria-label={`View ${item.name}`} aria-pressed={teacher === index}>
                  <span className="teacher-photo"><Image src={item.image} fill sizes="320px" alt={item.name} /></span>
                  <span className="teacher-info"><strong>{item.name}</strong><small>{item.role}</small></span>
                </button>;
              })}
            </div>
            <div className="teacher-dots">{teachers.map((item, index) => <button className={teacher === index ? "active" : ""} key={item.name} onClick={() => setTeacher(index)} aria-label={`Show ${item.name}`} aria-pressed={teacher === index} />)}</div>
          </div>
        </section>

        <section id="pricing" className="section pricing">
          <div className="section-inner pricing-grid reveal">
            <div className="pricing-photos">
              <div className="pricing-photo">
                <Image src={activeRoom.image} fill unoptimized sizes="(max-width: 800px) 100vw, 38vw" alt={`${activeRoom.name} option`} />
                <span>Special discounted price</span>
              </div>
              <div className="pricing-detail-photo"><Image src="/images/location-alt.webp" fill sizes="(max-width: 800px) 100vw, 38vw" alt="Joga Yoga graduates in the Canggu shala" /></div>
            </div>
            <div className="pricing-copy">
              <h2>Your place in Bali.<br /><em>Made simple.</em></h2>
              <div className="room-tabs" role="tablist" aria-label="Accommodation options">
                {pricing.map((item, index) => <button role="tab" aria-selected={room === index} className={room === index ? "active" : ""} key={item.name} onClick={() => setRoom(index)}>{item.name}</button>)}
              </div>
              <div className="price-line"><strong>{activeRoom.price}</strong><s>{activeRoom.old}</s><span>{activeRoom.idr}</span></div>
              <ul className="price-features">{activeRoom.features.map((item) => <li key={item}><Check />{item}</li>)}</ul>
              <p className="deposit">A IDR 7 million (€355) deposit secures your place.</p>
              <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Book your spot <Arrow /></a>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-inner contact-grid reveal">
            <div className="contact-copy">
              <h2>Your next chapter<br /><em>starts here.</em></h2>
              <p>Questions about training, dates or accommodation? Talk directly with our team.</p>
              <div className="contact-links">
                <a href="mailto:info@jogayogatraining.com">info@jogayogatraining.com</a>
                <a href="tel:+6281229875331">+62 812 2987 5331</a>
                <a href="https://maps.google.com/?q=Jl.+Pantai+Batu+Bolong+Canggu+Bali" target="_blank" rel="noreferrer">Jl. Pantai Batu Bolong, Canggu, Bali</a>
              </div>
            </div>
            <form className="enquiry" onSubmit={submitEnquiry}>
              <div className="enquiry-intro"><Image src="/images/logo.webp" width={58} height={58} alt="" /><div><strong>Let’s plan your training</strong><span>Personal guidance from our Canggu team.</span></div></div>
              <div className="form-row"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@email.com" /></label></div>
              <label>Training<select name="course" defaultValue="200 hour"><option>100 hour</option><option>200 hour</option><option>300 hour</option><option>Free consultation</option></select></label>
              <button className="button" type="submit">Start a conversation <Arrow /></button>
              {submitted && <p className="form-success" role="status">WhatsApp opened with your enquiry.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home"><Image src="/images/logo.webp" width={62} height={62} alt="Joga Yoga" /><span>Joga Yoga<span>Training · Bali</span></span></a>
          <nav aria-label="Footer navigation"><a href="#programs">Teacher training</a><a href="#teachers">Teachers</a><a href="#experience">Bali experience</a><a href="#pricing">Pricing</a></nav>
          <a className="text-link light" href="#contact">Let’s talk <Arrow /></a>
        </div>
        <div className="footer-bottom"><span>© 2026 Joga Yoga Training</span><span>Yoga Alliance certified · Canggu, Bali</span><div><a href="https://www.instagram.com/jogayogatraining/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/jogayogateacher/" target="_blank" rel="noreferrer">Facebook</a></div></div>
      </footer>
    </>
  );
}
