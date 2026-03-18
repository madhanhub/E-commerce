import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './Home.jsx'
import Shoedetails from './shoedetails.jsx'
import Aboutus from './Aboutus.jsx'
import Register from './authentication/Register.jsx'
import Login from './authentication/login.jsx'
import Menubar from './menubar.jsx'
import Cart from './cart.jsx'



const router = createBrowserRouter(
  [
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/shoedetails/:id',
      element:<Shoedetails/>
    },
    {
      path:'/menubar',
      element: <Menubar/>
    },
    {
      path:'/aboutus',
      element: <Aboutus/>
    },
    {
      path:'/register',
      element: <Register/>
    },
    {
      path:'/login',
      element: <Login/>
    },
    {
      path:'/cart',
      element:<Cart/>
    }
  ]
);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)
