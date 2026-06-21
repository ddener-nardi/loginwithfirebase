import { createBrowserRouter } from "react-router";
import Login from "../pages/Login";
import LogIn from "../pages/Login/LogIn";
import SignIn from "../pages/Login/SignIn";

export let router = createBrowserRouter([
    {
        path: '/login',
        Component: Login,
        children: [
            {index: true, Component: LogIn},
            {path: 'signin', Component: SignIn}
        ]
    }
])