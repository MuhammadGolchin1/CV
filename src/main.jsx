import React, { useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/vazirmatn';
import * as english from './resume.js';
import * as persian from './resume.fa.js';
import './styles.css';

const publicPath = import.meta.env.BASE_URL;
const languageKey = 'resume-language';
const languages = { en: english, fa: persian };
const { contacts, companyUrls } = english;

function getInitialLanguage() {
  try {
    return localStorage.getItem(languageKey) === 'fa' ? 'fa' : 'en';
  } catch {
    return 'en';
  }
}

function Header({ name, ui, nextLanguage, onSwitchLanguage }) {
  const sections = [
    { id: 'experience', label: ui.experienceLink },
    { id: 'skills', label: ui.skills },
    { id: 'education', label: ui.education },
    { id: 'contact', label: ui.contact },
  ];

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">MG</span>
          <span>{name}</span>
        </a>
        <nav className="site-nav" aria-label={ui.navigation}>
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button type="button" className="button language-switch" aria-label={ui.switchLanguage} onClick={onSwitchLanguage}>
          <span lang={nextLanguage} dir="auto">{ui.language}</span>
        </button>
      </div>
    </header>
  );
}

function Intro({ profile, metrics, ui }) {
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <div className="hero-copy">
          <h1 id="name">{profile.name}</h1>
          <h2 className="hero-role">{profile.title}</h2>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">{ui.viewExperience}</a>
            <button type="button" className="button button-secondary" onClick={() => window.print()}>
              {ui.print}
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img className="portrait" src={`${publicPath}muhammad-golchin.jpg`} alt={profile.name} width="450" height="450" fetchPriority="high" />
          </div>
        </div>
      </section>
      <dl className="metrics" aria-label={ui.highlights}>
        {metrics.map(({ id, value, label }) => (
          <div className="metric" key={id}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Highlights({ items }) {
  return (
    <ul className="highlights">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function observeCardEntrances(selector, bottomInset) {
  const cards = document.querySelectorAll(selector);
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('reveal-pending', 'reveal-enter');
      observer.unobserve(target);
      target.addEventListener('animationend', () => target.classList.remove('reveal-enter'), { once: true });
    }
  }, { rootMargin: `0px 0px -${bottomInset}px` });

  cards.forEach((card) => {
    observer.observe(card);
    card.classList.add('reveal-pending');
  });

  return () => {
    observer.disconnect();
    cards.forEach((card) => card.classList.remove('reveal-pending', 'reveal-enter'));
  };
}

function Experience({ currentRole, samanRole, previousRoles, heading }) {
  return (
    <section className="content-section" id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{heading}</h2>
      <article className="current-role">
        <header className="role-header">
          <div>
            <p className="role-company">{currentRole.company}</p>
            <h3>{currentRole.title}</h3>
          </div>
          <p className="role-period">{currentRole.period}</p>
        </header>
        <p className="role-summary">{currentRole.summary}</p>
      </article>
      <article className="featured-role">
        <header className="role-header">
          <div>
            <p className="role-company">{samanRole.company}</p>
            <h3>{samanRole.title}</h3>
          </div>
          <p className="role-period">{samanRole.period}</p>
        </header>
        <p className="role-product">
          <strong>{samanRole.product}</strong>
          <span>{samanRole.status}</span>
        </p>
        <p className="role-summary">{samanRole.summary}</p>
        <p className="role-outcome">{samanRole.outcome}</p>
        <p className="role-summary">{samanRole.operations}</p>
        <Highlights items={samanRole.highlights} />
      </article>
      <div className="career-history">
        {previousRoles.map(({ id, title, company, period, highlights }) => (
          <article className="career-role" key={id}>
            <div className="career-meta">
              <a href={companyUrls[id]}>{company}</a>
              <p>{period}</p>
            </div>
            <div>
              <h3>{title}</h3>
              {highlights && <Highlights items={highlights} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills({ groups, heading }) {
  return (
    <section className="content-section" id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{heading}</h2>
      <div className="skill-grid">
        {groups.map(({ title, items }) => (
          <div className="skill-group" key={title}>
            <h3>{title}</h3>
            <ul className="skill-list">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education({ degrees, heading }) {
  return (
    <section className="content-section" id="education" aria-labelledby="education-heading">
      <h2 id="education-heading">{heading}</h2>
      <div className="education-grid">
        {degrees.map(({ degree, school, period }) => (
          <article className="education-item" key={school}>
            <p className="education-period">{period}</p>
            <h3>{degree}</h3>
            <p>{school}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ heading, linkedinLabel }) {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact-inner page-width">
        <h2 id="contact-heading">{heading}</h2>
        <address className="contact-links">
          <a dir="ltr" href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <a dir="ltr" href={`tel:${contacts.phone}`}>{contacts.phone}</a>
          <a href={contacts.linkedin}>{linkedinLabel}</a>
        </address>
      </div>
    </footer>
  );
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const { ui, profile, metrics, currentRole, samanRole, previousRoles, skills, education } = languages[language];
  const nextLanguage = language === 'en' ? 'fa' : 'en';

  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.title = ui.pageTitle;
    document.querySelector('meta[name="description"]').content = ui.description;
  }, [language, ui]);

  useLayoutEffect(() => {
    if (typeof IntersectionObserver !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Let the card's text enter the viewport before starting the animation.
    const stopMetrics = observeCardEntrances('.metric', 32);
    const stopRoles = observeCardEntrances('#experience article', 88);
    return () => {
      stopMetrics();
      stopRoles();
    };
  }, []);

  function switchLanguage() {
    setLanguage(nextLanguage);
    try {
      localStorage.setItem(languageKey, nextLanguage);
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">{ui.skipLink}</a>
      <div id="top" />
      <Header name={profile.name} ui={ui} nextLanguage={nextLanguage} onSwitchLanguage={switchLanguage} />
      <main className="page-width main-content" id="main">
        <Intro profile={profile} metrics={metrics} ui={ui} />
        <Experience currentRole={currentRole} samanRole={samanRole} previousRoles={previousRoles} heading={ui.experience} />
        <Skills groups={skills} heading={ui.skills} />
        <Education degrees={education} heading={ui.education} />
      </main>
      <Contact heading={ui.contact} linkedinLabel={ui.linkedin} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
