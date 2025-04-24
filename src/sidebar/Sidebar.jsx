import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import "./Sidebar.css";

const Sidebar = ({ refreshTrigger, currentSessionId }) => {
    const [items, setItems] = useState([]);
    const { userId } = useParams();
    const navigate = useNavigate();

    const getTimeLabel = (sessionDate) => {
        return moment(sessionDate).fromNow(true);
    };

    useEffect(() => {
        fetch(`http://localhost:8082/api/chat/chat-history/${userId}`)
            .then(res => res.json())
            .then(data => {
                const formattedItems = data
                    .map(session => {
                        const firstMessage = session.messages.find(msg => msg.sender === "You");
                        return {
                            sessionId: session.sessionId,
                            messageText: firstMessage ? firstMessage.text : "No message",
                            timeLabel: getTimeLabel(session.startedAt),
                            startedAt: session.startedAt
                        };
                    })
                    .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt));
                setItems(formattedItems);
            })
            .catch(err => console.error("Sidebar fetch error:", err));
    }, [refreshTrigger, userId]);

    const handleItemClick = (id) => {
        navigate(`/c/${userId}/chat/${id}`);
    };

    return (
        <div className="sidebar">
            <div className="sidebar-title">Previous 7 Days</div>
            <ul className="sidebar-list">
                {items.map((item, idx) => (
                    <li
                        key={idx}
                        className={`sidebar-item ${item.sessionId === currentSessionId ? "active" : ""}`}
                        onClick={() => handleItemClick(item.sessionId)}
                    >
                        <span className="time-label">{item.timeLabel}</span>: {item.messageText}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;
