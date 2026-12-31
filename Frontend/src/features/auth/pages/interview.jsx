import { useState } from "react"
import "../style/interview.scss"

// Sample data for previewing the page. Pass the API response as the `report` prop.
const sampleReport = {
  matchScore: 85,
  technicalQuestions: [
    {
      question: 'Can you explain how JSON Web Tokens (JWT) work and how you implemented secure authentication in your AI Job Prep Pro project?',
      intention: 'To test the candidate\'s understanding of stateless authentication, security best practices, and practical implementation experience.',
      answer: 'JWT is an open standard for securely transmitting information as a JSON object. It consists of a header, payload, and signature. In my project, upon successful login, the server generates a signed JWT using a secret key and sends it to the client. The client stores it and sends it back in the Authorization header for protected routes. The backend verifies the token middleware before granting access to sensitive endpoints.'
    },
    {
      question: 'How do you handle asynchronous operations and error management in Node.js and Express.js?',
      intention: 'To evaluate backend development proficiency and understanding of asynchronous JavaScript mechanics.',
      answer: 'In Node.js, asynchronous operations are handled using Promises and async/await syntax. For error management in Express, I use try-catch blocks within async controller functions and pass any caught errors to the centralized error-handling middleware using the next() function to ensure consistent API response formats.'
    },
    {
      question: 'What is the difference between SQL and NoSQL databases, and why did you choose MongoDB for your SaaS application?',
      intention: 'To assess database design choices and understanding of data modeling principles.',
      answer: 'SQL databases are relational and use structured schemas with tables, whereas NoSQL databases like MongoDB are non-relational and store data in flexible, JSON-like documents. I chose MongoDB for my AI SaaS application because the data structures for user profiles, generated notes, and credit history can evolve rapidly, and document storage allows for easy nesting and quick retrieval.'
    }
  ],
  behavioralQuestions: [
    {
      question: 'Tell me about a time when you had to learn a new technology quickly to complete a project.',
      intention: 'To evaluate the candidate\'s adaptability, learning speed, and self-motivation.',
      answer: 'When building my AI Job Prep Pro project, I needed to implement dynamic PDF generation using Puppeteer, a tool I hadn\'t used before. I dedicated an evening to reading the official documentation, looking up common implementation patterns, and building a small prototype. This allowed me to successfully integrate PDF generation into the main application within a couple of days.'
    },
    {
      question: 'How do you prioritize your tasks when working on multiple features or projects simultaneously?',
      intention: 'To assess time management, organization, and stress handling capabilities.',
      answer: 'I prioritize tasks by evaluating their impact on the core functionality and urgency. I break down large features into smaller, manageable tasks and use a to-do list or kanban board to track progress. This ensures that I address critical blockers first while maintaining a steady development pace.'
    }
  ],
  skillGaps: [
    {
      skill: 'Docker and Containerization',
      severity: 'medium'
    },
    {
      skill: 'Advanced PostgreSQL and Indexing',
      severity: 'low'
    },
    {
      skill: 'Automated Testing (Jest / Mocha)',
      severity: 'medium'
    }
  ],
  preparationPlan: [
    {
      day: 1,
      focus: 'Core JavaScript and Node.js Architecture',
      tasks: [
        'Revise event loop, closures, and asynchronous JavaScript concepts',
        'Practice building custom Express middleware for logging and error handling',
        'Review RESTful API design principles'
      ]
    },
    {
      day: 2,
      focus: 'React.js State Management and Hooks',
      tasks: [
        'Brush up on React lifecycle and custom hooks',
        'Review state management patterns and performance optimization',
        'Practice building reusable form components'
      ]
    },
    {
      day: 3,
      focus: 'Database Management and Security',
      tasks: [
        'Review MongoDB aggregation pipelines and indexing',
        'Practice SQL queries and relational database concepts',
        'Strengthen knowledge on JWT security, password hashing with bcrypt, and environment variable management'
      ]
    },
    {
      day: 4,
      focus: 'Data Structures and Algorithms',
      tasks: [
        'Solve common array and string manipulation problems in Java',
        'Review time and space complexity analysis',
        'Practice basic searching and sorting algorithms'
      ]
    },
    {
      day: 5,
      focus: 'Mock Interviews and Project Walkthroughs',
      tasks: [
        'Prepare a concise 2-minute overview of AI Job Prep Pro and AI Exam Notes Generator',
        'Practice answering behavioral questions using the STAR method',
        'Simulate a technical interview covering system design and debugging'
      ]
    }
  ]
}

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

const Interview = ({ report = sampleReport }) => {
  const [activeSection, setActiveSection] = useState("technical")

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
