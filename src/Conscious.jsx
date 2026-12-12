import { useEffect } from "react";
import { Link } from "react-router-dom";
import { info, publications } from "./data";

const thesis = publications.find((p) => p.caseStudy === "/conscious");
import "./Night.css";

export default function ConsciousPage() {
  // HashRouter keeps the previous page's scroll position.
  // Braces matter: scrollTo can return a Promise, which React would call as cleanup.
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, []);
  return (
    <div className="night">
      <nav className="nt-nav">
        <Link to="/">Back to Ishita Juluru</Link>
        <ul>
          <li><a href="https://apps.apple.com/us/app/consciouss/id6759814422" target="_blank" rel="noreferrer">App Store</a></li>
          <li><a href="https://play.google.com/store/apps/details?id=com.conscious.app" target="_blank" rel="noreferrer">Google Play</a></li>
        </ul>
      </nav>

      <main>
        {/* Header */}
        <header className="nt-wrap nt-cs-head">
          <div className="nt-rain" aria-hidden="true" />
          <h1 className="nt-neon">Conscious</h1>
          <p className="nt-role-small">Case study. Co-founder, Conscious LLC. Senior capstone, team of 4.</p>
          <p className="nt-lead">Scan a grocery item and see its real carbon and water cost, plus a lower-impact swap, in seconds.</p>
          <div className="nt-actions">
            <a href="https://apps.apple.com/us/app/consciouss/id6759814422" target="_blank" rel="noreferrer" className="nt-btn nt-btn-lit">Live on iOS</a>
            <a href="https://play.google.com/store/apps/details?id=com.conscious.app" target="_blank" rel="noreferrer" className="nt-btn">Live on Android</a>
            <a href={thesis.link} target="_blank" rel="noreferrer" className="nt-btn">Read the honors thesis</a>
          </div>
        </header>

        {/* Hero screenshots */}
        <div className="nt-wrap nt-screens">
          <img src={import.meta.env.BASE_URL + "conscious-d.jpg"} alt="Scan a grocery item" />
          <img src={import.meta.env.BASE_URL + "conscious-c.jpg"} alt="See its carbon footprint" />
          <img src={import.meta.env.BASE_URL + "conscious-a.jpg"} alt="Compare lower-carbon options" />
          <img src={import.meta.env.BASE_URL + "conscious-b.jpg"} alt="See how it's calculated" />
        </div>

        {/* Body */}
        <div className="nt-wrap nt-cs-body">
          <div>
            <section>
              <h2>The problem</h2>
              <p>I kept standing in the grocery aisle wanting to make the better choice, with no way to know what that was. Every package says "natural" or "eco," and real lifecycle data sits in academic databases nobody checks mid-shop. Most people want to buy more sustainably; what stops them is the time and the guesswork, not the motivation.</p>
            </section>

            <section>
              <h2>What I built</h2>
              <p>Conscious turns a barcode into a footprint. You scan a product, and the app returns its carbon emissions and water use, how it compares with similar products, and lower-impact alternatives.</p>
              <div className="nt-figure">
                <img src={import.meta.env.BASE_URL + "conscious-c.jpg"} alt="1.5 kg CO₂, 65% above average" />
                <p className="nt-caption">Product footprint: 1.5 kg CO₂, 65% above average</p>
              </div>
              <p>The hard part was what happens behind the scan. I built a footprint engine that takes ingredient data from Open Food Facts and matches it against the Agribalyse lifecycle database. Real product data is messy, so when a match is missing the engine falls back step by step: exact product → ingredient level → category average → baseline. It covers 277 product categories. When a label gives no percentages, it weights ingredients by the labeling rule that they're listed largest first.</p>
              <div className="nt-figure">
                <img src={import.meta.env.BASE_URL + "conscious-b.jpg"} alt="Ingredient-by-ingredient breakdown" />
                <p className="nt-caption">Ingredient-by-ingredient carbon breakdown with confidence rating</p>
              </div>
              <p>Each estimate also comes with a confidence rating and the sources it used. An app built to fight greenwashing can't be vague about its own numbers.</p>
            </section>

            <section>
              <h2>What I learned</h2>
              <ul className="nt-lessons">
                <li><strong>Being honest beats looking precise.</strong> An audit turned up three bad values in my water data — one had plain water at 1,500 L/kg. Fixing them, and reporting water as blue water only, made the numbers smaller but defensible. Confidence ratings came from the same lesson.</li>
                <li><strong>Shipping is a different job from building.</strong> Getting through App Store review and onto two platforms took as much work as the features did.</li>
                <li><strong>Find out who will pay.</strong> Downloads have grown slowly, so I'm testing a B2B route: footprint reports for small food brands, built on the same engine.</li>
              </ul>
            </section>
          </div>

          <aside className="nt-side">
            <div>
              <div className="nt-dates">My role</div>
              <div>Co-founder · AI, ML, AWS, Database, Flutter</div>
            </div>
            <div>
              <div className="nt-dates">Team</div>
              <div>4 people · University of Utah senior capstone</div>
            </div>
            <div>
              <div className="nt-dates">Status</div>
              <div>Live on iOS &amp; Android · B2B pilots in progress</div>
            </div>
            <div>
              <div className="nt-dates">Honors thesis</div>
              <div><a href={thesis.link} target="_blank" rel="noreferrer">Kahlert School of Computing, {thesis.date}</a></div>
            </div>
            <div>
              <div className="nt-dates">Stack</div>
              <p className="nt-list">{["Flutter", "FastAPI", "AWS Lambda", "DynamoDB", "Cognito", "AWS SAM", "GPT-4o-mini", "Open Food Facts", "Agribalyse"].join("  /  ")}</p>
            </div>
            <div>
              <div className="nt-dates">By the numbers</div>
              <div className="nt-stats">
                <div><strong>277</strong><span>product categories</span></div>
                <div><strong>173</strong><span>automated tests</span></div>
                <div><strong>5.0★</strong><span>App Store rating</span></div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="nt-dawn">
        <div className="nt-wrap">
          <h2>Want to hear more about it?</h2>
          <div className="nt-actions">
            <a href={`mailto:${info.email}`} className="nt-btn nt-btn-ink">{info.email}</a>
            <Link to="/" className="nt-btn">Back to the portfolio</Link>
          </div>
          <p>© 2026 Ishita Juluru</p>
        </div>
      </footer>
    </div>
  );
}
