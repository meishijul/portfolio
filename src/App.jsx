import { Link } from "react-router-dom";
import { info, education, experience, projects, publications, skills, awards } from "./data";
import "./Night.css";

// public/ files live under Vite's base (/portfolio/), so root-relative paths 404.
const asset = (file) => import.meta.env.BASE_URL + file;

// The skyline. Every line restates something in data.js.
const towers = [
  ["conscious", "$20k", "1st place, Wilkes Center Student Innovation Prize for Conscious"],
  ["breathesafeslc", "1st", "AWS AI Hackathon, air quality forecasting"],
  ["mars-weather-classifier", "Best", "use of AI/ML, Mars rover images"],
  ["education", "Full ride", "tuition, housing and food, University of Utah College of Engineering"],
];

const slug = (name) => name.toLowerCase().replace(/\W+/g, "-");
// HashRouter owns the URL hash, so in-page jumps scroll instead of linking.
const go = (id) => () => document.getElementById(id)?.scrollIntoView();
const Out = ({ href, children, ...rest }) => <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
const List = ({ items }) => <p className="nt-list">{items.join("  /  ")}</p>;

function Hero() {
  return (
    <header className="nt-hero">
      <div className="nt-rain" aria-hidden="true" />
      <div className="nt-wrap nt-intro">
        <div>
          <h1><span>Ishita</span> <span>Juluru</span></h1>
          <p className="nt-role">AI / ML and full-stack engineer at WebBank, {info.location}</p>
          <div className="nt-actions">
            <a href={`mailto:${info.email}`} className="nt-btn nt-btn-lit">Get in touch</a>
            <Out href={info.linkedin} className="nt-btn">LinkedIn</Out>
            <Out href={info.github} className="nt-btn">GitHub</Out>
          </div>
        </div>
        <img src={asset("headshot-web.jpg")} alt="Ishita Juluru" className="nt-photo" width="840" height="1050" />
      </div>
      <div className="nt-wrap nt-skyline">
        {towers.map(([id, figure, label]) => (
          <button key={id} className="nt-tower" onClick={go(id)}>
            <strong>{figure}</strong>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </header>
  );
}

function Conscious() {
  return (
    <section id="conscious" className="nt-wrap">
      <h2 className="nt-neon">Conscious</h2>
      <div className="nt-split">
        <div>
          <p className="nt-lead">Scan any grocery item and see its real carbon and water cost, plus a lower-impact swap, in seconds.</p>
          <p className="nt-role-small">Co-founder and Lead Engineer</p>
          <p>Standing in the grocery aisle, reading about another wildfire, with no quick way to tell which product does less harm. Greenwashing is everywhere and nobody has time to research each item, so I co-built Conscious with three teammates as a University of Utah senior capstone. We shipped it to the App Store and Google Play. I now run Conscious LLC and am piloting B2B carbon footprint reports.</p>
          <div className="nt-actions">
            <Link to="/conscious" className="nt-btn nt-btn-lit">Read the case study</Link>
            <Out href="https://apps.apple.com/us/app/consciouss/id6759814422" className="nt-btn">App Store</Out>
            <Out href="https://play.google.com/store/apps/details?id=com.conscious.app" className="nt-btn">Google Play</Out>
          </div>
        </div>
        <div>
          <dl className="nt-stats">
            {[["277", "product categories"], ["173", "backend tests"], ["25k", "lines of code"], ["5.0★", "App Store rating"]].map(([n, l]) => (
              <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
            ))}
          </dl>
          <List items={["Flutter", "FastAPI", "AWS Lambda", "DynamoDB", "OpenAI GPT-4o", "Agribalyse LCA", "Open Food Facts"]} />
        </div>
      </div>
      <div className="nt-screens">
        {[["d", "Scan a grocery item"], ["c", "See its carbon footprint"], ["a", "Compare lower-carbon options"], ["b", "See how it's calculated"]].map(([f, alt]) => (
          <img key={f} src={asset(`conscious-${f}.jpg`)} alt={alt} loading="lazy" width="920" height="2000" />
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured && p.name !== "Conscious App");
  return (
    <section className="nt-wrap">
      <h2>Models in the wild</h2>
      {featured.map((p) => (
        <article key={p.name} id={slug(p.name)} className="nt-project">
          <h3 className="nt-neon">{p.name}</h3>
          <div>
            <p className="nt-lead">{p.description}</p>
            <List items={p.skills} />
            {p.github && <Out href={p.github} className="nt-btn">View on GitHub</Out>}
          </div>
        </article>
      ))}
      <div className="nt-more">
        {projects.filter((p) => !p.featured).map((p) => (
          <article key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <List items={p.skills} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="nt-wrap">
      <h2>The line so far</h2>
      <ol className="nt-line">
        {experience.map((e) => (
          <li key={e.company}>
            <p className="nt-dates">{e.dates}</p>
            <h3>{e.title}</h3>
            <p className="nt-company">{e.link ? <Out href={e.link}>{e.company}</Out> : e.company}{e.location && `, ${e.location}`}</p>
            <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <List items={e.skills} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function Publications() {
  return (
    <section id="publications" className="nt-wrap">
      <h2>Published work</h2>
      <ul className="nt-pubs">
        {publications.map((p) => (
          <li key={p.title}>
            <p className="nt-dates">{p.date} · {p.venue}</p>
            <h3>{p.link ? <Out href={p.link}>{p.title}</Out> : p.title}</h3>
            <p className="nt-authors">
              {p.authors.map((a, i) => (
                <span key={a}>{i > 0 && ", "}{a === info.name ? <strong>{a}</strong> : a}</span>
              ))}
              {p.note && <> · {p.note}</>}
            </p>
            <p>{p.summary}</p>
            <div className="nt-actions">
              {p.link && <Out href={p.link} className="nt-btn">{p.linkLabel || "Read it"}</Out>}
              {p.caseStudy && <Link to={p.caseStudy} className="nt-btn">Read the case study</Link>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Record() {
  return (
    <section className="nt-wrap nt-split">
      <div>
        <h2>Awards</h2>
        <ul className="nt-awards">
          {awards.slice(0, 5).map((a) => (
            <li key={a.name}>
              <h3>{a.link ? <Out href={a.link}>{a.name}</Out> : a.name}{a.amount && <em> {a.amount}</em>}</h3>
              <p>{a.competition}, {a.year}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 id="education">Education</h2>
        <p className="nt-lead">{education.degree}, {education.school}</p>
        <p>GPA {education.gpa}. {education.honors}. Graduated {education.grad}.</p>
        <p>{education.scholarshipNote}</p>
        <h2 className="nt-gap">Skills</h2>
        {Object.entries(skills).map(([cat, list]) => (
          <div key={cat}><h3>{cat}</h3><List items={list} /></div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="nt-wrap nt-split">
      <div>
        <h2>About me</h2>
        <p className="nt-lead">{info.about}</p>
        <p>{info.interests}</p>
      </div>
      <div>
        <h2 id="whats-next">What's next</h2>
        <p className="nt-lead">Getting AWS Certified as a Machine Learning Engineer</p>
        <p>I'm taking the course for the AWS Certified Machine Learning Engineer – Associate (MLA-C02) right now and will sit the exam soon.</p>
        <p className="nt-lead">Getting my Real Estate License</p>
        <p>I'm currently working through the Colibri Real Estate pre-licensing course to get licensed in Utah. I've always been interested in how markets work. Real estate feels like a natural extension of that curiosity, and something I want to do alongside tech.</p>
        <p>After the course, I want to build a website and real estate apps, and publish the apps on the App Store.</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="night">
      <nav className="nt-nav">
        <span>{info.name}</span>
        <ul>
          <li><button onClick={go("conscious")}>Work</button></li>
          <li><button onClick={go("experience")}>Experience</button></li>
          <li><button onClick={go("whats-next")}>What's next</button></li>
          <li><button onClick={go("contact")}>Contact</button></li>
        </ul>
      </nav>
      <main>
        <Hero />
        <Conscious />
        <Projects />
        <Experience />
        <Publications />
        <Record />
        <About />
        <section id="contact" className="nt-dawn">
          <div className="nt-wrap">
            <h2>Open to collaborations and side projects.</h2>
            <div className="nt-actions">
              <a href={`mailto:${info.email}`} className="nt-btn nt-btn-ink">{info.email}</a>
              <Out href={info.linkedin} className="nt-btn">LinkedIn</Out>
              <Out href={info.github} className="nt-btn">GitHub</Out>
            </div>
            <p>© 2026 Ishita Juluru</p>
          </div>
        </section>
      </main>
    </div>
  );
}
