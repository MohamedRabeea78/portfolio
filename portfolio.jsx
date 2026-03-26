import { useState, useEffect, useRef } from "react";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#060810;--surface:#0d1120;--border:rgba(99,179,237,0.12);
  --accent:#63b3ed;--accent2:#68d391;--accent3:#fc8181;
  --text:#e2e8f0;--muted:#4a5568;--dim:#718096;
  --glow:rgba(99,179,237,0.15);
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'JetBrains Mono',monospace;overflow-x:hidden}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--accent);border-radius:2px}

.noise{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.025;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
  background-size:200px 200px}

.grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:linear-gradient(rgba(99,179,237,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(99,179,237,.03) 1px,transparent 1px);
  background-size:60px 60px}

.orb{position:fixed;border-radius:50%;filter:blur(120px);pointer-events:none;z-index:0}
.orb1{width:600px;height:600px;background:rgba(99,179,237,.06);top:-100px;right:-100px}
.orb2{width:400px;height:400px;background:rgba(104,211,145,.04);bottom:10%;left:-100px}

nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:1.25rem 3rem;
  display:flex;justify-content:space-between;align-items:center;
  background:rgba(6,8,16,.85);backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border)}
.nav-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.1rem;
  color:var(--accent);letter-spacing:-.02em}
.nav-links{display:flex;gap:2.5rem}
.nav-links a{color:var(--muted);font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;
  text-decoration:none;transition:color .2s;cursor:pointer}
.nav-links a:hover{color:var(--accent)}
.nav-status{display:flex;align-items:center;gap:.5rem;font-size:.68rem;color:var(--accent2)}
.status-dot{width:6px;height:6px;background:var(--accent2);border-radius:50%;animation:blink 2s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

main{position:relative;z-index:1}

/* HERO */
.hero{min-height:100vh;display:flex;align-items:center;padding:8rem 3rem 4rem;max-width:1100px;margin:0 auto}
.hero-inner{width:100%}
.hero-tag{display:inline-flex;align-items:center;gap:.6rem;
  border:1px solid var(--border);border-radius:2rem;padding:.35rem 1rem;
  font-size:.65rem;letter-spacing:.15em;color:var(--dim);text-transform:uppercase;margin-bottom:2.5rem}
.tag-icon{color:var(--accent);font-size:.8rem}
.hero-name{font-family:'Syne',sans-serif;font-weight:800;
  font-size:clamp(3rem,8vw,6.5rem);line-height:1;letter-spacing:-.04em;
  color:#fff;margin-bottom:1.5rem}
.hero-name .line2{color:var(--accent);display:block}
.hero-desc{font-size:.85rem;line-height:1.9;color:var(--dim);max-width:520px;margin-bottom:3rem}
.hero-desc em{color:var(--accent2);font-style:normal}
.hero-cta{display:flex;gap:1rem;flex-wrap:wrap}
.btn-primary{padding:.75rem 2rem;background:var(--accent);color:#060810;
  font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;letter-spacing:.05em;
  border:none;border-radius:.4rem;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-block}
.btn-primary:hover{background:#90cdf4;transform:translateY(-2px);box-shadow:0 8px 30px rgba(99,179,237,.3)}
.btn-ghost{padding:.75rem 2rem;background:transparent;color:var(--text);
  font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;letter-spacing:.05em;
  border:1px solid var(--border);border-radius:.4rem;cursor:pointer;transition:all .2s;text-decoration:none;display:inline-block}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent)}
.hero-stats{display:flex;gap:3rem;margin-top:4rem;padding-top:3rem;border-top:1px solid var(--border)}
.stat-val{font-family:'Syne',sans-serif;font-weight:800;font-size:2rem;color:var(--accent);display:block}
.stat-label{font-size:.65rem;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-top:.25rem}

/* SECTIONS */
section{padding:6rem 3rem;max-width:1100px;margin:0 auto}
.sec-header{margin-bottom:3.5rem}
.sec-num{font-size:.65rem;color:var(--accent);letter-spacing:.2em;text-transform:uppercase;margin-bottom:.75rem}
.sec-title{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(1.8rem,4vw,2.8rem);
  color:#fff;letter-spacing:-.03em}
.sec-title span{color:var(--accent)}

/* SKILLS */
.skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.25rem}
.skill-group{background:var(--surface);border:1px solid var(--border);border-radius:.75rem;padding:1.5rem;
  transition:border-color .2s}
.skill-group:hover{border-color:rgba(99,179,237,.3)}
.skill-group-title{font-family:'Syne',sans-serif;font-weight:700;font-size:.8rem;
  color:var(--accent);letter-spacing:.1em;text-transform:uppercase;margin-bottom:1rem;
  display:flex;align-items:center;gap:.5rem}
.skill-tags{display:flex;flex-wrap:wrap;gap:.5rem}
.skill-tag{padding:.3rem .75rem;background:rgba(99,179,237,.08);border:1px solid rgba(99,179,237,.15);
  border-radius:.3rem;font-size:.7rem;color:var(--text);transition:all .2s}
.skill-tag:hover{background:rgba(99,179,237,.15);color:var(--accent)}
.skill-tag.green{background:rgba(104,211,145,.08);border-color:rgba(104,211,145,.15)}
.skill-tag.green:hover{background:rgba(104,211,145,.15);color:var(--accent2)}
.skill-tag.red{background:rgba(252,129,129,.08);border-color:rgba(252,129,129,.15)}
.skill-tag.red:hover{background:rgba(252,129,129,.15);color:var(--accent3)}

/* PROJECTS */
.projects-grid{display:grid;gap:1.5rem}
.project-card{background:var(--surface);border:1px solid var(--border);border-radius:1rem;
  padding:2rem;transition:all .25s;position:relative;overflow:hidden}
.project-card::before{content:'';position:absolute;inset:0;
  background:linear-gradient(135deg,rgba(99,179,237,.04) 0%,transparent 60%);
  opacity:0;transition:opacity .3s}
.project-card:hover{border-color:rgba(99,179,237,.3);transform:translateY(-3px);
  box-shadow:0 20px 60px rgba(0,0,0,.4)}
.project-card:hover::before{opacity:1}
.project-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1rem;gap:1rem}
.project-name{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;color:#fff}
.project-badge{padding:.25rem .7rem;border-radius:2rem;font-size:.62rem;font-weight:600;
  letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;flex-shrink:0}
.badge-ai{background:rgba(99,179,237,.15);color:var(--accent);border:1px solid rgba(99,179,237,.25)}
.badge-ml{background:rgba(104,211,145,.15);color:var(--accent2);border:1px solid rgba(104,211,145,.25)}
.badge-cp{background:rgba(252,129,129,.12);color:var(--accent3);border:1px solid rgba(252,129,129,.2)}
.project-desc{font-size:.78rem;line-height:1.8;color:var(--dim);margin-bottom:1.25rem}
.project-metrics{display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1.25rem}
.metric{display:flex;align-items:center;gap:.4rem;font-size:.7rem;color:var(--accent2)}
.metric::before{content:'↑';font-size:.65rem}
.project-stack{display:flex;flex-wrap:wrap;gap:.4rem}
.tech-pill{padding:.2rem .6rem;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:.25rem;font-size:.65rem;color:var(--muted)}

/* EXPERIENCE */
.exp-timeline{position:relative;padding-left:2rem}
.exp-timeline::before{content:'';position:absolute;left:0;top:0;bottom:0;
  width:1px;background:linear-gradient(to bottom,var(--accent),transparent)}
.exp-item{position:relative;padding-bottom:3rem}
.exp-item:last-child{padding-bottom:0}
.exp-dot{position:absolute;left:-2.35rem;top:.3rem;
  width:10px;height:10px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 12px var(--accent)}
.exp-date{font-size:.65rem;color:var(--accent);letter-spacing:.1em;text-transform:uppercase;margin-bottom:.4rem}
.exp-role{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;color:#fff;margin-bottom:.15rem}
.exp-org{font-size:.75rem;color:var(--dim);margin-bottom:.75rem}
.exp-points{list-style:none;display:flex;flex-direction:column;gap:.4rem}
.exp-points li{font-size:.75rem;color:var(--muted);line-height:1.7;padding-left:1rem;position:relative}
.exp-points li::before{content:'▸';position:absolute;left:0;color:var(--accent);font-size:.65rem}

/* ACHIEVEMENTS */
.ach-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem}
.ach-card{background:var(--surface);border:1px solid var(--border);border-radius:.75rem;
  padding:1.5rem;transition:all .2s}
.ach-card:hover{border-color:rgba(99,179,237,.3);transform:translateY(-2px)}
.ach-icon{font-size:1.75rem;margin-bottom:.75rem}
.ach-title{font-family:'Syne',sans-serif;font-weight:700;font-size:.9rem;color:#fff;margin-bottom:.4rem}
.ach-desc{font-size:.72rem;color:var(--dim);line-height:1.6}

/* CERTS */
.cert-list{display:flex;flex-direction:column;gap:.75rem}
.cert-item{display:flex;align-items:center;justify-content:space-between;
  padding:1rem 1.5rem;background:var(--surface);border:1px solid var(--border);
  border-radius:.6rem;transition:border-color .2s;gap:1rem}
.cert-item:hover{border-color:rgba(99,179,237,.3)}
.cert-name{font-size:.8rem;color:var(--text);font-weight:500}
.cert-org{font-size:.68rem;color:var(--dim);margin-top:.15rem}
.cert-date{font-size:.65rem;color:var(--accent);white-space:nowrap}

/* CONTACT */
.contact-inner{background:var(--surface);border:1px solid var(--border);border-radius:1.25rem;
  padding:3rem;text-align:center}
.contact-title{font-family:'Syne',sans-serif;font-weight:800;font-size:2rem;color:#fff;margin-bottom:1rem}
.contact-sub{font-size:.82rem;color:var(--dim);line-height:1.8;max-width:480px;margin:0 auto 2rem}
.contact-links{display:flex;justify-content:center;flex-wrap:wrap;gap:1rem}
.contact-link{display:flex;align-items:center;gap:.6rem;padding:.75rem 1.5rem;
  background:rgba(99,179,237,.08);border:1px solid rgba(99,179,237,.2);
  border-radius:.5rem;color:var(--accent);font-size:.75rem;text-decoration:none;transition:all .2s}
.contact-link:hover{background:rgba(99,179,237,.15);transform:translateY(-2px)}

footer{text-align:center;padding:2rem 3rem;border-top:1px solid var(--border);
  font-size:.65rem;color:var(--muted);letter-spacing:.08em}

/* ANIMATIONS */
.fade-in{animation:fadeUp .6s ease forwards;opacity:0}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.d1{animation-delay:.1s}.d2{animation-delay:.2s}.d3{animation-delay:.3s}.d4{animation-delay:.4s}

@media(max-width:768px){
  nav{padding:1rem 1.5rem}
  .nav-links{display:none}
  .hero,.section{padding:5rem 1.5rem 3rem}
  section{padding:4rem 1.5rem}
  .hero-stats{flex-wrap:wrap;gap:1.5rem}
  .cert-item{flex-direction:column;align-items:flex-start}
}
`;

const NAV_ITEMS = ["About","Skills","Projects","Experience","Achievements","Contact"];

const SKILLS = [
  {title:"⚙️ Backend & Systems",tags:["Java","Spring Boot","RESTful APIs","Docker","MySQL","SOLID"],c:""},
  {title:"🤖 AI & Machine Learning",tags:["Python","TensorFlow","PyTorch","YOLOv8","Scikit-learn","Keras","LightGBM","XGBoost"],c:"green"},
  {title:"📊 Data & NLP",tags:["Pandas","NumPy","OpenCV","Hugging Face","NLTK","SpaCy","ARIMA","Prophet"],c:"green"},
  {title:"☁️ Cloud & DevOps",tags:["Azure ML","Docker","MLflow","FastAPI","Git","Google AutoML","Jupyter"],c:""},
  {title:"🏆 Competitive Programming",tags:["C++","Algorithms","Data Structures","Problem Solving","2000+ Problems"],c:"red"},
  {title:"🧠 Software Engineering",tags:["OOP","Design Patterns","Software Architecture","Unit Testing","Agile","Scrum"],c:""},
];

const PROJECTS = [
  {
    name:"DiagnoRay DentAI",badge:"AI / CV",badgeClass:"badge-ai",
    desc:"Graduation project — AI-powered dental disease diagnosis from panoramic X-ray images. Trained YOLOv8 instance segmentation to detect 8 dental conditions. Full-stack application with real-time doctor communication and result visualization.",
    metrics:["86% detection accuracy","30% faster diagnosis","Outperforms YOLOv5 & Faster R-CNN by 6%"],
    stack:["YOLOv8","Python","OpenCV","FastAPI","React"]
  },
  {
    name:"Disease Prediction & Recommendation System",badge:"ML",badgeClass:"badge-ml",
    desc:"ML-based system predicting 30+ diseases from 40+ user-reported symptoms. Recommends personalized medications, diets, and workout routines using SVC and Random Forest.",
    metrics:["94% classification accuracy","30+ diseases covered","Personalized recommendations"],
    stack:["Python","Scikit-learn","SVC","Random Forest","Pandas"]
  },
  {
    name:"CO₂ Emission Prediction",badge:"ML",badgeClass:"badge-ml",
    desc:"Predictive models using vehicular parameters to estimate CO₂ emissions for policymakers and sustainable transport planning.",
    metrics:["99% prediction accuracy","Supports policy decisions"],
    stack:["Python","Scikit-learn","Supervised Learning","Seaborn"]
  },
  {
    name:"ICPC Community Platform",badge:"Community",badgeClass:"badge-cp",
    desc:"Structured roadmap and learning materials for ECPC & ACPC contest preparation. Documented community history, curated problem sets, organized internal contests.",
    metrics:["Guided teams to ECPC/ACPC Finals","Improved team progression"],
    stack:["C++","Competitive Programming","Community Building"]
  },
];

const EXPERIENCE = [
  {
    date:"May 2024 – Sep 2024",
    role:"Data Science Intern",org:"Digital Egypt Pioneers Initiative (DEPI) — Menoufia, Egypt",
    points:["Built ML solutions for healthcare challenges using real-world datasets.","Improved data processing pipeline speed by 40% through feature engineering.","Earned Microsoft AI/Data Science Engineer certification."]
  },
  {
    date:"Sep 2024 – Oct 2024",
    role:"Machine Learning Intern",org:"National Telecommunication Institute (NTI) — Cairo, Egypt",
    points:["Built a classification model to predict accident severity using structured data.","Improved model accuracy by 15% via feature selection and hyperparameter tuning.","Generated insights to prioritize emergency response strategies."]
  },
  {
    date:"Jan 2023 – Jan 2025",
    role:"Competitive Programming Coach & Problem Setter",org:"ICPC College Community — October 6 University",
    points:["Taught advanced algorithms and data structures to 50+ students.","Guided teams to qualify for ECPC and ACPC national contests.","Designed problems, judged contests, and prepared training materials.","Served as Coach, Assistant Coordinator, and Problem Setter/Judge."]
  },
];

const ACHIEVEMENTS = [
  {icon:"🏆",title:"ECPC Finalist 2024",desc:"Reached the Egyptian Collegiate Programming Contest Finals, representing October 6 University."},
  {icon:"🎯",title:"ECPC Finalist 2023",desc:"Two-time ECPC finalist — consistent top-tier competitive programming performance."},
  {icon:"🌍",title:"ACPC Co-Coach 2025",desc:"Co-coached a team at the Africa & Arab Collegiate Programming Contest 2025."},
  {icon:"⚡",title:"Codeforces Expert",desc:"Solved 2000+ algorithmic problems across Codeforces, LeetCode, VJudge, and AtCoder."},
];

const CERTS = [
  {name:"AI Data Science – Microsoft Machine Learning Engineer",org:"Digital Egypt Pioneers Initiative (DEPI)",date:"Jan 2025"},
  {name:"Machine Learning for Data Analysis",org:"National Telecommunication Institute (NTI)",date:"Oct 2024"},
  {name:"Supervised Learning with scikit-learn",org:"DataCamp",date:"Aug 2024"},
];

export default function Portfolio() {
  const [active, setActive] = useState("About");

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"});
    setActive(id);
  };

  return (
    <>
      <style>{G}</style>
      <div className="noise"/>
      <div className="grid-bg"/>
      <div className="orb orb1"/><div className="orb orb2"/>

      <nav>
        <div className="nav-logo">MR.</div>
        <div className="nav-links">
          {NAV_ITEMS.map(n=>(
            <a key={n} onClick={()=>scrollTo(n)} style={{color:active===n?"var(--accent)":""}}>{n}</a>
          ))}
        </div>
        <div className="nav-status"><span className="status-dot"/>Open to Work</div>
      </nav>

      <main>
        {/* HERO */}
        <div className="hero" id="about">
          <div className="hero-inner">
            <div className="hero-tag fade-in d1">
              <span className="tag-icon">◈</span>AI Engineer & Backend Developer
            </div>
            <h1 className="hero-name fade-in d2">
              Mohamed<span className="line2">Rabie.</span>
            </h1>
            <p className="hero-desc fade-in d3">
              Building intelligent systems at the intersection of <em>Machine Learning</em> and scalable backend engineering.
              Competitive programmer, AI researcher, and community builder based in <em>Cairo, Egypt</em>.
            </p>
            <div className="hero-cta fade-in d4">
              <a href="mailto:mohamedrabeea558@gmail.com" className="btn-primary">Get in Touch</a>
              <a href="https://github.com/MohamedRabeea78" target="_blank" className="btn-ghost">View GitHub</a>
            </div>
            <div className="hero-stats fade-in d4">
              {[["2000+","Algo Problems Solved"],["86%","DentAI Accuracy"],["94%","Disease Pred. Accuracy"],["2×","ECPC Finalist"]].map(([v,l])=>(
                <div key={l}><span className="stat-val">{v}</span><div className="stat-label">{l}</div></div>
              ))}
            </div>
          </div>
        </div>

        {/* SKILLS */}
        <section id="skills">
          <div className="sec-header">
            <div className="sec-num">01 — Skills</div>
            <h2 className="sec-title">Technical <span>Arsenal</span></h2>
          </div>
          <div className="skills-grid">
            {SKILLS.map(s=>(
              <div className="skill-group" key={s.title}>
                <div className="skill-group-title">{s.title}</div>
                <div className="skill-tags">
                  {s.tags.map(t=><span key={t} className={`skill-tag ${s.c}`}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="sec-header">
            <div className="sec-num">02 — Projects</div>
            <h2 className="sec-title">Featured <span>Work</span></h2>
          </div>
          <div className="projects-grid">
            {PROJECTS.map(p=>(
              <div className="project-card" key={p.name}>
                <div className="project-header">
                  <div className="project-name">{p.name}</div>
                  <span className={`project-badge ${p.badgeClass}`}>{p.badge}</span>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-metrics">
                  {p.metrics.map(m=><span key={m} className="metric">{m}</span>)}
                </div>
                <div className="project-stack">
                  {p.stack.map(t=><span key={t} className="tech-pill">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="sec-header">
            <div className="sec-num">03 — Experience</div>
            <h2 className="sec-title">Professional <span>Journey</span></h2>
          </div>
          <div className="exp-timeline">
            {EXPERIENCE.map(e=>(
              <div className="exp-item" key={e.role}>
                <div className="exp-dot"/>
                <div className="exp-date">{e.date}</div>
                <div className="exp-role">{e.role}</div>
                <div className="exp-org">{e.org}</div>
                <ul className="exp-points">
                  {e.points.map(p=><li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements">
          <div className="sec-header">
            <div className="sec-num">04 — Achievements</div>
            <h2 className="sec-title">Awards & <span>Recognition</span></h2>
          </div>
          <div className="ach-grid">
            {ACHIEVEMENTS.map(a=>(
              <div className="ach-card" key={a.title}>
                <div className="ach-icon">{a.icon}</div>
                <div className="ach-title">{a.title}</div>
                <div className="ach-desc">{a.desc}</div>
              </div>
            ))}
          </div>

          <div style={{marginTop:"3rem"}}>
            <div className="sec-num" style={{marginBottom:"1.25rem"}}>Certifications</div>
            <div className="cert-list">
              {CERTS.map(c=>(
                <div className="cert-item" key={c.name}>
                  <div><div className="cert-name">{c.name}</div><div className="cert-org">{c.org}</div></div>
                  <div className="cert-date">{c.date}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="contact-inner">
            <div style={{fontSize:"2.5rem",marginBottom:"1rem"}}>✦</div>
            <div className="contact-title">Let's Build Something</div>
            <p className="contact-sub">
              Open to AI engineering roles, ML research positions, and backend development opportunities.
              Based in Cairo — available remotely worldwide.
            </p>
            <div className="contact-links">
              {[
                {icon:"✉",label:"mohamedrabeea558@gmail.com",href:"mailto:mohamedrabeea558@gmail.com"},
                {icon:"⌥",label:"LinkedIn",href:"https://linkedin.com/in/mohamed-rabie-6247862b6"},
                {icon:"◈",label:"GitHub",href:"https://github.com/MohamedRabeea78"},
                {icon:"☎",label:"+20 106 762 9743",href:"tel:+201067629743"},
              ].map(l=>(
                <a key={l.label} href={l.href} target="_blank" className="contact-link">
                  <span>{l.icon}</span>{l.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        © 2025 Mohamed Rabie — AI Engineer & Backend Developer — Cairo, Egypt
      </footer>
    </>
  );
}
