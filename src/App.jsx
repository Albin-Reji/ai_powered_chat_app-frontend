import { useState } from 'react'
import Register from './register-page/Register'
import { BrowserRouter as Router, Routes, Route, RouterProvider } from 'react-router-dom';
import Login from './login-page/Login';
import Chat from './chat-ui/Chat';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
