import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../Pages/Home/Home";
import Coverage from "../Pages/Coverage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import Rider from "../Pages/Rider/Rider";
import PrivateRoute from "./PrivateRoute";
import SendPercel from "../Pages/SendPercel";


export const router = createBrowserRouter([
    {
        path: '/',

        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/coverage',
                Component: Coverage,
                loader: () => fetch('warehouses.json').then(res => res.json())
            },
            {
                path: '/rider',
                element:
                    <PrivateRoute>
                        <Rider></Rider>
                    </PrivateRoute>
            },
            {
                path: '/send-percel',
                element:
                    <PrivateRoute>
                        <SendPercel></SendPercel>
                    </PrivateRoute>,
                loader: () => fetch('warehouses.json').then(res => res.json())
            }
        ] 
    },
    {
        path: '/',
        Component: AuthLayout,
        children: [
            {
                path: '/login',
                Component: Login
            },
            {
                path: '/register',
                Component: Register
            }
        ]
    }
])

