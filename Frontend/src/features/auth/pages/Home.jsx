
import { useState, useRef } from "react"
import "../style/home.scss"
import { useInterview } from "../hooks/userInterview"
import { useNavigate } from "react-router"

const Home = () => {
    const { loading, generateReport, reports } = useInterview()

    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeName, setResumeName] = useState("")
    const [error, setError] = useState("")
    const resumeInputRef = useRef(null)

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        try {
            const resumeFile = resumeInputRef.current.files[0]

            if (!resumeFile) {
                setError("Please upload your resume (PDF).")
                return
            }
            setError("")

            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            })

            navigate(`/interview/${data._id}`)

        } catch (err) {
            console.error("Report generation failed:", err)
            setError(err.response?.data?.message || "Could not generate the report. Please try again.")
        }
    }

    return (
        <main className="home">
            <div className="interview-input-group">

                <div className="left">
                    <label htmlFor="jobDescription">
                        Job Description
                    </label>

                    <textarea
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        name="jobDescription"
                        id="jobDescription"
                        placeholder="Enter Job Description Here..."
                    />
                </div>

                <div className="right">

                    <div className="input-group">
                        <p>
                            Resume{" "}
                            <small className="highlight">
                                (Use Resume and Self Description Together for best results)
                            </small>
                        </p>

                        <label className="file-label" htmlFor="resume">
                            {resumeName ? "Change Resume" : "Upload Resume"}
                        </label>
                        {resumeName && <span className="file-name">{resumeName}</span>}

                        <input
                            ref={resumeInputRef}
                            hidden
                            type="file"
                            name="resume"
                            id="resume"
                            accept=".pdf"
                            onChange={(e) => setResumeName(e.target.files[0]?.name || "")}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="selfDescription">
                            Self Description
                        </label>

                        <textarea
                            value={selfDescription}
                            onChange={(e) => setSelfDescription(e.target.value)}
                            name="selfDescription"
                            id="selfDescription"
                            placeholder="Describe Yourself in a few Sentences..."
                        />
                    </div>

                    {error && <p className="form-error" role="alert">{error}</p>}

                    <button
                        onClick={handleGenerateReport}
                        className="button primary-button"
                        disabled={loading}
                    >
                        {loading ? "Generating..." : "Generate Interview Report"}
                    </button>

                </div>

                {reports.length > 0 && (
                    <section className="recent-reports">
                        <h2>My Recent Interview Plans</h2>

                        <ul className="reports-list">
                            {reports.map((report) => (
                                <li
                                    key={report._id}
                                    className="report-item"
                                    onClick={() => navigate(`/interview/${report._id}`)}
                                >
                                    <h3>
                                        {report.title || "Untitled Position"}
                                    </h3>

                                    <p className="report-meta">
                                        Generated on{" "}
                                        {new Date(report.createdAt).toLocaleDateString()}
                                    </p>
                                    <p className={`match-score ${report.matchScore >= 80 ? 'score--high': report.matchScore >= 60 ? 'score--mid': 'score-low' }`}>Match Score{typeof report.matchScore === "number" ? `: ${report.matchScore}%` : ""}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

            </div>
        </main>
    )
}

export default Home
