import { useState } from 'react'
import Register from './register-page/Register'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './login-page/Login';
import Chat from './chat-ui/Chat';
import Success from './success-page/Success';
import ErrorPage from './error-page/ErrorPage';
import UserPage from './user-page/Userpage';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/success" element={<Success />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route path="/user-info" element={<UserPage />} />
        </Routes>
      </Router>
    </>

  )
}

export default App
