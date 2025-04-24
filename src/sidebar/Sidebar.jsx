// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from 'moment'; // Use moment.js for easy date formatting
import "./Sidebar.css";

const Sidebar = () => {
  const [items, setItems] = useState([]);
  const { userId } = useParams();
  const navigate = useNavigate();

  const getTimeLabel = (sessionDate) => {
    console.log("CURRENT DATE IS :" + sessionDate);

    return moment(sessionDate).fromNow(true); // e.g., "3 days ago", "a month ago"
  };



  useEffect(() => {
    fetch(`http://localhost:8082/api/chat/chat-history/${userId}`)
      .then(response => response.json())
      .then(data => {
        const formattedItems = data
          .map(session => {
            const firstMessage = session.messages.find(
              msg => msg.sender === 'You'
            );
            const messageText = firstMessage ? firstMessage.text : "No user message";
            const timeLabel = getTimeLabel(session.startedAt);

            return {
              sessionId: session.sessionId,
              messageText,
              timeLabel,
              startedAt: session.startedAt // 🔥 Keep this raw date for sorting
            };
          })
          .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt)); // 🔄 Sort by recency

        setItems(formattedItems);
      })
      .catch(error => console.error("Error fetching sidebar items:", error));
  }, [userId]);


  const handleItemClick = (chat_id) => {
    navigate(`/c/${userId}/chat/${chat_id}`);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-title">Previous 7 Days</div>
      <ul className="sidebar-list">
        {items.map((item, index) => (
          <li
            key={index}
            className="sidebar-item"
            onClick={() => handleItemClick(item.sessionId)}  // Handle item click
          >
            <span className="time-label">{item.timeLabel}</span>: {item.messageText}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
