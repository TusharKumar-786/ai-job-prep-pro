import { useState } from "react"
import "../style/interview.scss"
import { useInterview } from "../hooks/userInterview"


const sections = [
  { id: "technical", label: "Technical Questions" },
  { id: "behavioral", label: "Behavioral Questions" },
  { id: "roadmap", label: "Road Map" },
]

const QuestionList = ({ questions }) => (
  <div className="question-list">
    {questions.map((item, index) => (
      <details className="question-card" key={item.question}>
        <summary>
          <span className="badge">Q{index + 1}</span>
          <span className="question-text">{item.question}</span>
        </summary>
        <div className="question-body">
          <h3>Intention</h3>
          <p>{item.intention}</p>
          <h3>Model Answer</h3>
          <p>{item.answer}</p>
        </div>
      </details>
    ))}
  </div>
)

const RoadMap = ({ plan }) => (
  <ol className="roadmap">
    {plan.map((item) => (
      <li key={item.day}>
        <div className="roadmap-head">
          <span className="badge">Day {item.day}</span>
          <h3>{item.focus}</h3>
        </div>
        <ul>
          {item.tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </li>
    ))}
  </ol>
)

const Interview = () => {
  const [activeSection, setActiveSection] = useState("technical")
  const {report} = useInterview()

  const {
    matchScore = 0,
    technicalQuestions = [],
    behavioralQuestions = [],
    skillGaps = [],
    preparationPlan = [],
  } = report

  const counts = {
    technical: `${technicalQuestions.length} questions`,
    behavioral: `${behavioralQuestions.length} questions`,
    roadmap: `${preparationPlan.length} days`,
  }

  const activeLabel = sections.find((section) => section.id === activeSection).label

  return (
    <main className="interview">
      <div className="interview-layout">
        <nav className="interview-nav" aria-label="Report sections">
          <p className="panel-title">Sections</p>
          {sections.map((section) => (
            <button
              type="button"
              key={section.id}
              className={activeSection === section.id ? "nav-item active" : "nav-item"}
              aria-current={activeSection === section.id ? "page" : undefined}
              onClick={() => setActiveSection(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <section className="interview-content">
          <header className="content-header">
            <h1>{activeLabel}</h1>
            <span className="count">{counts[activeSection]}</span>
          </header>

          {/* key resets the open cards and scroll position when the tab changes */}
          <div className="content-scroll" key={activeSection}>
            {activeSection === "technical" && <QuestionList questions={technicalQuestions} />}
            {activeSection === "behavioral" && <QuestionList questions={behavioralQuestions} />}
            {activeSection === "roadmap" && <RoadMap plan={preparationPlan} />}
          </div>
        </section>

        <aside className="interview-sidebar">
          <div className="match">
            <p className="panel-title">Match Score</p>
            <div className="score-ring" style={{ "--score": Number(matchScore) }}>
              <span>{Number(matchScore)}<small>%</small></span>
            </div>
          </div>

          <div className="gaps">
            <p className="panel-title">Skill Gaps</p>
            <ul>
              {skillGaps.map((gap) => (
                <li key={gap.skill} className={`gap ${gap.severity}`}>
                  <span>{gap.skill}</span>
                  <small>{gap.severity}</small>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Interview
