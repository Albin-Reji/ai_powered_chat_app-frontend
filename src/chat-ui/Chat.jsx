import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Message from "./Message";
import Sidebar from "../sidebar/Sidebar";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";
import "./ChatUI.css";

function Chat() {
    const navigate = useNavigate();
    const { userId, sessionId } = useParams();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);
    const [refreshCount, setRefreshCount] = useState(0);

    useEffect(() => {
        setMessages([]); // Clear messages on session change

        const fetchMessages = async () => {
            try {
                const token = localStorage.getItem("authToken");
                const res = await fetch(`http://localhost:8082/api/chat/get-all/${sessionId}`, {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!res.ok) throw new Error("Failed to fetch messages");
                const data = await res.json();
                setMessages(data);
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };

        fetchMessages();
    }, [sessionId]);

    useEffect(() => {
        hljs.highlightAll();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const currentInput = input;
        setInput("");
        setIsLoading(true);

        const userMessage = { text: currentInput, sender: "You" };
        setMessages((prev) => [...prev, userMessage]);

        try {
            const token = localStorage.getItem("authToken");

            const response = await fetch(`http://localhost:8082/api/chat/${userId}/${sessionId}`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ text: currentInput }),
            });

            const data = await response.json();
            const botMessage = { text: data.text, sender: "Ai" };
            setMessages((prev) => [...prev, botMessage]);

            if (!showSidebar) setShowSidebar(true);
            setRefreshCount((prev) => prev + 1); // Trigger sidebar refresh

        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend(e);
        }
    };

    const fetchUserDetails = async () => {
        try {
            const token = localStorage.getItem("authToken");
            console.log("USER TOKEN ::" + token);
            console.log("USER ID ::" + userId);
            const res = await fetch(`http://localhost:8081/api/auth/user/${userId}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },

            });

            if (!res.ok) throw new Error("Failed to fetch user details");
            const data = await res.json();
            return data;
        } catch (error) {
            console.error("Error fetching user details:", error);
            return null;
        }
    };
    const [userDetails, setUserDetails] = useState(null);
    const [showUserModal, setShowUserModal] = useState(false);

    const handleSidebarToggle = async () => {
        const data = await fetchUserDetails();
        if (data) {
            navigate("/user-info", { state: { user: data } });
        }
    };


    return (
        <div className="layout">
            <Sidebar refreshTrigger={refreshCount} currentSessionId={sessionId} />
            <div className="chat-container">
                <div className="chat-header">
                    <span className="chat-title">GeminiGPT</span>
                    <div className="profile-section" onClick={handleSidebarToggle}>
                        <img
                            src="/default-avatar.png" // Replace with actual avatar logic if available
                            alt="Profile"
                            className="profile-avatar"
                        />
                    </div>
                </div>

                <div className="chat-body">
                    {messages.map((msg, index) => (
                        <Message key={index} sender={msg.sender} text={msg.text} />
                    ))}
                    {isLoading && (
                        <div className="message received loading">
                            <p><i><span className="dot-flashing"></span> Thinking...</i></p>
                        </div>
                    )}
                </div>
                <form className="chat-input" onSubmit={handleSend}>
                    <textarea
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={1}
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading}>➤</button>
                </form>
            </div>
        </div>
    );
}

export default Chat;
