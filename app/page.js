const EMAIL = "ryan.park@example.com";
const GITHUB = "github.com/ryanpark-demo";
const LINKEDIN = "linkedin.com/in/ryanpark-demo";
const REPO = "github.com/ryanpark-demo/boston-rents";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Economics · Data Science</p>
        <h1>Ryan Park</h1>
        <p className="lede">
          B.S. Economics student at Northeastern University, minor in Data
          Science.
        </p>
        <nav className="links" aria-label="Contact">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`https://${LINKEDIN}`}>LinkedIn</a>
          <a href={`https://${GITHUB}`}>GitHub</a>
        </nav>
      </header>

      <section>
        <h2>Featured project</h2>
        <article className="card">
          <div className="card-head">
            <h3>What Drives Boston Rents?</h3>
            <span className="date">Fall 2026</span>
          </div>
          <p className="sub">Predicting Monthly Rent from Listing Data</p>

          <div className="stats">
            <div className="stat">
              <span className="num">$312.48</span>
              <span className="label">Random forest test RMSE, per month</span>
            </div>
            <div className="stat">
              <span className="num">$401.17</span>
              <span className="label">OLS test RMSE, per month</span>
            </div>
          </div>

          <ul>
            <li>
              Cleaned 8,412 Boston rental listings in pandas and built features
              for size, distance to the T and neighborhood.
            </li>
            <li>
              Compared OLS, LASSO and a random forest with 5-fold
              cross-validation; the random forest had the lowest test RMSE.
            </li>
            <li>
              Found that distance to the nearest T stop mattered more than the
              number of bedrooms.
            </li>
          </ul>
          <a className="button" href={`https://${REPO}`}>
            View the code on GitHub →
          </a>
        </article>
      </section>

      <section>
        <h2>Experience</h2>
        <div className="row">
          <div className="card-head">
            <h3>Research Assistant, Department of Economics</h3>
            <span className="date">Jan 2026 – present</span>
          </div>
          <p>
            Cleaned and merged survey data in Python for a faculty project on
            housing costs.
          </p>
        </div>
        <div className="row">
          <div className="card-head">
            <h3>Barista, Example Coffee Co.</h3>
            <span className="date">2024 – 2025</span>
          </div>
          <p>Trained four new staff members and handled weekend opening shifts.</p>
        </div>
      </section>

      <section>
        <h2>Education</h2>
        <div className="row">
          <div className="card-head">
            <h3>B.S. in Economics, minor in Data Science</h3>
            <span className="date">Expected May 2028</span>
          </div>
          <p>Northeastern University, Boston, MA</p>
          <p className="muted">
            Coursework: Statistical and Machine Learning for Economics,
            Econometrics, Intermediate Microeconomics
          </p>
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="chips">
          <li>Python (pandas, scikit-learn, statsmodels, matplotlib)</li>
          <li>SQL</li>
          <li>Git and GitHub</li>
          <li>Jupyter</li>
          <li>Excel</li>
        </ul>
      </section>

      <footer>Ryan Park</footer>
    </main>
  );
}
