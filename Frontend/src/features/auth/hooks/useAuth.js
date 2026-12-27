import { useContext } from "react"
import { AuthContext } from "../auth.context"
import { login, register, logout } from "../services/auth.api"

export const useAuth = () => {
    const { user, setUser, loading } = useContext(AuthContext)

    // returns "" on success, otherwise the error message
    const run = async (request) => {
        try {
            const data = await request()
            setUser(data.user ?? null)
            return ""
        } catch (err) {
            return err.response?.data?.message || "Something went wrong"
        }
    }

    const handleLogin = (values) => run(() => login(values))
    const handleRegister = (values) => run(() => register(values))
    const handleLogout = () => run(logout)

    return { user, loading, handleLogin, handleRegister, handleLogout }
}
