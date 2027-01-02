
import { useState } from "react"
import "../style/interview.scss"
import { useInterview } from "../hooks/userInterview"
import { useNavigate } from "react-router"

const sections = [
    { id: "technical", label: "Technical Questions" },
    { id: "behavioral", label: "Behavioral Questions" },
    { id: "roadmap", label: "Road Map" },
]

const QuestionList = ({ questions = [] }) => {
    if (!questions.length) {
        return <p>No questions available.</p>
    }

    return (
        <div className="question-list">
            {questions.map((item, index) => (
                <details className="question-card" key={item.question || index}>
                    <summary>
                        <span className="badge">Q{index + 1}</span>
                        <span className="question-text">
                            {item.question}
                        </span>
                    </summary>

                    <div className="question-body">
                        <h3>Intention</h3>
                        <p>{item.intention || "Not available"}</p>

                        <h3>Model Answer</h3>
                        <p>{item.answer || "Not available"}</p>
                    </div>
                </details>
            ))}
        </div>
    )
}

const RoadMap = ({ plan = [] }) => {
    if (!plan.length) {
        return <p>No preparation roadmap available.</p>
    }

    return (
        <ol className="roadmap">
            {plan.map((item, index) => (
                <li key={item.day || index}>
                    <div className="roadmap-head">
                        <span className="badge">
                            Day {item.day}
                        </span>
                        <h3>{item.focus}</h3>
                    </div>

                    <ul>
                        {(item.tasks || []).map((task, taskIndex) => (
                            <li key={taskIndex}>{task}</li>
                        ))}
                    </ul>
                </li>
            ))}
        </ol>
    )
}

const Interview = () => {
    const [activeSection, setActiveSection] = useState("technical")

    const { report, loading } = useInterview()
    const navigate = useNavigate()

    // Loading state
    if (loading) {
        return (
            <main className="interview">
                <div className="loading-screen">
                    <h2>Generating Your Interview Report...</h2>
                    <p>Please wait while we prepare your interview plan.</p>
                </div>
            </main>
        )
    }

    // Handle missing report
    if (!report) {
        return (
            <main className="interview">
                <div className="loading-screen">
                    <h2>Interview Report Not Found</h2>
                    <p>Please generate an interview report first.</p>

                    <button
                        className="button primary-button"
                        onClick={() => navigate("/dashboard")}
                    >
                        Go to Dashboard
                    </button>
                </div>
            </main>
        )
    }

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

    const activeLabel = sections.find(
        (section) => section.id === activeSection
    )?.label

    return (
        <main className="interview">
            <div className="interview-layout">

                {/* Navigation */}
                <nav className="interview-nav" aria-label="Report sections">
                    <p className="panel-title">Sections</p>

                    {sections.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={
                                activeSection === section.id
                                    ? "nav-item active"
                                    : "nav-item"
                            }
                            aria-current={
                                activeSection === section.id
                                    ? "page"
                                    : undefined
                            }
                            onClick={() => setActiveSection(section.id)}
                        >
                            {section.label}
                        </button>
                    ))}
                </nav>

                {/* Main Content */}
                <section className="interview-content">
                    <header className="content-header">
                        <h1>{activeLabel}</h1>

                        <span className="count">
                            {counts[activeSection]}
                        </span>
                    </header>

                    <div className="content-scroll" key={activeSection}>

                        {activeSection === "technical" && (
                            <QuestionList
                                questions={technicalQuestions}
                            />
                        )}

                        {activeSection === "behavioral" && (
                            <QuestionList
                                questions={behavioralQuestions}
                            />
                        )}

                        {activeSection === "roadmap" && (
                            <RoadMap plan={preparationPlan} />
                        )}

                    </div>
                </section>

                {/* Sidebar */}
                <aside className="interview-sidebar">

                    {/* Match Score */}
                    <div className="match">
                        <p className="panel-title">Match Score</p>

                        <div
                            className="score-ring"
                            style={{
                                "--score": Number(matchScore) || 0
                            }}
                        >
                            <span>
                                {Number(matchScore) || 0}
                                <small>%</small>
                            </span>
                        </div>
                    </div>

                    {/* Skill Gaps */}
                    <div className="gaps">
                        <p className="panel-title">Skill Gaps</p>

                        <ul>
                            {skillGaps.map((gap, index) => (
                                <li
                                    key={gap.skill || index}
                                    className={`gap ${gap.severity || ""}`}
                                >
                                    <span>{gap.skill}</span>
                                    <small>{gap.severity}</small>
                                </li>
                            ))}
                        </ul>

                        {!skillGaps.length && (
                            <p>No skill gaps available.</p>
                        )}
                    </div>

                </aside>
            </div>
        </main>
    )
}

export default Interview
