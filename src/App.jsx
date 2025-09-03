
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from "./pages/Login"
import Register from './pages/Register'
import TaskList from './pages/TaskList'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import PrivateRoute from './components/PrivateRoute'


function App() {
  
  return (
    <>
          {/* <div className="bg-green-500 text-white p-4 rounded-lg">
  Tailwind is working 🎉
</div>   */}
  
      <Navbar />
      <Routes>
        <Route path='/login' element={ <Login/>} />
        <Route path='/register' element={ <Register/>} />
        <Route path='/' element={
          <ProtectedRoute>
            <TaskList />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  )
}

export default App

