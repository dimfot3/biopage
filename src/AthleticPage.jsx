import { athleticProfile, progressionData } from './data/athletic';
import { athletic_profile as runner } from './data/profile';

const fmt = (n) => n.toLocaleString('en-US');
const total = (field) => progressionData.reduce((sum, d) => sum + d[field], 0);

const Intro = () => (
  <header className="intro">
    <img
      className="intro-photo running-photo"
      src={`${import.meta.env.BASE_URL}${runner.avatar}`}
      alt={runner.name}
      width="771"
      height="674"
    />
    <div>
      <h1>{runner.name}</h1>
      <p className="intro-title">{runner.title}</p>
      <p className="muted">{runner.location}</p>
      <nav className="text-links" aria-label="Running profiles">
        {runner.socials.map((s) => (
          <a key={s.type} href={s.url} target="_blank" rel="noopener noreferrer">{s.type}</a>
        ))}
      </nav>
      <p>{runner.about}</p>
    </div>
  </header>
);

// Bars are drawn to scale from the largest year.
const YearChart = ({ title, field }) => {
  const max = Math.max(...progressionData.map((d) => d[field]));
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      <ol className="chart-bars">
        {progressionData.map((d) => (
          <li key={d.year}>
            <span className="chart-value">{fmt(d[field])}</span>
            <span className="chart-bar" style={{ height: `${(d[field] / max) * 160}px` }} />
            <span className="muted">{d.year}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
};

const Training = () => {
  const since = progressionData[0].year;
  return (
    <section className="block" aria-labelledby="training">
      <h2 id="training">Training</h2>
      <dl className="totals">
        <div><dt className="muted">Total distance since {since}</dt><dd>{fmt(total('km'))} km</dd></div>
        <div><dt className="muted">Total climbing since {since}</dt><dd>{fmt(total('elevation'))} m</dd></div>
      </dl>
      <div className="charts">
        <YearChart title="Distance per year (km)" field="km" />
        <YearChart title="Climbing per year (m)" field="elevation" />
      </div>
    </section>
  );
};

const PersonalBests = () => (
  <section className="block" aria-labelledby="personal-bests">
    <h2 id="personal-bests">Personal bests</h2>
    <dl className="bests">
      {athleticProfile.records.map((r) => (
        <div key={r.distance}><dt className="muted">{r.distance}</dt><dd>{r.time}</dd></div>
      ))}
    </dl>
  </section>
);

const Races = () => (
  <section className="block" aria-labelledby="races">
    <h2 id="races">Races</h2>
    <p className="muted">My best performances are in bold.</p>
    <table className="races">
      <thead>
        <tr><th>Date</th><th>Race</th><th className="num">km</th><th className="num">Climb</th><th className="num">Time</th></tr>
      </thead>
      <tbody>
        {athleticProfile.raceHistory.map((race) => (
          <tr key={`${race.date} ${race.name}`} className={race.best ? 'race-best' : undefined}>
            <td className="race-date">{race.date}</td>
            <td>{race.name}</td>
            <td className="num">{race.dist}</td>
            <td className="num">{race.alt}</td>
            <td className="num">{race.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

export default function AthleticPage() {
  return (
    <main className="page">
      <nav className="back-link"><a href="#">← Back to main page</a></nav>
      <Intro />
      <Training />
      <PersonalBests />
      <Races />
    </main>
  );
}
