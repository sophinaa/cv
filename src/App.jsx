import { useEffect, useRef, useState } from "react";
import { profile, marquee, jobs, highlights, skills, education, beyond } from "./data.js";

const navLinks = [
  ["#about", "About"],
  ["#work", "Experience"],
  ["#highlights", "Highlights"],
  ["#skills", "Skills"],
  ["#education", "Education"],
];

// Fades a section in the first time it scrolls into view
function Reveal({ as: Tag = "section", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} {...rest}>{children}</Tag>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <a className="logo" href="#top">Y<span>.</span>Y</a>
      <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="links" className={open ? "open" : ""}>
        {navLinks.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <a className="btn small" href="#contact" onClick={close}>Get in touch</a>
      </nav>
    </header>
  );
}

function Hero() {
  const [first, last] = profile.name.split(" ");
  return (
    <section className="hero">
      <div>
        <p className="kicker"><span className="dot" />{profile.status}</p>
        <h1>{first}<br />{last}<span className="red">.</span></h1>
        <p className="lede">{profile.intro}</p>
        <div className="cta">
          <a className="btn" href="#contact">Contact me</a>
          <a className="btn ghost" href="#work">See my experience</a>
        </div>
      </div>
      <figure className="portrait">
        {profile.photo
          ? <img src={profile.photo} alt={profile.name} />
          : <div className="mono">YY</div>}
        <figcaption><span>Based in</span><strong>{profile.location}</strong></figcaption>
        <div className="badge"><strong>1st</strong><span>NCR Atleos<br />Biz-a-Thon</span></div>
      </figure>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {items.map((m, i) => <span key={i} className="mq"><span>{m}</span><i /></span>)}
      </div>
    </div>
  );
}

function About() {
  return (
    <Reveal id="about" className="wrap split">
      <h2>About me</h2>
      <div>
        <p className="big">An analytical mind with a strong interest in <em>sustainability, compliance</em> and creating positive change in people’s lives.</p>
        <p>I’m competent in Excel-based data analysis, data visualisation and detailed research. I break down challenging problems into clear, practical solutions. In my most recent work I created a carbon calculation methodology from scratch within the framework of an incoming EU regulation. I’ve also won first place at the NCR Atleos Biz-a-Thon with a banking model for unbanked farmers. In my part time job I work as a supervisor leading frontline safety teams at world championship events.</p>
        <p>I’m looking to bring reliable, thoughtful support to an impact-focused team.</p>
      </div>
    </Reveal>
  );
}

function Experience() {
  return (
    <Reveal id="work" className="wrap">
      <h2>Experience</h2>
      <ol className="timeline">
        {jobs.map(j => (
          <li className="job" key={j.role}>
            <div><time>{j.when}</time></div>
            <div>
              <h3>{j.role}</h3>
              <span className="org">{j.org}</span>
              <p>{j.text}</p>
              {j.points && <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

function Highlights() {
  return (
    <Reveal id="highlights" className="band">
      <div className="wrap">
        <h2>Highlights</h2>
        <div className="cards">
          {highlights.map(h => (
            <article key={h.title} className={`card ${h.feature ? "feature" : ""}`}>
              <p className="tag">{h.tag}</p>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function Skills() {
  return (
    <Reveal id="skills" className="wrap">
      <h2>Key skills</h2>
      <div className="skills">
        {skills.map(([t, d]) => <div className="skill" key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </Reveal>
  );
}

function Education() {
  return (
    <Reveal id="education" className="wrap split">
      <h2>Education</h2>
      <ul className="edu">
        {education.map(e => (
          <li key={e.school}>
            <div>
              <strong>{e.school}</strong>
              {e.course.map(c => <span key={c}>{c}</span>)}
            </div>
            <time>{e.when}</time>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Beyond() {
  return (
    <Reveal className="wrap split">
      <h2>Beyond work</h2>
      <div className="beyond">
        {beyond.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </Reveal>
  );
}

function Contact() {
  return (
    <Reveal id="contact" className="contact">
      <div className="wrap">
        <h2>Let’s talk<span className="red">.</span></h2>
        <p className="lede">Open to internships, graduate schemes and projects in sustainability, compliance and economics. References available on request.</p>
        <div className="links">
          <a href={`mailto:${profile.email}`}><span>Email</span>{profile.email}</a>
          <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>{profile.linkedin}</a>
        </div>
      </div>
    </Reveal>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Highlights />
        <Skills />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
