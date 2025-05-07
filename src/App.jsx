import { useState } from 'react'
import Register from './register-page/Register'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './login-page/Login';
import Chat from './chat-ui/Chat';
import Success from './success-page/Success';
import ErrorPage from './error-page/ErrorPage';
import Logout from './logout/Logout';
import Sidebar from './sidebar/Sidebar';
import PrevChat from './prev-chat/PrevChat';
import UserDetails from './user-page/UserDetails';
import HomePage from './home-page/HomePage';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/c/:userId/chat/:sessionId" element={<Chat />} />
          <Route path="/success" element={<Success />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route path="/user-info" element={<UserDetails />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/sidebar" element={<Sidebar />} />
          <Route path="/chat/:id/:chat_id" element={< PrevChat />} />
        </Routes>
      </Router>
    </>

  )
}

export default App
