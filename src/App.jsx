import { useEffect, useState } from 'react';
import { profile, stats, experience, projects, skills, education, certifications } from './data';
import InferenceDemo from './components/InferenceDemo';
import { GitHub, LinkedIn, Code, Mail, Arrow, Download, Copy } from './components/Icons';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const NAV = [
  ['work', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Stack'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="brand mono">
          <span className="brand__mark">ek</span>
          <span className="brand__path">~/elango</span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`}>
              <span className="mono nav__idx">0{i + 1}</span>
              {label}
            </a>
          ))}
          <a className="btn btn--sm" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <Download width={14} height={14} />
          </a>
        </nav>
        <button className="nav__toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function SectionHead({ idx, kicker, title, sub }) {
  return (
    <div className="shead reveal">
      <div className="mono shead__kicker">
        <span>{idx}</span> {kicker}
      </div>
      <h2 className="shead__title">{title}</h2>
      {sub && <p className="shead__sub">{sub}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid" aria-hidden />
      <div className="wrap hero__inner">
        <div className="hero__copy">
          <div className="status mono reveal">
            <span className="dot dot--live" /> {profile.status}
          </div>
          <h1 className="hero__title reveal">
            {profile.name}
            <span className="hero__role">{profile.role}</span>
          </h1>
          <p className="hero__headline reveal">{profile.headline}</p>
          <p className="hero__summary reveal">{profile.summary}</p>
          <div className="hero__cta reveal">
            <a className="btn" href="#projects">See the work <Arrow width={16} height={16} /></a>
            <a className="btn btn--ghost" href={profile.resume} target="_blank" rel="noreferrer">
              Download résumé <Download width={16} height={16} />
            </a>
          </div>
          <div className="socials reveal">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /> github</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /> linkedin</a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Code /> leetcode</a>
          </div>
        </div>
        <div className="hero__demo reveal">
          <InferenceDemo />
        </div>
      </div>
      <div className="wrap">
        <div className="stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat__v">{s.value}</div>
              <div className="stat__l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead idx="01" kicker="training_log" title="Experience" sub="Where the models met real data." />
        <ol className="timeline">
          {experience.map((e, i) => (
            <li key={e.company} className={`tl reveal ${e.current ? 'tl--current' : ''}`}>
              <div className="tl__meta mono">
                <span className="tl__epoch">epoch {String(experience.length - i).padStart(2, '0')}</span>
                <span>{e.period}</span>
                <span className="tl__place">{e.place}</span>
              </div>
              <div className="tl__body">
                <h3>
                  {e.role} <span className="tl__at">@ {e.company}</span>
                </h3>
                <ul>
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="chips">
                  {e.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }) {
  return (
    <article className={`proj card reveal ${p.featured ? 'proj--featured' : ''}`}>
      <div className="proj__top mono">
        <span>model_card / {String(i + 1).padStart(2, '0')}</span>
        <span className="proj__kind">{p.kind}</span>
      </div>
      <h3 className="proj__name">{p.name}</h3>
      <p className="proj__tagline">{p.tagline}</p>
      <p className="proj__desc">{p.description}</p>
      <div className="proj__metrics">
        {p.metrics.map((m) => (
          <div key={m.k} className="metric">
            <span className="mono metric__k">{m.k}</span>
            <span className="metric__v">{m.v}</span>
          </div>
        ))}
      </div>
      <ul className="proj__hl">
        {p.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <div className="proj__foot">
        <div className="chips">
          {p.stack.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <div className="proj__links">
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer"><GitHub width={16} height={16} /> code</a>}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer"><Arrow width={16} height={16} /> live</a>}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="wrap">
        <SectionHead idx="02" kicker="model_registry" title="Selected projects" sub="Agents, predictive ML, computer vision — each shipped beyond a notebook." />
        <div className="projects">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead idx="03" kicker="requirements.txt" title="Stack" sub="From feature engineering to a served endpoint." />
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skill reveal">
              <h3 className="mono">{g.group}</h3>
              <div className="chips">
                {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section section--alt">
      <div className="wrap">
        <SectionHead idx="04" kicker="pretraining" title="Education & certifications" />
        <div className="edu">
          <div className="card edu__main reveal">
            <div className="mono edu__period">{education.period}</div>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <div className="edu__score">{education.score}</div>
          </div>
          <ul className="certs reveal">
            {certifications.map((c) => {
              const inner = (
                <>
                  <span>{c.name}</span>
                  <span className="mono certs__by">{c.by}</span>
                </>
              );
              return (
                <li key={c.name}>
                  {c.url ? <a href={c.url} target="_blank" rel="noreferrer">{inner}<Arrow width={14} height={14} /></a> : <div>{inner}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionHead idx="05" kicker="predict(next_step)" title="Let's build something that ships." sub={profile.openTo + '. Happy to talk about ML roles, internships or interesting problems.'} />
        <div className="contact__row reveal">
          <a className="contact__email" href={`mailto:${profile.email}`}>
            <Mail width={22} height={22} /> {profile.email}
          </a>
          <button className="btn btn--ghost btn--sm" onClick={copy}>
            <Copy width={14} height={14} /> {copied ? 'copied' : 'copy'}
          </button>
        </div>
        <div className="contact__meta mono reveal">
          <span>{profile.location}</span>
          <span>{profile.phone}</span>
        </div>
        <div className="socials socials--lg reveal">
          <a href={profile.links.github} target="_blank" rel="noreferrer"><GitHub /> github.com/elan026</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><LinkedIn /> in/elango-kandhasamy</a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer"><Code /> leetcode/elan026</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap mono footer__inner">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>built with React + Vite</span>
        </div>
      </footer>
    </>
  );
}
