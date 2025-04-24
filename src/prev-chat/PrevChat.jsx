import React, { useState, useEffect } from "react";
import Message from "../chat-ui/Message";
import "../chat-ui/ChatUI.css";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";
import Sidebar from "../sidebar/Sidebar";
import { useParams } from "react-router-dom";

function PrevChat() {
    const [messages, setMessages] = useState([]);
    const { userId, sessionId } = useParams();
    console.log("Chat ID >>>", sessionId);
    console.log("User UUID >>>", id);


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
            const response = await fetch("http://localhost:8082/api/chat/" + userId + "/" + sessionId, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ text: currentInput })
            });

            const data = await response.json();
            const botMessage = { text: data.text, sender: "GeminiGPT" };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages((prev) => [
                ...prev,
                { text: "Failed to get response", sender: "GeminiGPT" }
            ]);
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
                const response = await fetch(`http://localhost:8082/api/chat/get-all/${sessionId}`, {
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
                console.log("Fetched chat messages for session:", sessionId, data);

                // Set messages so UI updates on session change
                setMessages(data);
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };


        fetchMessages(); // Only call if sessionId exists

    }, [sessionId]);




    useEffect(() => {
        hljs.highlightAll();
    }, [messages]);

    return (
        <div className="layout">
            <Sidebar />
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

export default PrevChat;
