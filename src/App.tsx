
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Otp from './pages/Otp'

function App() {
  

  return (
    <>
      <Routes>
        <Route path="['*','/']" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
      </Routes>
    </>
  )
}

export default App
