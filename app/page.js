"use client";

import { useMemo, useState } from "react";

const subjects = [
  { name: "Core Mathematics", code: "MATH", lessons: 24, progress: 68, color: "violet" },
  { name: "English Language", code: "ENG", lessons: 18, progress: 42, color: "blue" },
  { name: "Integrated Science", code: "SCI", lessons: 21, progress: 31, color: "green" },
  { name: "Social Studies", code: "SOC", lessons: 16, progress: 75, color: "orange" },
  { name: "Elective Mathematics", code: "EMATH", lessons: 20, progress: 18, color: "pink" },
  { name: "Physics", code: "PHY", lessons: 14, progress: 54, color: "cyan" },
];

const tasks = [
  { title: "Trigonometry: angles of elevation", subject: "Core Mathematics", time: "12 min", tag: "Continue" },
  { title: "Cell structure and function", subject: "Integrated Science", time: "9 min", tag: "New lesson" },
  { title: "Comprehension practice", subject: "English Language", time: "15 min", tag: "Practice" },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);

  const filtered = useMemo(
    () => subjects.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">a</span><span>akora<span className="brand-dot">.</span></span></a>
        <div className="side-label">LEARNING SPACE</div>
        {["Overview", "My subjects", "Practice", "AI tutor", "Study groups"].map((item, i) => (
          <button key={item} className={active === item ? "nav-item selected" : "nav-item"} onClick={() => { setActive(item); setShowQuiz(item === "Practice"); }}>
            <span className="nav-icon">{["⌂", "▦", "✓", "✳", "◎"][i]}</span>{item}
            {item === "AI tutor" && <span className="soon">BETA</span>}
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="streak-card"><span className="flame">✦</span><div><strong>3 day streak</strong><small>Keep your momentum</small></div></div>
          <div className="profile-mini"><div className="avatar">G</div><div><strong>Guest student</strong><small>SHS learner</small></div><span className="more">···</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">a</span> akora<span className="brand-dot">.</span></div>
          <div className="breadcrumb">Your learning space <span>/</span> {active}</div>
          <div className="top-actions"><button className="icon-btn" aria-label="Notifications">♧</button><div className="avatar small">G</div></div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div><div className="eyebrow">MONDAY, YOUR NEXT CHAPTER STARTS HERE</div><h1>Good to have you here<span className="purple">.</span></h1><p>Small steps today. Big results tomorrow.</p></div>
            <div className="week-pill"><span className="week-dot"></span> Week 1 <span className="week-muted">·</span> Keep going</div>
          </section>

          <section className="hero-card">
            <div className="hero-copy"><div className="hero-kicker">YOUR STUDY JOURNEY</div><h2>Make every<br/>study session count.</h2><p>Pick up where you left off, or explore something new.</p><button className="primary-btn" onClick={() => setActive("My subjects")}>Explore subjects <span>↗</span></button></div>
            <div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="book-shape"><span>学</span></div><div className="spark spark-a">✦</div><div className="spark spark-b">✧</div><div className="art-caption">LEARN AT YOUR PACE</div></div>
          </section>

          <section className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Study time</span><span className="stat-icon purple-bg">◷</span></div><strong>4h 20m</strong><small><b className="positive">+12%</b> vs last week</small></div>
            <div className="stat-card"><div className="stat-top"><span>Lessons completed</span><span className="stat-icon blue-bg">✓</span></div><strong>12 <em>/ 30</em></strong><small>Keep building your streak</small></div>
            <div className="stat-card"><div className="stat-top"><span>Practice accuracy</span><span className="stat-icon green-bg">◎</span></div><strong>78<em>%</em></strong><small><b className="positive">+5%</b> this month</small></div>
          </section>

          <section className="section-head"><div><div className="eyebrow">PICK UP THE PACE</div><h2>{active === "Practice" ? "Practice corner" : "Your subjects"}</h2></div><button className="text-btn" onClick={() => setActive("My subjects")}>View all <span>→</span></button></section>
          <div className="search-wrap"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a subject..." /></div>
          <div className="subject-grid">
            {filtered.map((s) => <button className="subject-card" key={s.code} onClick={() => setActive("My subjects")}><div className="subject-top"><span className={"subject-code " + s.color}>{s.code}</span><span className="arrow">↗</span></div><h3>{s.name}</h3><p>{s.lessons} lessons <span>·</span> SHS</p><div className="progress-line"><span style={{width: s.progress + "%"}}></span></div><div className="progress-label"><span>{s.progress}% complete</span><span>{s.progress >= 60 ? "On track" : "In progress"}</span></div></button>)}
          </div>

          <section className="section-head task-heading"><div><div className="eyebrow">A GOOD PLACE TO START</div><h2>Continue learning</h2></div><button className="text-btn" onClick={() => setActive("Practice")}>See practice <span>→</span></button></section>
          <div className="task-list">{tasks.map((task, i) => <div className="task-row" key={task.title}><div className={"task-symbol task-" + i}>{["∠", "◉", "Aa"][i]}</div><div className="task-info"><strong>{task.title}</strong><small>{task.subject} <span>·</span> {task.time}</small></div><span className="task-tag">{task.tag}</span><button className="round-arrow" onClick={() => {setShowQuiz(true); setActive("Practice");}}>→</button></div>)}</div>

          {showQuiz && <section className="quiz-panel"><div className="eyebrow">QUICK PRACTICE · CORE MATHEMATICS</div><h2>Test your understanding</h2><p>If sin θ = 3/5, what is the value of cos θ for an acute angle?</p><div className="answer-options">{["3/5", "4/5", "5/3", "5/4"].map((v) => <button key={v} className={answer === v ? "answer selected-answer" : "answer"} onClick={() => {setAnswer(v); setChecked(false);}}>{v}</button>)}</div><button className="primary-btn" disabled={!answer} onClick={() => setChecked(true)}>Check answer</button>{checked && <p className={answer === "4/5" ? "feedback correct" : "feedback"}>{answer === "4/5" ? "Correct! Great work." : "Not quite. Think about the 3–4–5 right triangle, then try again."}</p>}</section>}

          <footer>Built for curious minds in Ghana <span>·</span> Your progress starts with one lesson.</footer>
        </div>
      </section>
    </main>
  );
}