import { createBrowserRouter } from "react-router"
import Layout from "./components/Layout"
import Landing from "./features/landing/Landing"
import Login from "./features/auth/pages/Login"
import Register from "./features/auth/pages/Register"
import Protected from "./features/auth/components/Protected"
import Home from "./features/auth/pages/Home"
import Interview from "./features/auth/pages/interview"

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: "/", element: <Landing /> },
            { path: "/login", element: <Login /> },
            { path: "/register", element: <Register /> },
            { path: "/dashboard", element: <Protected><Home /></Protected> },
            { path: "/interview/:interviewId", element: <Protected><Interview /></Protected> },
        ],
    },
])
