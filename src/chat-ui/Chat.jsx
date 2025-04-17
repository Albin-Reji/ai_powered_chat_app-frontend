import React, { useState } from "react";
import Message from "./Message";
import "./ChatUI.css";
import { useEffect } from "react";
import hljs from "highlight.js";
import "highlight.js/styles/vs2015.css";;

function Chat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const currentInput = input; // store before clearing
        setInput("");               // ← Clear input immediately
        setIsLoading(true);         // ← Show loading

        // Add user message
        const userMessage = { text: currentInput, sender: "You" };
        setMessages((prev) => [...prev, userMessage]);

        try {
            const token = localStorage.getItem("authToken");

            console.log("The Token Genreated from login : " + token);

            const response = await fetch("http://localhost:8082/api/chat", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ text: currentInput })
            });

            const data = await response.json();
            console.log("THE AUTH TOKEN -->", token);
            console.log("______________________________________________________________________");
            console.log("USERNAME FROM LOCAL STORAGE: " + localStorage.getItem("username"));

            console.log("THE SERVER DATA IS -->", data.text);

            const botMessage = { text: data.text, sender: "GeminiGPT" };
            setMessages((prev) => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages((prev) => [
                ...prev,
                { text: "Failed to get response", sender: "GeminiGPT" }
            ]);
        } finally {
            setIsLoading(false); // ← Hide loading
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend(e);
        }
    };


    useEffect(() => {
        hljs.highlightAll();
    }, [messages]);


    return (
        <div className="chat-container">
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
    );
}

export default Chat;
