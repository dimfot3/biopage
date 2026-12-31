import { EXPERIENCE } from './data/news';
import { PROJECTS } from './data/projects';
import { profile } from './data/profile';

const External = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

const ProjectLinks = ({ project: p }) => {
  const links = [
    [p.paperLabel ?? 'Paper', p.paper], [p.codeLabel ?? 'Code', p.github], [p.websiteLabel ?? 'Project', p.website],
  ].filter(([, url]) => url);
  if (links.length === 0) return null;
  return (
    <div className="text-links">
      {links.map(([label, url]) => (
        <External key={label} href={url} aria-label={`${label}: ${p.title}`}>{label}</External>
      ))}
    </div>
  );
};

const Intro = () => (
  <header className="intro intro-main">
    <img
      className="intro-photo"
      src={`${import.meta.env.BASE_URL}${profile.avatar}`}
      alt={profile.name}
      width="1728"
      height="1152"
    />
    <div>
      <h1>{profile.name}</h1>
      <p className="intro-title">{profile.title}</p>
      <p className="muted">{[profile.role, profile.location].filter(Boolean).join(' · ')}</p>
      <nav className="text-links" aria-label="Contact and pages">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        {profile.socials.map((s) => <External key={s.type} href={s.url}>{s.label}</External>)}
        <a href="#running">Running</a>
      </nav>
      {profile.about.map((para) => <p key={para}>{para}</p>)}
    </div>
  </header>
);

const Experience = () => (
  <section className="block" aria-labelledby="experience">
    <h2 id="experience">Experience</h2>
    <ol className="rows">
      {EXPERIENCE.map((e) => (
        <li key={e.id} className="job">
          <span className="muted job-years">{e.years}</span>
          <div>
            <h3>{e.role}, {e.url ? <External href={e.url}>{e.org}</External> : e.org}</h3>
            <p>{e.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

const SelectedWork = () => (
  <section className="block" aria-labelledby="selected-work">
    <h2 id="selected-work">Selected work</h2>
    {PROJECTS.filter((p) => p.featured).map((p) => (
      <article className="work" key={p.id}>
        <img
          className={p.imageIsLogo ? 'work-image work-logo' : 'work-image'}
          src={p.image}
          alt={p.imageAlt ?? p.title}
          loading="lazy"
          decoding="async"
        />
        <div>
          <h3>{p.title}</h3>
          {p.subtitle && <p className="muted">{p.subtitle}</p>}
          {[].concat(p.desc).map((para) => <p key={para}>{para}</p>)}
          {p.result && <p className="work-result">{p.result}</p>}
          {p.tech?.length > 0 && <p className="muted">{p.tech.join(' · ')}</p>}
          <ProjectLinks project={p} />
        </div>
      </article>
    ))}
  </section>
);

const MoreProjects = () => (
  <section className="block" aria-labelledby="more-projects">
    <h2 id="more-projects">More projects</h2>
    <ul className="rows">
      {PROJECTS.filter((p) => !p.featured).map((p) => (
        <li key={p.id} className="more">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <ProjectLinks project={p} />
        </li>
      ))}
    </ul>
  </section>
);

export default function BioPage() {
  return (
    <main className="page">
      <Intro />
      <Experience />
      <SelectedWork />
      <MoreProjects />
    </main>
  );
}
