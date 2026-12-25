const navItems = [
  { href: "#about", label: "About" },
  { href: "#news", label: "News" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#awards", label: "Awards" },
];

const researchInterests = [
  "Trustworthy AI and LLM evaluation",
  "Machine learning and data mining",
  "Data engineering and real-time analytics",
  "Applied statistical modelling",
];

const newsItems = [
  {
    date: "2026-07",
    text: "Launched my personal academic homepage for PhD applications and external collaboration.",
  },
  {
    date: "2026-06",
    text: "Completed COMP5703 Information Technology Capstone Project with 91/100 (High Distinction).",
  },
  {
    date: "2026-02",
    text: "Finished my internship at Ouyeel Cloud Commerce, focusing on logistics forecasting and dispatching support.",
  },
  {
    date: "2025-09",
    text: "Completed COMP5310 Principles of Data Science and COMP5348 Enterprise Scale Software Architecture with solid project outcomes.",
  },
  {
    date: "2024-06",
    text: "Began my Master of Computer Science (Data Science and Artificial Intelligence) at the University of Sydney.",
  },
];

const educationItems = [
  {
    school: "University of Sydney",
    period: "2024 - 2026",
    detail:
      "Master of Computer Science (Data Science and Artificial Intelligence)",
    note: "Selected coursework: Machine Learning and Data Mining, Principles of Data Science, Data Engineering, Computational Statistical Methods, Database Management Systems.",
  },
  {
    school: "China University of Mining and Technology Yinchuan College",
    period: "2018 - 2022",
    detail: "Bachelor of Engineering in Surveying and Mapping Engineering (UAV Track)",
    note: "Average mark: 85.38/100.",
  },
];

const projectItems = [
  {
    title:
      "Failure-Aware LLMs: Predicting and Signalling Untrustworthy Outputs Across Tasks",
    meta: "University of Sydney COMP5703 Capstone Project | 2026",
    bullets: [
      "Built and evaluated a failure-aware LLM assessment pipeline combining semantic signals, uncertainty proxies, and trust-tier assignment.",
      "Worked with HaluEval across four task types and 64,507 labelled samples using an 80/10/10 train-validation-test split.",
      "Final model achieved AUROC 0.9247, AUPR 0.9251, Accuracy 83.52%, and ECE 0.0355 on the held-out test set.",
    ],
  },
  {
    title: "Australian Electricity Data Warehouse and Real-Time Monitoring Platform",
    meta: "University of Sydney COMP5339 Project | 2026",
    bullets: [
      "Integrated offline warehousing and real-time streaming into a unified electricity data engineering workflow.",
      "Combined Australian electricity, emissions, renewable facility, and regional industry datasets using Python, DuckDB, MQTT, Streamlit, and REST APIs.",
      "Built analytical and monitoring workflows over 716,454 five-minute facility-level observations across 538 facilities.",
    ],
  },
];

const experienceItems = [
  {
    role: "Data Science and Algorithm Engineer",
    org: "Ouyeel Cloud Commerce Co., Ltd.",
    period: "Nov 2025 - Feb 2026",
    bullets: [
      "Contributed to logistics forecasting pipelines for steel manufacturing, covering data cleaning, feature engineering, modelling, and evaluation.",
      "Built XGBoost and MLP models for order-price and transport-time prediction with test-set MAE around 6%.",
      "Supported smart logistics platform design for order, driver, and vehicle data structures and operational validation.",
    ],
  },
  {
    role: "Surveying Engineer",
    org: "Lvliang Architectural Survey and Design Institute",
    period: "Jul 2022 - Dec 2023",
    bullets: [
      "Delivered field surveying, geospatial data processing, remote sensing analysis, and UAV-based aerial photogrammetry for engineering projects.",
    ],
  },
];

type AwardItem = {
  text: string;
  link?: {
    label: string;
    href: string;
  };
};

const awards: AwardItem[] = [
  { text: "COMP5703 Capstone Project: 91/100 (High Distinction)." },
  { text: "INFO5992 Understanding IT Innovations: 83/100 (Distinction)." },
  {
    text: "Multiple university scholarships and Second Prize in the National University Career Planning Competition.",
  },
  {
    text: "National Second-Class Athlete with awards in national and provincial track and field competitions.",
  },
  {
    text: "Finisher of the TCS Sydney Marathon and UT100 trail race",
    link: {
      label: "UTMB Runner Profile",
      href: "https://utmb.world/runner/6010533.weiyi.tang",
    },
  },
];

const serviceItems = [
  "Open to PhD applications, research assistant opportunities, and academic collaboration.",
  "Available to share CV, transcripts, project reports, and supporting materials upon request.",
];

export default function Home() {
  return (
    <main className="academic-page">
      <header className="topbar">
        <a className="brand" href="#top">
          Weiyi Tang <span>(唐惟祎)</span>
        </a>
        <nav className="topnav" aria-label="Section navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="layout" id="top">
        <aside className="sidebar">
          <section className="profile-card">
            <div className="avatar-shell" aria-hidden="true">
              <div className="avatar-mark">WT</div>
            </div>
            <h1>Weiyi Tang</h1>
            <p className="profile-role">PhD Applicant</p>
            <p className="profile-school">University of Sydney</p>

            <div className="profile-links">
              <a href="mailto:tangweiy777@163.com">Email</a>
              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#awards">Awards</a>
            </div>
          </section>

          <section className="interest-card">
            <h2>Research Interests</h2>
            <ul>
              {researchInterests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>

        <div className="content">
          <section className="section" id="about">
            <h2>About</h2>
            <p>
              I am a Master of Computer Science (Data Science and Artificial
              Intelligence) graduate from the University of Sydney. My current
              interests are in trustworthy AI, LLM evaluation, data-centric
              intelligent systems, and applied machine learning.
            </p>
            <p>
              My recent work combines model evaluation, statistical reasoning,
              and data engineering. I am currently preparing applications for
              PhD opportunities and would be glad to connect with supervisors
              whose research aligns with reliable machine learning, LLM
              evaluation, or data-driven intelligent systems.
            </p>
          </section>

          <section className="section" id="news">
            <h2>News</h2>
            <div className="news-list">
              {newsItems.map((item) => (
                <div className="news-item" key={`${item.date}-${item.text}`}>
                  <span>{item.date}</span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="education">
            <h2>Education</h2>
            <div className="card-list">
              {educationItems.map((item) => (
                <article className="info-card" key={item.school}>
                  <div className="info-head">
                    <h3>{item.school}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="info-detail">{item.detail}</p>
                  <p className="info-note">{item.note}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="projects">
            <h2>Projects</h2>
            <div className="card-list">
              {projectItems.map((item) => (
                <article className="info-card" key={item.title}>
                  <div className="project-head">
                    <h3>{item.title}</h3>
                    <p>{item.meta}</p>
                  </div>
                  <ul className="bullet-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="experience">
            <h2>Experience</h2>
            <div className="card-list">
              {experienceItems.map((item) => (
                <article className="info-card" key={`${item.role}-${item.org}`}>
                  <div className="info-head">
                    <h3>{item.org}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="info-detail">{item.role}</p>
                  <ul className="bullet-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section" id="awards">
            <h2>Awards</h2>
            <div className="card-list">
              <article className="info-card">
                <ul className="bullet-list">
                  {awards.map((item) => (
                    <li key={item.text}>
                      {item.text}
                      {item.link ? (
                        <>
                          {" ("}
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.link.label}
                          </a>
                          {")."}
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="section" id="services">
            <h2>Services</h2>
            <div className="card-list">
              <article className="info-card">
                <ul className="bullet-list">
                  {serviceItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="contact-line">
                  Contact: <a href="mailto:tangweiy777@163.com">tangweiy777@163.com</a>
                </p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
