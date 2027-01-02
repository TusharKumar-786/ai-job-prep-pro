import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router"
import { useAuth } from "../features/auth/hooks/useAuth"
import "../styles/navbar.scss"

const Navbar = () => {
    const { user, loading, handleLogout } = useAuth()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    const closeMenu = () => setOpen(false)

    const onLogout = async () => {
        await handleLogout()
        closeMenu()
        navigate("/")
    }

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="brand" onClick={closeMenu} aria-label="CareerPilot AI home">
                    <img src="/careerpilot-logo.svg" alt="CareerPilot AI" />
                </Link>

                <button
                    type="button"
                    className="menu-toggle"
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                    onClick={() => setOpen((value) => !value)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
                    <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
                    <Link to="/#features" onClick={closeMenu}>Features</Link>
                    <Link to="/#how-it-works" onClick={closeMenu}>How it works</Link>
                    {user && <NavLink to="/dashboard" onClick={closeMenu}>Dashboard</NavLink>}

                    <div className="nav-actions">
                        {loading ? null : user ? (
                            <>
                                <span className="user-chip" title={user.email}>
                                    <span className="avatar">
                                        {(user.username || user.email || "U").charAt(0).toUpperCase()}
                                    </span>
                                    {user.username || "Account"}
                                </span>
                                <button type="button" className="button ghost-button" onClick={onLogout}>
                                    Log out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="button ghost-button" onClick={closeMenu}>Log in</Link>
                                <Link to="/register" className="button primary-button" onClick={closeMenu}>Sign up</Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
