import { useEffect, useState } from 'react';
import { profile, stats, skills, experience, education, certifications, projects, services } from './data';
import Icon from './components/Icons';

const NAV = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['portfolio', 'Portfolio'],
  ['services', 'Services'],
  ['contact', 'Contact'],
];

/* ───────── hooks ───────── */
function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const on = () => {
      const y = window.scrollY + 120;
      let cur = 'home';
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return active;
}

function useTheme() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });
  useEffect(() => {
    document.body.classList.toggle('dark-theme', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);
  return [dark, setDark];
}

function useScrolled(px) {
  const [s, setS] = useState(false);
  useEffect(() => {
    const on = () => setS(window.scrollY > px);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [px]);
  return s;
}

/* ───────── pieces ───────── */
function Header() {
  const active = useActiveSection();
  const [dark, setDark] = useTheme();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(60);
  return (
    <header className={`header ${scrolled ? 'scroll-header' : ''}`}>
      <nav className="nav container">
        <a href="#home" className="nav__logo"><span className="nav__logo-dot" />{profile.name}</a>
        <div className={`nav__menu ${open ? 'show-menu' : ''}`}>
          <ul className="nav__list">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={`nav__link ${active === id ? 'active-link' : ''}`} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <button className="nav__close" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" /></button>
        </div>
        <div className="nav__btns">
          <button className="change-theme" onClick={() => setDark((d) => !d)} aria-label="Toggle theme">
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button className="nav__toggle" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
        </div>
      </nav>
    </header>
  );
}

function Photo({ className, num }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <img src={num === 2 ? profile.photo2 : profile.photo1} alt={profile.fullName} className={className} onError={() => setOk(false)} />
  ) : (
    <div className={`${className} photo-fallback`}>EK</div>
  );
}

function SectionTitle({ title, sub }) {
  return (
    <>
      <h2 className="section__title">{title}</h2>
      <span className="section__subtitle">{sub}</span>
    </>
  );
}

function Home() {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <div className="home__content grid">
          <div className="home__social">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="home__social-icon" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="home__social-icon" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="home__social-icon" aria-label="LeetCode"><Icon name="code" /></a>
          </div>

          <div className="home__img">
            <div className="home__blob">
              <Photo className="home__blob-img" num={1} />
            </div>
          </div>

          <div className="home__data">
            <h1 className="home__title">Hi, I'm {profile.name}</h1>
            <h3 className="home__subtitle">{profile.title}</h3>
            <p className="home__description">{profile.keywords}</p>
            <div className="home__btns">
              <a href="#contact" className="button button--flex">Contact Me <Icon name="send" width={18} height={18} /></a>
              <a href="#portfolio" className="button button--white button--flex">View Projects</a>
            </div>
          </div>
        </div>

        <div className="home__scroll">
          <a href="#about" className="home__scroll-button button--flex">
            <Icon name="mouse" className="home__scroll-mouse" width={26} height={26} />
            <span className="home__scroll-name">Scroll down</span>
            <Icon name="down" width={16} height={16} className="home__scroll-arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <SectionTitle title="About Me" sub="My introduction" />
      <div className="about__container container grid">
        <Photo className="about__img" num={2} />
        <div className="about__data">
          <p className="about__description">{profile.about}</p>
          <div className="about__info">
            {stats.map((s) => (
              <div key={s.label}>
                <span className="about__info-title">{s.value}</span>
                <span className="about__info-name">{s.label.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</span>
              </div>
            ))}
          </div>
          <div className="about__buttons">
            <a download href={profile.resume} className="button button--flex">Download Résumé <Icon name="download" width={18} height={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [open, setOpen] = useState(0);
  const half = Math.ceil(skills.length / 2);
  const cols = [skills.slice(0, half), skills.slice(half)];
  return (
    <section className="skills section" id="skills">
      <SectionTitle title="Skills" sub="My technical toolkit" />
      <div className="skills__container container grid">
        {cols.map((col, ci) => (
          <div key={ci}>
            {col.map((g, gi) => {
              const idx = ci * half + gi;
              const isOpen = open === idx;
              return (
                <div key={g.group} className={`skills__content ${isOpen ? 'skills__open' : 'skills__close'}`}>
                  <button className="skills__header" onClick={() => setOpen(isOpen ? -1 : idx)}>
                    <Icon name={g.icon} className="skills__icon" width={28} height={28} />
                    <div>
                      <h1 className="skills__title">{g.group}</h1>
                      <span className="skills__subtitle">{g.note}</span>
                    </div>
                    <Icon name="down" className="skills__arrow" />
                  </button>
                  <div className="skills__list grid">
                    {g.items.map(([name, pct]) => (
                      <div key={name} className="skills__data">
                        <div className="skills__titles">
                          <h3 className="skills__name">{name}</h3>
                          <span className="skills__number">{pct}%</span>
                        </div>
                        <div className="skills__bar">
                          <span className="skills__percentage" style={{ width: isOpen ? `${pct}%` : 0 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience section" id="experience">
      <SectionTitle title="Experience" sub="Where I've applied ML in industry" />
      <div className="container">
        {experience.map((e) => (
          <div key={e.company} className="exp">
            <div className="exp__head">
              <h3 className="exp__company">{e.company}</h3>
              <span className="exp__role">{e.role} • {e.period} • {e.place}</span>
              {e.summary && <p className="exp__summary">{e.summary}</p>}
            </div>
            <div className="exp__grid">
              {e.projects.map((p) => (
                <div key={p.title} className="exp__card">
                  <h4 className="exp__card-title"><Icon name={p.icon} className="exp__card-icon" /> {p.title}</h4>
                  <p className="exp__card-text">{p.text}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const [tab, setTab] = useState('academic');
  const items = tab === 'academic' ? education : certifications;
  return (
    <section className="qualification section" id="education">
      <SectionTitle title="Education" sub="My academic journey & certifications" />
      <div className="qualification__container container">
        <div className="qualification__tabs">
          <button className={`qualification__button button--flex ${tab === 'academic' ? 'qualification__active' : ''}`} onClick={() => setTab('academic')}>
            <Icon name="grad" className="qualification__icon" /> Academic
          </button>
          <button className={`qualification__button button--flex ${tab === 'certs' ? 'qualification__active' : ''}`} onClick={() => setTab('certs')}>
            <Icon name="award" className="qualification__icon" /> Certifications
          </button>
        </div>
        <div className="qualification__sections">
          {items.map((it, i) => {
            const body = (
              <div>
                <h3 className="qualification__title">{it.title}</h3>
                <span className="qualification__subtitle">{it.place}</span>
                {it.period && <div className="qualification__calendar">{it.period}</div>}
                {it.note && <div className="qualification__note">{it.note}</div>}
                {it.url && <a className="qualification__link" href={it.url} target="_blank" rel="noreferrer">View certificate <Icon name="ext" width={14} height={14} /></a>}
              </div>
            );
            const marker = (
              <div>
                <span className="qualification__rounder" />
                {i < items.length - 1 && <span className="qualification__line" />}
              </div>
            );
            return (
              <div key={it.title} className="qualification__data">
                {i % 2 === 0 ? <>{body}{marker}<div /></> : <><div />{marker}{body}</>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [i, setI] = useState(0);
  const n = projects.length;
  const go = (d) => setI((x) => (x + d + n) % n);
  return (
    <section className="portfolio section" id="portfolio">
      <SectionTitle title="Portfolio" sub="Most recent work" />
      <div className="portfolio__container container">
        <div className="portfolio__viewport">
          <div className="portfolio__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {projects.map((p, k) => (
              <div key={p.title} className="portfolio__content grid" aria-hidden={k !== i}>
                {p.image ? (
                  <img src={p.image} alt={p.title} className="portfolio__img" />
                ) : (
                  <div className="portfolio__img portfolio__cover"><span>{p.cover}</span></div>
                )}
                <div className="portfolio__data">
                  <h3 className="portfolio__title">{p.title}</h3>
                  <p className="portfolio__description">{p.text}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <div className="portfolio__btns">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="button button--flex button--small portfolio__button" tabIndex={k === i ? 0 : -1}>Live Demo <Icon name="arrow" width={16} height={16} /></a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="button button--white button--flex button--small" tabIndex={k === i ? 0 : -1}>Code <Icon name="github" width={16} height={16} /></a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="swiper-button swiper-button-prev" onClick={() => go(-1)} aria-label="Previous project"><Icon name="left" width={30} height={30} /></button>
        <button className="swiper-button swiper-button-next" onClick={() => go(1)} aria-label="Next project"><Icon name="right" width={30} height={30} /></button>
        <div className="swiper-pagination">
          {projects.map((p, k) => (
            <button key={p.title} className={`swiper-bullet ${k === i ? 'is-active' : ''}`} onClick={() => setI(k)} aria-label={`Show ${p.title}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [modal, setModal] = useState(-1);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setModal(-1);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <section className="services section" id="services">
      <SectionTitle title="Services" sub="What I can build for you" />
      <div className="services__container container grid">
        {services.map((s, i) => (
          <div key={s.title} className="services__content">
            <div>
              <Icon name={s.icon} className="services__icon" width={32} height={32} />
              <h3 className="services__title">{s.title.split('\n').map((l, k) => <span key={k}>{l}<br /></span>)}</h3>
            </div>
            <button className="button button--flex button--small button--link services__button" onClick={() => setModal(i)}>
              View More <Icon name="arrow" width={16} height={16} />
            </button>
            <div className={`services__modal ${modal === i ? 'active-modal' : ''}`} onClick={(e) => e.target === e.currentTarget && setModal(-1)}>
              <div className="services__modal-content">
                <h4 className="services__modal-title">{s.title.replace('\n', ' ')}</h4>
                <button className="services__modal-close" onClick={() => setModal(-1)} aria-label="Close"><Icon name="close" /></button>
                <ul className="services__modal-services grid">
                  {s.points.map((pt) => (
                    <li key={pt} className="services__modal-service"><Icon name="check" className="services__modal-icon" width={18} height={18} /><p>{pt}</p></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section className="contact section" id="contact">
      <SectionTitle title="Contact Me" sub="Get in touch" />
      <div className="contact__container container grid">
        <div>
          <a className="contact__information" href={`mailto:${profile.email}`}>
            <Icon name="mail" className="contact__icon" />
            <div><h3 className="contact__title">Email</h3><span className="contact__subtitle">{profile.email}</span></div>
          </a>
          <a className="contact__information" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <Icon name="phone" className="contact__icon" />
            <div><h3 className="contact__title">Call Me</h3><span className="contact__subtitle">{profile.phone}</span></div>
          </a>
          <div className="contact__information">
            <Icon name="pin" className="contact__icon" />
            <div><h3 className="contact__title">Location</h3><span className="contact__subtitle">{profile.location}</span></div>
          </div>
        </div>
        <form className="contact__form grid" onSubmit={submit}>
          <div className="contact__inputs grid">
            <div className="contact__content">
              <label className="contact__label" htmlFor="c-name">Name</label>
              <input id="c-name" className="contact__input" required value={form.name} onChange={set('name')} />
            </div>
            <div className="contact__content">
              <label className="contact__label" htmlFor="c-email">Email</label>
              <input id="c-email" type="email" className="contact__input" required value={form.email} onChange={set('email')} />
            </div>
          </div>
          <div className="contact__content">
            <label className="contact__label" htmlFor="c-subj">Subject</label>
            <input id="c-subj" className="contact__input" value={form.subject} onChange={set('subject')} />
          </div>
          <div className="contact__content">
            <label className="contact__label" htmlFor="c-msg">Message</label>
            <textarea id="c-msg" rows="6" className="contact__input" required value={form.message} onChange={set('message')} />
          </div>
          <div>
            <button type="submit" className="button button--flex">Send Message <Icon name="send" width={18} height={18} /></button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bg">
        <div className="footer__container container grid">
          <div>
            <h1 className="footer__title">{profile.fullName}</h1>
            <span className="footer__subtitle">AI/ML Engineer</span>
          </div>
          <ul className="footer__links">
            <li><a href="#services" className="footer__link">Services</a></li>
            <li><a href="#portfolio" className="footer__link">Portfolio</a></li>
            <li><a href="#contact" className="footer__link">Contact</a></li>
          </ul>
          <div className="footer__socials">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="footer__social" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="footer__social" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.links.leetcode} target="_blank" rel="noreferrer" className="footer__social" aria-label="LeetCode"><Icon name="code" /></a>
          </div>
        </div>
        <p className="footer__copy">&#169; {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
      </div>
    </footer>
  );
}

function ScrollUp() {
  const show = useScrolled(560);
  return (
    <a href="#home" className={`scrollup ${show ? 'show-scroll' : ''}`} aria-label="Back to top">
      <Icon name="up" className="scrollup__icon" />
    </a>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Home />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Portfolio />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ScrollUp />
    </>
  );
}
