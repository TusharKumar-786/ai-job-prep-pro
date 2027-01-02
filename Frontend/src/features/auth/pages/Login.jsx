import "../auth.form.scss"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import { useAuth } from "../hooks/useAuth"

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        const message = await handleLogin({ email, password })
        if (message) return setError(message)
        navigate("/dashboard")
    }

    if (loading) {
        return <main className="auth"><p>Loading...</p></main>
    }

    return (
        <main className="auth">
            <div className="form-container">
                <h1>Log in</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p role="alert">{error}</p>}

                    <button className="button primary-button">Log in</button>
                </form>

                <p className="auth-footer">
                    New here? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </main>
    )
}

export default Login
