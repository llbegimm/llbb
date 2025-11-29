import React from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import { MyRouter } from './components/Router'

function App() {
  return (
    <div>
    <RouterProvider router={MyRouter}/>


    </div>
  )
}

export default App