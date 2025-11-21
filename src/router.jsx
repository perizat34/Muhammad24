import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Profiles from './pages/Profiles'



const myRouter = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
            {
                path:"",
                element:<Home/>

            },
            {
                path:"about",
                element:<About/>
            },
            {
                path:"service",
                element:<Service/>
            },
            {
                path:"profiles",
                element:<Profiles/>
            }
        ]
    }
])

export default myRouter
    