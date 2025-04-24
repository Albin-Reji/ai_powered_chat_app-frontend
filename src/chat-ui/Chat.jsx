import React, { useState, useEffect } from "react";
import Message from "./Message";
import "./ChatUI.css";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";
import Sidebar from "../sidebar/Sidebar";
import { useParams } from "react-router-dom";

function Chat() {
    const [messages, setMessages] = useState([]);
    const { userId, sessionId } = useParams();
    const [refreshCount, setRefreshCount] = useState(0);

    console.log("USER SESSION ID IS" + JSON.stringify(sessionId))
    console.log("USER UUID IN CHAT JSX IS" + JSON.stringify(userId))
    localStorage.setItem("userId", userId)
    const [chatData, setChatData] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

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
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ text: currentInput })
            });

            const data = await response.json();
            const botMessage = { text: data.text, sender: "Ai" };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages((prev) => [
                ...prev,
                { text: "Failed to get response", sender: "Ai" }
            ]);
            setRefreshCount((prev) => prev + 1);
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

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const token = localStorage.getItem("authToken");
                const response = await fetch("http://localhost:8082/api/chat/get-all/" + sessionId, {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch messages");
                }

                const data = await response.json();
                console.log(data);
                setMessages(data);
                setRefreshCount((prev) => prev + 1);
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };

        // Initial fetch
        fetchMessages();

        // Poll every 3 seconds
        const interval = setInterval(fetchMessages, 5000);

        // Cleanup interval on unmount
        return () => clearInterval(interval);
    }, [sessionId]);  // Also rerun effect if sessionId changes


    useEffect(() => {
        hljs.highlightAll();
    }, [messages]);

    return (
        <div className="layout">
            <Sidebar key={refreshCount} />
            <div className="chat-container" >
                <div className="chat-header">GeminiGPT</div>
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
