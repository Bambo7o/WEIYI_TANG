const researchThemes = [
  "Reliable and interpretable machine learning",
  "LLM evaluation, hallucination detection, and trust signalling",
  "Data engineering for analytical and real-time systems",
  "Applied statistical modelling for decision support",
];

const coursework = [
  {
    code: "COMP5318",
    title: "Machine Learning and Data Mining",
    note: "supervised learning, model evaluation, and practical ML workflows",
  },
  {
    code: "COMP5310",
    title: "Principles of Data Science",
    note: "data analysis pipeline design and data-driven reasoning",
  },
  {
    code: "COMP5339",
    title: "Data Engineering",
    note: "data pipelines, warehousing, and streaming-oriented system design",
  },
  {
    code: "STAT5003",
    title: "Computational Statistical Methods",
    note: "statistical computation and applied quantitative methods",
  },
  {
    code: "COMP9120",
    title: "Database Management Systems",
    note: "relational design, SQL, and database implementation fundamentals",
  },
  {
    code: "INFO5992",
    title: "Understanding IT Innovations",
    note: "innovation strategy, emerging technologies, and commercialisation",
  },
];

const projects = [
  {
    title: "Failure-Aware LLMs: Predicting and Signalling Untrustworthy Outputs",
    meta: "University of Sydney COMP5703 Capstone Project | 2026 | 91/100 (HD)",
    bullets: [
      "Built and evaluated a failure-aware LLM assessment pipeline that combines semantic signals, uncertainty proxies, and trust-tier assignment.",
      "Worked on HaluEval across four task types with 64,507 labelled samples and an 80/10/10 train-validation-test split.",
      "Final model achieved AUROC 0.9247, AUPR 0.9251, Accuracy 83.52%, and ECE 0.0355 on the held-out test set.",
    ],
  },
  {
    title: "Australian Electricity Data Warehouse and Real-Time Monitoring Platform",
    meta: "University of Sydney COMP5339 Project | 2026",
    bullets: [
      "Integrated offline data warehousing and real-time streaming into a unified electricity data engineering project.",
      "Combined official Australian electricity, emissions, renewable facility, and regional industry datasets using Python, DuckDB, MQTT, Streamlit, and REST APIs.",
      "Built analytical and monitoring workflows over 716,454 five-minute facility-level observations across 538 facilities.",
    ],
  },
];

const experience = [
  {
    title: "Data Science and Algorithm Engineer",
    org: "Ouyeel Cloud Commerce Co., Ltd.",
    date: "Nov 2025 – Feb 2026",
    bullets: [
      "Contributed to end-to-end logistics forecasting pipelines for steel manufacturing, covering data cleaning, feature engineering, modelling, and evaluation.",
      "Built XGBoost and MLP models for order-price and transport-time prediction with test-set MAE around 6%.",
    ],
  },
  {
    title: "Surveying Engineer",
    org: "Lvliang Architectural Survey and Design Institute",
    date: "Jul 2022 – Dec 2023",
    bullets: [
      "Delivered field surveying, geospatial data processing, remote sensing analysis, and UAV-based aerial photogrammetry for engineering projects.",
    ],
  },
];

const achievements = [
  "National Second-Class Athlete with awards in national and provincial track and field competitions.",
  "Finisher of the TCS Sydney Marathon and UT100 trail race.",
  "Multiple university scholarships and Second Prize in the National University Career Planning Competition.",
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Weiyi Tang</p>
          <h1>
            Data science, machine learning, and data engineering for reliable
            decision-making.
          </h1>
          <p className="hero-text">
            I am a Master of Engineering student at the University of Sydney,
            preparing for PhD applications in machine learning, trustworthy AI,
            and data-centric intelligent systems. My recent work spans LLM
            reliability evaluation, statistical modelling, and real-time data
            systems.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="mailto:tangweiy777@163.com">
              Contact for PhD opportunities
            </a>
            <a className="secondary-link" href="#projects">
              View projects
            </a>
          </div>
        </div>
        <aside className="hero-card">
          <div className="metric">
            <span className="metric-label">Current degree</span>
            <strong>University of Sydney</strong>
            <p>Master of Engineering (Computer Science: Data Science and AI)</p>
          </div>
          <div className="metric">
            <span className="metric-label">Research-ready project highlight</span>
            <strong>COMP5703 Capstone: 91/100 (HD)</strong>
            <p>Failure-aware LLM evaluation across 64,507 labelled samples.</p>
          </div>
          <div className="metric">
            <span className="metric-label">Core strengths</span>
            <p>Python, SQL, machine learning, data analysis, data pipelines, and model evaluation.</p>
          </div>
        </aside>
      </section>

      <section className="section-grid">
        <div className="section-card">
          <p className="section-kicker">Research Interests</p>
          <ul className="tag-list">
            {researchThemes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="section-card">
          <p className="section-kicker">Academic Snapshot</p>
          <div className="snapshot-list">
            <div>
              <strong>Master of Engineering</strong>
              <p>University of Sydney, 2024–2026</p>
            </div>
            <div>
              <strong>Bachelor of Engineering</strong>
              <p>Surveying and Mapping Engineering (UAV Track), Average 85.38/100</p>
            </div>
            <div>
              <strong>Relevant distinction</strong>
              <p>INFO5992 Understanding IT Innovations: 83/100 (DI)</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Selected Projects</p>
          <h2>Projects that connect research, modelling, and systems work.</h2>
        </div>
        <div className="stack">
          {projects.map((project) => (
            <article className="detail-card" key={project.title}>
              <div className="detail-head">
                <h3>{project.title}</h3>
                <p>{project.meta}</p>
              </div>
              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="section-kicker">Professional Experience</p>
          <h2>Industry experience in forecasting, logistics systems, and geospatial engineering.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.title}-${item.org}`}>
              <div className="timeline-stamp">
                <span>{item.date}</span>
              </div>
              <div className="timeline-body">
                <h3>{item.title}</h3>
                <p>{item.org}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="section-kicker">Selected Coursework</p>
          <h2>Coursework aligned with doctoral preparation in ML, statistics, and data systems.</h2>
        </div>
        <div className="course-grid">
          {coursework.map((course) => (
            <article className="course-card" key={course.code}>
              <span>{course.code}</span>
              <h3>{course.title}</h3>
              <p>{course.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <div className="section-card">
          <p className="section-kicker">Achievements</p>
          <ul className="simple-list">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="section-card">
          <p className="section-kicker">Contact</p>
          <h2 className="compact-heading">Open to PhD conversations and research collaboration.</h2>
          <p className="contact-text">
            If my background aligns with your lab or project, I would be glad to
            share my CV, transcripts, and project materials.
          </p>
          <a className="primary-link" href="mailto:tangweiy777@163.com">
            tangweiy777@163.com
          </a>
        </div>
      </section>
    </main>
  );
}
