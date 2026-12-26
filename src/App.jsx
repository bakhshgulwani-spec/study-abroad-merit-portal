import { useState } from "react";
import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";

const scholarships = [
  { title: "Chevening Scholarship", slug: "chevening-scholarship", country: "UK", degree: "MS", award: "Fully funded", deadline: "Applications open in August", tag: "Leadership", mark: "UK" },
  { title: "Fulbright Foreign Student Program", slug: "fulbright-foreign-student-program", country: "USA", degree: "MS", award: "Tuition + living stipend", deadline: "Check country-specific dates", tag: "Graduate", mark: "US" },
  { title: "DAAD Study Scholarship", slug: "daad-study-scholarship", country: "Germany", degree: "MS", award: "Monthly stipend + benefits", deadline: "Varies by course", tag: "Popular", mark: "DE" },
  { title: "Chinese Government Scholarship", slug: "chinese-government-scholarship", country: "China", degree: "BS", award: "Tuition + accommodation", deadline: "Usually Jan–Apr", tag: "Undergraduate", mark: "CN" },
  { title: "Türkiye Scholarships", slug: "turkiye-scholarships", country: "Turkey", degree: "PhD", award: "Full scholarship + placement", deadline: "Usually Jan–Feb", tag: "All levels", mark: "TR" },
  { title: "GREAT Scholarships", slug: "great-scholarships", country: "UK", degree: "MS", award: "£10,000 toward tuition", deadline: "Varies by university", tag: "Merit-based", mark: "UK" },
];

const guides = [
  { slug: "chevening-scholarship", name: "Chevening Scholarship", country: "United Kingdom", deadline: "Applications typically open in August", detail: "A UK government scholarship for future leaders to pursue a one-year master's degree at a UK university.", eligibility: ["Be a citizen of an eligible country", "Hold an undergraduate degree", "Meet the work-experience requirement", "Apply to three eligible UK courses"], documents: ["Valid passport or national ID", "University transcripts and degree certificate", "Two references", "Conditional or unconditional course offers"] },
  { slug: "fulbright-foreign-student-program", name: "Fulbright Foreign Student Program", country: "United States", deadline: "Dates and requirements vary by country", detail: "A graduate-level exchange programme supporting international students pursuing study or research in the United States.", eligibility: ["Meet the citizenship and residency rules for your country", "Hold a bachelor's degree or equivalent", "Meet programme-specific academic and English requirements"], documents: ["Academic transcripts and degree certificates", "Statement of purpose and study objectives", "Letters of recommendation", "English test scores when required"] },
  { slug: "daad-study-scholarship", name: "DAAD Study Scholarship", country: "Germany", deadline: "Deadlines vary by programme", detail: "Funding opportunities from the German Academic Exchange Service for international graduates and researchers.", eligibility: ["Meet the academic requirements of your chosen programme", "Have language skills required by the course", "Apply before the programme deadline"], documents: ["Academic transcripts and certificates", "CV and motivation letter", "Language certificate", "Letters of recommendation"] },
  { slug: "chinese-government-scholarship", name: "Chinese Government Scholarship", country: "China", deadline: "Application dates vary by route and university", detail: "A scholarship programme supporting international students at participating Chinese universities and study levels.", eligibility: ["Meet the age and academic criteria for your chosen level", "Meet the health and citizenship requirements", "Apply through the relevant scholarship route"], documents: ["Passport and application form", "Academic certificates and transcripts", "Study plan or research proposal", "Medical form and recommendation letters when required"] },
  { slug: "turkiye-scholarships", name: "Türkiye Scholarships", country: "Türkiye", deadline: "Usually announced early each year", detail: "A government-funded scholarship programme that supports international students at associate, undergraduate, graduate, and doctoral levels.", eligibility: ["Meet the age criteria for your study level", "Meet the minimum academic achievement requirement", "Be eligible to study in Türkiye"], documents: ["Identity document or passport", "Diploma or temporary graduation certificate", "Transcript", "Standardized test or language scores when required"] },
  { slug: "great-scholarships", name: "GREAT Scholarships", country: "United Kingdom", deadline: "Deadlines vary by participating university", detail: "Scholarships offered in partnership with UK universities for students from selected countries pursuing postgraduate study.", eligibility: ["Be a citizen of a participating country", "Meet the university's academic entry requirements", "Apply to an eligible postgraduate course"], documents: ["University application materials", "Academic transcripts and degree certificate", "Personal statement", "Any country-specific scholarship materials"] },
];

const countries = [
  { country: "United Kingdom", code: "UK", tuition: 22000, living: 16000, currency: "£", note: "Tuition varies widely by course and region." },
  { country: "United States", code: "USA", tuition: 30000, living: 18000, currency: "$", note: "Private universities can cost more; aid may be available." },
  { country: "Germany", code: "Germany", tuition: 2500, living: 14000, currency: "€", note: "Many public universities charge low or no tuition; fees differ by state." },
  { country: "China", code: "China", tuition: 8000, living: 9000, currency: "$", note: "Figures vary by city, programme, and university." },
  { country: "Türkiye", code: "Turkey", tuition: 6000, living: 10000, currency: "$", note: "Public and private university costs differ significantly." },
];

const linkClass = ({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`;

function Logo() {
  return <Link className="brand" to="/" aria-label="MeritPath home"><span className="brand-mark">M</span><span>merit<span className="brand-light">path</span></span></Link>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Logo />
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
    <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
      <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>Explore</NavLink>
      <NavLink to="/calculators" className={linkClass} onClick={() => setMenuOpen(false)}>Calculators</NavLink>
      <a className="nav-link" href="/#scholarships" onClick={() => setMenuOpen(false)}>Scholarships</a>
      <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>About</NavLink>
    </nav>
    <Link className="header-cta" to="/calculators">Plan your journey <span aria-hidden="true">↗</span></Link>
  </div></header>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main">
    <div className="footer-about"><Logo /><p>Clear guidance for your next big step. Discover funding, check your numbers, and move forward with confidence.</p></div>
    <div><h3>Explore</h3><a href="/#scholarships">Scholarships</a><Link to="/calculators">Calculators</Link><Link to="/guide/chevening-scholarship">Study guides</Link></div>
    <div><h3>Information</h3><Link to="/about">About us</Link><Link to="/contact">Contact us</Link><Link to="/privacy">Privacy policy</Link><Link to="/disclaimer">Educational disclaimer</Link></div>
    <div><h3>Stay curious</h3><p className="footer-small">Thoughtful tools and practical resources for students planning what comes next.</p><a href="mailto:hello@meritpath.example">hello@meritpath.example</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} MeritPath</span><span>Built for the next generation of global learners.</span></div></footer>;
}

function ScholarshipCard({ item }) {
  return <Link to={`/guide/${item.slug}`} className="scholarship-card">
    <div className={`country-badge badge-${item.mark.toLowerCase()}`}>{item.mark}</div>
    <div className="card-tag">{item.tag}</div>
    <h3>{item.title}</h3>
    <p className="card-country">⌖ &nbsp;{item.country} <span>·</span> {item.degree}</p>
    <div className="card-award"><span>Scholarship value</span><strong>{item.award}</strong></div>
    <div className="card-deadline"><span>◷ &nbsp;{item.deadline}</span><b>↗</b></div>
  </Link>;
}

function Home() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All countries");
  const [degree, setDegree] = useState("All degrees");
  const filtered = scholarships.filter((item) =>
    (country === "All countries" || item.country === country) &&
    (degree === "All degrees" || item.degree === degree) &&
    `${item.title} ${item.country} ${item.tag}`.toLowerCase().includes(search.toLowerCase()),
  );
  return <main>
    <section className="hero"><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div><div className="hero-inner">
      <div className="hero-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"></span> Your future has no borders</div>
        <h1>Make your next<br />move <em>matter.</em></h1>
        <p>Scholarships, smart calculators, and clear guidance to help you turn a big study-abroad dream into a plan.</p>
        <div className="hero-actions"><a className="button button-amber" href="#scholarships">Explore scholarships <span>↗</span></a><Link to="/calculators" className="button button-ghost">Try a calculator <span>→</span></Link></div>
        <div className="hero-trust"><div className="trust-faces"><span>N</span><span>✦</span><span>G</span></div><p><strong>A clearer path starts here</strong><br />Tools and opportunities, all in one place.</p></div>
      </div>
      <div className="hero-art" aria-label="Illustration of books and a graduation cap"><div className="art-sun"></div><div className="art-star star-one">✳</div><div className="art-star star-two">✦</div><div className="art-book book-back"></div><div className="art-book book-middle"></div><div className="art-book book-front"><span>YOUR<br />NEXT<br />CHAPTER</span></div><div className="art-cap"><div className="cap-top"></div><div className="cap-base"></div><div className="cap-tassel"></div></div><div className="art-note"><span>✦</span> dream<br />it. plan<br />it. go.</div></div>
    </div><div className="hero-bottom"><span>01 — FIND YOUR OPPORTUNITY</span><span>SCROLL TO EXPLORE <b>↓</b></span></div></section>
    <section className="stats-strip"><div><strong>5</strong><span>destinations</span></div><i></i><div><strong>3</strong><span>study levels</span></div><i></i><div><strong>∞</strong><span>ways to get there</span></div><div className="stats-note">A little clarity goes<br />a long way <span>↗</span></div></section>
    <section className="section scholarship-section" id="scholarships"><div className="section-heading"><div><div className="eyebrow">01 / Find your funding</div><h2>Big dreams.<br /><em>Real opportunities.</em></h2></div><p>Explore scholarships for students like you. Use the filters to find a place to start.</p></div>
      <div className="directory-tools"><label className="search-box"><span>⌕</span><input aria-label="Search scholarships" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search scholarships, countries..." /></label>
        <label className="select-wrap"><span className="sr-only">Filter by country</span><select value={country} onChange={(event) => setCountry(event.target.value)}><option>All countries</option><option>UK</option><option>USA</option><option>Germany</option><option>China</option><option>Turkey</option></select><b>⌄</b></label>
        <label className="select-wrap"><span className="sr-only">Filter by degree</span><select value={degree} onChange={(event) => setDegree(event.target.value)}><option>All degrees</option><option>BS</option><option>MS</option><option>PhD</option></select><b>⌄</b></label>
      </div>
      <div className="scholarship-grid">{filtered.length ? filtered.map((item) => <ScholarshipCard item={item} key={item.title} />) : <div className="empty-results">No matches yet. Try another search or filter.</div>}</div>
      <div className="center-action"><span>Showing {filtered.length} opportunities to explore</span><a href="#scholarships" className="text-link">View all scholarships <span>→</span></a></div>
    </section>
    <section className="calculator-promo"><div className="promo-shape"></div><div className="promo-copy"><div className="eyebrow eyebrow-light">02 / Get the numbers</div><h2>Less guessing.<br /><em>More going.</em></h2><p>Check your university merit, convert test scores, or sketch out a budget. A good plan starts with the right numbers.</p><Link className="button button-amber" to="/calculators">Explore the calculators <span>↗</span></Link></div><div className="promo-cards"><Link to="/calculators#merit" className="promo-card"><span className="promo-icon">%</span><div><strong>University merit</strong><small>See where you stand</small></div><b>↗</b></Link><Link to="/calculators#english" className="promo-card"><span className="promo-icon">Aa</span><div><strong>IELTS &amp; PTE scores</strong><small>Find your score match</small></div><b>↗</b></Link><Link to="/calculators#cost" className="promo-card"><span className="promo-icon">¤</span><div><strong>Study-abroad costs</strong><small>Make a budget that works</small></div><b>↗</b></Link></div></section>
    <CreatorProfile />
    <section className="guide-teaser section"><div><div className="eyebrow">03 / A little more guidance</div><h2>Know before<br /><em>you go.</em></h2></div><div className="guide-teaser-right"><p>Application timelines, eligibility, and documents can feel like a lot. Our straightforward guides break it down, one step at a time.</p><Link to="/guide/chevening-scholarship" className="text-link">Read a scholarship guide <span>→</span></Link></div></section>
  </main>;
}

function CreatorProfile() {
  return <section className="creator-section"><div className="creator-inner">
    <div className="creator-photo" aria-label="Profile photo placeholder for Nabi Bakhsh Shahani"><div className="creator-monogram">N<span>B</span></div><div className="creator-photo-label">CREATOR · BUILDER · DREAMER</div></div>
    <div className="creator-copy"><div className="eyebrow eyebrow-light">A note from the creator</div><h2>Hey, I’m Nabi<br /><em>Bakhsh Shahani.</em></h2><p className="creator-lead">BS IT graduate, web app developer, and content creator.</p><p>I built MeritPath to make scholarship and study-abroad planning feel a little less overwhelming. I believe useful tools and clear information can help turn ambition into action.</p><div className="creator-chips"><span>Web app developer</span><span>Content creator</span><span>BS IT graduate</span></div><a className="creator-email" href="mailto:hello@meritpath.example">Say hello <span>↗</span></a></div>
  </div></section>;
}

const bandScale = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [0, 1],
];
function scoreBand(raw, type = "Listening", readingTest = "Academic") {
  const score = Math.max(0, Math.min(40, Number(raw) || 0));
  const scale = type === "Listening" ? bandScale : readingTest === "Academic"
    ? [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [0, 1]]
    : [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [3, 2], [0, 1]];
  return scale.find(([minimum]) => score >= minimum)?.[1] ?? 1;
}

function MeritCalculator() {
  const [scores, setScores] = useState({ school: 85, college: 80, test: 75 });
  const [weights, setWeights] = useState({ school: 10, college: 40, test: 50 });
  const weightTotal = weights.school + weights.college + weights.test;
  const merit = weightTotal ? (scores.school * weights.school + scores.college * weights.college + scores.test * weights.test) / weightTotal : 0;
  const update = (setter, key, value) => setter((current) => ({ ...current, [key]: Number(value) }));
  const rows = [
    { key: "school", label: "Matric / O-Level", help: "Marks as a percentage" },
    { key: "college", label: "Inter / A-Level", help: "Marks as a percentage" },
    { key: "test", label: "Entry test", help: "MDCAT, ECAT, NET, or equivalent" },
  ];
  return <div className="tool-panel" id="merit"><div className="tool-panel-heading"><span className="tool-icon">%</span><div><span className="tool-kicker">01 — UNIVERSITY ADMISSIONS</span><h2>Merit aggregate calculator</h2><p>Enter your scores and adjust each component’s weight.</p></div></div>
    <div className="merit-layout"><div className="input-stack">{rows.map((row) => <div className="merit-row" key={row.key}><div className="field-label"><label htmlFor={`${row.key}-score`}>{row.label}</label><span>{row.help}</span></div><div className="merit-inputs"><input id={`${row.key}-score`} type="number" min="0" max="100" step="0.01" value={scores[row.key]} onChange={(e) => update(setScores, row.key, Math.min(100, Math.max(0, e.target.value)))} /><span>%</span></div><div className="weight-control"><div><span>Weightage</span><strong>{weights[row.key]}%</strong></div><input aria-label={`${row.label} weightage`} type="range" min="0" max="100" value={weights[row.key]} onChange={(e) => update(setWeights, row.key, e.target.value)} /></div></div>)}
      <div className={`weight-total ${weightTotal === 100 ? "" : "weight-warning"}`}>Total weightage: <strong>{weightTotal}%</strong>{weightTotal !== 100 && <span> · Result is normalized to the selected weights.</span>}</div>
    </div><div className="result-card"><span className="result-label">YOUR ESTIMATED AGGREGATE</span><div className="result-number">{merit.toFixed(2)}<span>%</span></div><div className="result-meter"><span style={{ width: `${Math.min(100, merit)}%` }} /></div><p>Use this as a planning estimate. Each university may use a different merit formula.</p><span className="result-stamp">CALCULATED<br />FOR YOU ↗</span></div></div>
  </div>;
}

function EnglishCalculator() {
  const [listening, setListening] = useState(30);
  const [reading, setReading] = useState(30);
  const [test, setTest] = useState("Academic");
  const [exam, setExam] = useState("IELTS");
  const lband = scoreBand(listening, "Listening", test);
  const rband = scoreBand(reading, "Reading", test);
  return <div className="tool-panel" id="english"><div className="tool-panel-heading"><span className="tool-icon">Aa</span><div><span className="tool-kicker">02 — ENGLISH PROFICIENCY</span><h2>IELTS &amp; PTE score converter</h2><p>{exam === "IELTS" ? "Estimate Listening and Reading bands from raw correct answers." : "Compare PTE Academic skill scores with an approximate IELTS equivalent."}</p></div></div>
    <div className="english-tabs"><button className={exam === "IELTS" ? "tab-active" : ""} onClick={() => setExam("IELTS")}>IELTS</button><button className={exam === "PTE" ? "tab-active" : ""} onClick={() => setExam("PTE")}>PTE Academic</button></div>
    {exam === "IELTS" ? <>
      <label className="test-select">Reading test type<select value={test} onChange={(e) => setTest(e.target.value)}><option>Academic</option><option>General Training</option></select></label>
      <div className="english-score-grid">{[["Listening", listening, setListening, lband], ["Reading", reading, setReading, rband]].map(([label, value, setter, band]) => <div className="english-score-card" key={label}><label htmlFor={`${label}-raw`}>{label}</label><div className="raw-score"><input id={`${label}-raw`} type="number" min="0" max="40" value={value} onChange={(e) => setter(Math.min(40, Math.max(0, Number(e.target.value))))} /><span>/ 40 correct</span></div><div className="band-display"><strong>{band.toFixed(1)}</strong><span>estimated band</span></div></div>)}</div>
      <div className="notice-box"><span>i</span><p>Raw-score cutoffs can vary slightly by test version. {test === "Academic" ? "Academic Reading" : "General Training Reading"} uses different thresholds from Listening. Treat this as a guide and confirm with official IELTS resources.</p></div>
    </> : <PteConverter />}
  </div>;
}

function PteConverter() {
  const [listening, setListening] = useState(65);
  const [reading, setReading] = useState(65);
  const equivalent = (score) => {
    if (score >= 86) return 9;
    if (score >= 83) return 8.5;
    if (score >= 79) return 8;
    if (score >= 73) return 7.5;
    if (score >= 65) return 7;
    if (score >= 58) return 6.5;
    if (score >= 50) return 6;
    if (score >= 43) return 5.5;
    if (score >= 36) return 5;
    if (score >= 30) return 4.5;
    return 4;
  };
  return <>
    <div className="english-score-grid">{[["Listening", listening, setListening], ["Reading", reading, setReading]].map(([label, value, setter]) => <div className="english-score-card" key={label}><label htmlFor={`pte-${label}-raw`}>{label}</label><div className="raw-score"><input id={`pte-${label}-raw`} type="number" min="10" max="90" value={value} onChange={(e) => setter(Math.min(90, Math.max(10, Number(e.target.value))))} /><span>/ 90 PTE score</span></div><div className="band-display"><strong>{equivalent(value).toFixed(1)}</strong><span>approx. IELTS equivalent</span></div></div>)}</div>
    <div className="notice-box"><span>i</span><p>PTE Academic reports skill scores on a 10–90 scale, not raw correct answers. This indicative comparison is approximate; score concordance can differ by skill and does not replace either test provider’s official score report.</p></div>
  </>;
}

function CostCalculator() {
  const [country, setCountry] = useState(countries[0].code);
  const [style, setStyle] = useState("moderate");
  const selected = countries.find((item) => item.code === country);
  const multipliers = { budget: 0.72, moderate: 1, comfortable: 1.42 };
  const living = Math.round(selected.living * multipliers[style]);
  const total = selected.tuition + living;
  const format = (amount) => `${selected.currency}${amount.toLocaleString("en-US")}`;
  return <div className="tool-panel" id="cost"><div className="tool-panel-heading"><span className="tool-icon">¤</span><div><span className="tool-kicker">03 — PLAN YOUR BUDGET</span><h2>Study-abroad cost estimator</h2><p>A quick annual estimate to help you start planning.</p></div></div>
    <div className="cost-inputs"><label>Destination<select value={country} onChange={(e) => setCountry(e.target.value)}>{countries.map((item) => <option value={item.code} key={item.code}>{item.country}</option>)}</select></label><label>Living style<select value={style} onChange={(e) => setStyle(e.target.value)}><option value="budget">Budget-conscious</option><option value="moderate">Moderate</option><option value="comfortable">More comfortable</option></select></label></div>
    <div className="cost-results"><div className="cost-total"><span>ESTIMATED ANNUAL TOTAL</span><strong>{format(total)}</strong><small>Tuition + living costs · indicative only</small></div><div className="cost-line"><span>Typical tuition per year</span><strong>{format(selected.tuition)}</strong></div><div className="cost-line"><span>Estimated living expenses</span><strong>{format(living)}</strong></div></div>
    <div className="notice-box"><span>i</span><p>{selected.note} These estimates exclude travel, visa, insurance, and personal expenses. Confirm current costs with your university and official sources.</p></div>
  </div>;
}

function Calculators() {
  const jumpTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return <main className="inner-page"><div className="page-hero"><div className="eyebrow">Tools for your next step</div><h1>Make the numbers<br /><em>work for you.</em></h1><p>Quick, practical calculators to help you plan with a little more confidence.</p></div><div className="calculator-tabs" aria-label="Calculator shortcuts"><button onClick={() => jumpTo("merit")}>Merit aggregate <span>01</span></button><button onClick={() => jumpTo("english")}>IELTS / PTE <span>02</span></button><button onClick={() => jumpTo("cost")}>Study costs <span>03</span></button></div><div className="tools-stack"><MeritCalculator /><EnglishCalculator /><CostCalculator /></div><p className="page-disclaimer">These tools provide estimates for planning purposes and do not replace official university, test-provider, or government information.</p></main>;
}

function GuideDetail() {
  const { slug } = useParams();
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) return <InfoPage title="Guide coming soon" text="We’re preparing this scholarship guide. Browse the directory to discover more opportunities." />;
  return <main className="inner-page guide-page"><div className="guide-top"><Link className="back-link" to="/">← Back to scholarships</Link><span className="guide-country">{guide.country}</span></div><article className="guide-article"><div className="eyebrow">SCHOLARSHIP GUIDE / {guide.country.toUpperCase()}</div><h1>{guide.name}</h1><p className="guide-intro">{guide.detail}</p><div className="deadline-badge"><span>◷</span><div><small>APPLICATION TIMELINE</small><strong>{guide.deadline}</strong></div></div>
    <div className="guide-columns"><div><h2>Who can apply?</h2><p>Always review the latest official criteria before you begin. Requirements may change each year.</p><ul className="check-list">{guide.eligibility.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul><h2>Documents to prepare</h2><ul className="check-list">{guide.documents.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></div><aside className="guide-aside"><span className="aside-icon">✳</span><h3>A good first step</h3><p>Make a personal checklist, confirm each requirement on the official scholarship website, and leave time to gather references and certified documents.</p><Link to="/calculators" className="text-link">Check your numbers <span>→</span></Link></aside></div>
    <div className="source-note"><strong>Before you apply</strong><p>This guide is a starting point, not an official application source. Verify eligibility, dates, benefits, and application steps with the scholarship provider.</p></div></article></main>;
}

function InfoPage({ title, text, children }) {
  return <main className="inner-page info-page"><div className="eyebrow">MERITPATH / INFORMATION</div><h1>{title}</h1><p className="info-intro">{text}</p>{children}</main>;
}

function About() {
  return <InfoPage title="A clearer path forward." text="MeritPath brings scholarships, planning tools, and student-friendly guidance together in one place. Our aim is to make the next step easier to see." >
    <CreatorProfile /><div className="info-body"><h2>Made for curious, ambitious students</h2><p>Finding funding and planning an international education can be complicated. We collect useful starting points and offer practical calculators to help you organize your research.</p><p>MeritPath is an independent educational resource. Scholarship details and costs can change, so always confirm information with official providers.</p></div></InfoPage>;
}
function Contact() {
  return <InfoPage title="Let’s talk." text="Have a question, found something that needs updating, or want to say hello? We’d love to hear from you."><div className="contact-card"><span className="contact-icon">✉</span><div><small>EMAIL US</small><a href="mailto:hello@meritpath.example">hello@meritpath.example</a><p>We’ll get back to you as soon as we can.</p></div></div></InfoPage>;
}
function Privacy() {
  return <InfoPage title="Privacy policy." text="We believe in being clear about how information is handled. This page outlines the current approach for this educational demo."><div className="policy-body"><h2>Information you provide</h2><p>Calculator values are processed in your browser and are not submitted to a server by this demo. If you contact us by email, your email provider handles that message.</p><h2>Cookies and analytics</h2><p>This starter site does not include analytics or advertising trackers. If advertising or analytics are added later, this policy should be updated to explain the services and any consent choices.</p><h2>External websites</h2><p>Scholarship information may change. External websites have their own privacy policies and terms.</p><h2>Questions</h2><p>Contact us at <a href="mailto:hello@meritpath.example">hello@meritpath.example</a>.</p></div></InfoPage>;
}
function Disclaimer() {
  return <InfoPage title="A note on the details." text="MeritPath shares general educational information and planning tools. Nothing here guarantees admission, a scholarship, or a particular test result."><div className="policy-body"><h2>Independent information</h2><p>Scholarship summaries are provided as starting points and are not official offers or application instructions. Eligibility, award values, deadlines, and application procedures may change without notice.</p><h2>Estimates, not guarantees</h2><p>Calculator outputs are indicative estimates. Universities and test providers use their own formulas and scoring rules. Cost estimates vary by programme, city, exchange rate, and individual circumstances.</p><h2>Check official sources</h2><p>Before making a decision or submitting an application, confirm current information with the relevant university, test provider, scholarship administrator, or government website.</p></div></InfoPage>;
}

function App() {
  return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/calculators" element={<Calculators />} /><Route path="/guide/:slug" element={<GuideDetail />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} /><Route path="/privacy" element={<Privacy />} /><Route path="/disclaimer" element={<Disclaimer />} /><Route path="*" element={<InfoPage title="Page not found" text="This page may have moved. Head back to MeritPath to keep exploring." />} /></Routes><Footer /></>;
}

export default App;
