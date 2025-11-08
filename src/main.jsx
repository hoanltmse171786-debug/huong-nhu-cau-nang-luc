
import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './pages/RootLayout.jsx'
import Home from './pages/Home.jsx'
import Capacity from './pages/Capacity.jsx'
import Needs from './pages/Needs.jsx'
import Journey from './pages/Journey.jsx'
import Conclusion from './pages/Conclusion.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'nang-luc', element: <Capacity /> },
      { path: 'nhu-cau', element: <Needs /> },
      { path: 'vi-sao', element: <Journey /> },
      { path: 'ket-luan', element: <Conclusion /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
