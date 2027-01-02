import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router"
import { useAuth } from "../auth/hooks/useAuth"
import "../../styles/landing.scss"

const JOB = "Backend Engineer. Node.js, Express, MongoDB, Docker, REST APIs. 2+ years."

const SKILLS = [
    { name: "Node.js", width: 90, gap: false },
    { name: "MongoDB", width: 78, gap: false },
    { name: "Docker", width: 22, gap: true },
    { name: "System design", width: 38, gap: true },
]

const TARGET_SCORE = 74

/* Small looping demo: a job description is typed, analysed, then the result fills in. */
const Demo = () => {
    const reduceMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const [typed, setTyped] = useState(reduceMotion ? JOB : "")
    const [phase, setPhase] = useState(reduceMotion ? "done" : "typing")
    const [score, setScore] = useState(reduceMotion ? TARGET_SCORE : 0)

    useEffect(() => {
        if (reduceMotion) return

        let stopped = false
        const timers = []
        const later = (fn, ms) => timers.push(setTimeout(fn, ms))

        const countUp = () => {
            const start = performance.now()
            const tick = (now) => {
                if (stopped) return
                const t = Math.min((now - start) / 1400, 1)
                setScore(Math.round(TARGET_SCORE * (1 - Math.pow(1 - t, 3))))
                if (t < 1) requestAnimationFrame(tick)
                else later(run, 6500)
            }
            requestAnimationFrame(tick)
        }

        const run = () => {
            setTyped("")
            setScore(0)
            setPhase("typing")
            let i = 0
            const type = () => {
                if (stopped) return
                i += 1
                setTyped(JOB.slice(0, i))
                if (i < JOB.length) {
                    later(type, 24 + Math.random() * 45)
                } else {
                    later(() => {
                        setPhase("reading")
                        later(() => {
                            setPhase("done")
                            countUp()
                        }, 1300)
                    }, 450)
                }
            }
            later(type, 700)
        }

        later(run, 0)
        return () => {
            stopped = true
            timers.forEach(clearTimeout)
        }
    }, [reduceMotion])

    const done = phase === "done"

    return (
        <div className="demo" aria-hidden="true">
            <div className="demo-row">
                <span className="demo-label">job description</span>
                <p className="demo-typed">
                    {typed}
                    {phase === "typing" && <i className="caret" />}
                </p>
            </div>

            <div className="demo-row">
                <span className="demo-label">resume.pdf</span>
                <p className={`demo-status ${phase === "reading" ? "busy" : ""}`}>
                    {phase === "typing" && "waiting"}
                    {phase === "reading" && "reading"}
                    {done && "read, 1 page"}
                </p>
            </div>

            <div className={`demo-result ${done ? "show" : ""}`}>
                <div className="demo-score">
                    <span className="num">{score}</span>
                    <span className="unit">/ 100 match</span>
                </div>
                <ul>
                    {SKILLS.map((skill, index) => (
                        <li key={skill.name}>
                            <span>{skill.name}</span>
                            <div className="track">
                                <div
                                    className={skill.gap ? "fill gap" : "fill"}
                                    style={{
                                        width: done ? `${skill.width}%` : "0%",
                                        transitionDelay: `${index * 140}ms`,
                                    }}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

const items = [
    { n: "01", title: "A match score", text: "One number for how close your resume is to this particular job post." },
    { n: "02", title: "Your skill gaps", text: "Each missing skill is marked high, medium or low, so you know what to fix first." },
    { n: "03", title: "Questions with answers", text: "Technical and behavioral questions for the role, each with what the interviewer is really checking." },
    { n: "04", title: "A day-by-day plan", text: "A short preparation roadmap built around the gaps it found in your resume." },
]

const steps = [
    "Paste the job description.",
    "Upload your resume as a PDF and write a few lines about yourself.",
    "Read your report. Every past report stays saved in your dashboard.",
]

const Landing = () => {
    const { user } = useAuth()
    const { hash } = useLocation()

    useEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0 })
            return
        }
        const target = document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" })
    }, [hash])

    useEffect(() => {
        const nodes = document.querySelectorAll(".landing .reveal")
        if (!("IntersectionObserver" in window)) {
            nodes.forEach((node) => node.classList.add("in"))
            return
        }
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.15 }
        )
        nodes.forEach((node) => observer.observe(node))
        return () => observer.disconnect()
    }, [])

    const to = user ? "/dashboard" : "/register"
    const label = user ? "Open dashboard" : "Try it with your resume"

    return (
        <main className="landing">
            <section className="hero">
                <div className="hero-copy">
                    <h1>
                        Know what the{" "}
                        <span className="underlined">
                            interviewer
                            <svg viewBox="0 0 220 12" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M2 8 C 40 2, 80 11, 120 6 S 190 3, 218 7" />
                            </svg>
                        </span>{" "}
                        will ask, before you are in the room.
                    </h1>
                    <p>
                        Paste a job description and upload your resume. CareerPilot compares the two, lists
                        the skills you are missing, and writes practice questions and a study plan for that
                        one role.
                    </p>
                    <div className="hero-actions">
                        <Link to={to} className="button primary-button">
                            {label} <span className="arrow">&rarr;</span>
                        </Link>
                        {!user && <Link to="/login" className="text-link">I already have an account</Link>}
                    </div>
                    <p className="fine">PDF resumes only. Reports are saved to your account.</p>
                </div>

                <Demo />
            </section>

            <section id="features" className="block">
                <h2 className="reveal">What you get from one report</h2>
                <ul className="rows">
                    {items.map((item, index) => (
                        <li key={item.n} className="reveal" style={{ transitionDelay: `${index * 70}ms` }}>
                            <span className="n">{item.n}</span>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section id="how-it-works" className="block">
                <h2 className="reveal">How it works</h2>
                <ol className="steps">
                    {steps.map((step, index) => (
                        <li key={step} className="reveal" style={{ transitionDelay: `${index * 90}ms` }}>
                            <span className="n">{index + 1}</span>
                            <p>{step}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="closing reveal">
                <h2>Your next interview is a good reason to start today.</h2>
                <Link to={to} className="button primary-button">
                    {label} <span className="arrow">&rarr;</span>
                </Link>
            </section>

            <footer className="landing-footer">
                <span>CareerPilot AI</span>
                <span>React, Express, MongoDB and the Gemini API</span>
            </footer>
        </main>
    )
}

export default Landing
