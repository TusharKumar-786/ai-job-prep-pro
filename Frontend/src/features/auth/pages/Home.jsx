import { useState, useRef } from "react"
import "../style/home.scss"
import { useInterview } from "../hooks/userInterview"
import { useNavigate } from "react-router"
const Home = () => {
    const { loading, generateReport} = useInterview()
    const [jobDescription,setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()
    
const handleGenerateReport = async () => {
    try {
        const resumeFile = resumeInputRef.current.files[0]

        if (!resumeFile) {
            alert("Please upload your resume.")
            return
        }

        const data = await generateReport({
            jobDescription,
            selfDescription,
            resumeFile
        })

        navigate(`/interview/${data._id}`)

    } catch (err) {
        console.error("Report generation failed:", err)
    }
}


  return (
    <>
    <main className="home">
        <div className="interview-input-group">

        <div className="left">
            <label htmlFor="jobDescription">Job Description</label>
            <textarea  onChange={(e) =>{setJobDescription(e.target.value)}}  name="jobDescription" id="jobDescription" placeholder="'Enter Job Description Here.."></textarea>
        </div>
        <div className="right">
            <div className="input-group">
                <p>Resume <small className="highlight">(Use Resume and Self Description Together for best results)</small></p>
                <label className="file-label" htmlFor="resume"> Upload Resume</label>
                <input ref={resumeInputRef} hidden type="file" name="resume" id="resume" accept=".pdf" />
            </div>
            <div className="input-group">
                <label  htmlFor="selfDescription">Self Description</label>
                <textarea onChange={(e) =>{setSelfDescription(e.target.value)}} name="selfDescription" id="selfDescription" placeholder="Describe YourSelf in a few Sentences.."></textarea>
            </div>
            <button onClick={handleGenerateReport} className="button primary-button">Generate Interview Report</button>
        </div>
        </div>
    </main>
    
    </>
  )
}

export default Home