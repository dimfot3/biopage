// src/BioPage.jsx (The new, clean version)

import { useRef, useState } from 'react';
import { EXPERIENCE } from './data/news';
import { PROJECTS } from './data/projects';
import { profile } from './data/profile';
import { SocialIcon } from './Icons.jsx';

const ProfileSection = ({ profile, imgSrc }) => (
  <section className="card profile">
    <img className="avatar" src={imgSrc} alt={profile.name} width="180" height="180" />

    <div className="bio">
      <h1>{profile.name}</h1>

      <div className="title">
        <div className="title-main">{profile.title}</div>
        <div className="title-sub">{[profile.role, profile.location].filter(Boolean).join(' · ')}</div>
      </div>

      <ul className="pills">
        {/* Email pill */}
        <li className="pill">
          <a
            className="profile__pill-link"
            data-variant="email"
            href={`mailto:${profile.email}`}
          >
            📧 {profile.email}
          </a>
        </li>

        {/* Social pills */}
        {profile.socials.map((s) => (
          <li className="pill" key={s.type}>
            <a
              className="profile__pill-link"
              data-variant="social"
              data-network={s.type}   // e.g., github/linkedin/cv
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon type={s.type} />
              {s.label}
            </a>
          </li>
        ))}
      </ul>

      {[].concat(profile.about).map((para, i) => <p className="about" key={i}>{para}</p>)}
    </div>
  </section>
);

const ExperienceSection = ({ items }) => (
  <section className="card section" aria-labelledby="experience">
    <div className="section-head"><h3 id="experience">Experience</h3></div>
    <ol className="experience-list">
      {items.map((e) => (
        <li key={e.id} className="experience-item">
          <div className="experience-line">
            <strong>{e.role}</strong>
            {' · '}
            {e.url ? <a href={e.url} target="_blank" rel="noopener noreferrer">{e.org}</a> : e.org}
            <span className="experience-years">{e.years}</span>
          </div>
          <p className="experience-desc">{e.desc}</p>
        </li>
      ))}
    </ol>
  </section>
);

const ProjectImage = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="project-img project-img-fallback" role="img" aria-label={alt}>
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" />
        </svg>
      </div>
    );
  }
  return <img className="project-img" src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
};

const ProjectCard = ({ project: p, isSpeedMode }) => (
  <article className="card project-card">
    {p.image ? (
      <ProjectImage src={p.image} alt={p.title} />
    ) : (
      <div className="project-concept" aria-label="Background evidence becomes a foreground mask">
        <span>Background evidence</span><span aria-hidden="true">↓</span><strong>Foreground mask</strong>
      </div>
    )}
    <div className="project-body">
      {p.eyebrow && <small className="project-eyebrow">{p.eyebrow}</small>}
      <h4>{p.title}</h4>
      {p.subtitle && <small className="project-subtitle">{p.subtitle}</small>}
      {!isSpeedMode && <p>{p.desc}</p>}
      {p.result && <p className="project-result">{p.result}</p>}
      {!isSpeedMode && p.tags?.length > 0 && (
        <ul className="chips">{p.tags.map(tag => <li className="chip" key={tag}>{tag}</li>)}</ul>
      )}
      {!isSpeedMode && p.tech?.length > 0 && <div className="tech-line">{p.tech.join(' · ')}</div>}
      <div className="project-links">
        {[
          ['Paper', p.paper], ['Code', p.github], ['Project', p.website], ['Demo', p.demo],
        ].filter(([, url]) => url).map(([label, url]) => (
          <a className="pill" key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${p.title}`}>
            {label} →
          </a>
        ))}
      </div>
    </div>
  </article>
);

const SelectedWorkSection = ({ isSpeedMode, projects }) => (
  <section className="card section" aria-labelledby="selected-work">
    <div className="section-head"><h3 id="selected-work">Selected work</h3></div>
    <div className="featured-grid">
      {projects.map(p => <ProjectCard key={p.id} project={p} isSpeedMode={isSpeedMode} />)}
    </div>
  </section>
);

const MoreProjectsSection = ({ isSpeedMode, projectsTrackRef, scrollProjects, projects }) => (
  <section className="card section" aria-labelledby="more-projects">
    <div className="section-head">
      <h3 id="more-projects">More projects</h3>
      <div className="news-controls">
        <button className="icon-btn" aria-label="Previous projects" onClick={() => scrollProjects(-1)}>◀</button>
        <button className="icon-btn" aria-label="Next projects" onClick={() => scrollProjects(1)}>▶</button>
      </div>
    </div>
    <div className="projects-track" ref={projectsTrackRef} tabIndex={0} aria-label="More projects carousel">
      {projects.map(p => <ProjectCard key={p.id} project={p} isSpeedMode={isSpeedMode} />)}
    </div>
  </section>
);

// Accepts the isSpeedMode prop from the parent App component
export default function BioPage({ isSpeedMode }) {
  const projectsTrackRef = useRef(null);

  const scrollTrack = (ref, direction, selector) => {
    const track = ref.current;
    if (!track) return;
    const card = track.querySelector(selector); 
    if (!card) return;
    const width = card.getBoundingClientRect().width + 16; // card width + gap
    track.scrollBy({ left: direction * width, behavior: 'smooth' });
  };

  const scrollProjects = (direction) => {
    scrollTrack(projectsTrackRef, direction, '.project-card');
  };

  const imgSrc = `${import.meta.env.BASE_URL}${profile.avatar}`;

  return (
    <>
      {/* The theme toggle button is REMOVED from here */}
      
      {/* Apply a class to the container when speed mode is active */}
      <div className={`container ${isSpeedMode ? 'bio-speed-mode' : ''}`}>
        <main className="content">
          
          {/* Top: Photo (left) + Bio (right) */}
          <ProfileSection profile={profile} imgSrc={imgSrc} />

          <ExperienceSection items={EXPERIENCE} />
          <SelectedWorkSection isSpeedMode={isSpeedMode} projects={PROJECTS.filter(p => p.featured)} />
          <MoreProjectsSection isSpeedMode={isSpeedMode} projectsTrackRef={projectsTrackRef} scrollProjects={scrollProjects} projects={PROJECTS.filter(p => !p.featured)} />
        </main>
      </div>
    </>
  );
}