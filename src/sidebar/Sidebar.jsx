// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from 'moment'; // Use moment.js for easy date formatting
import "./Sidebar.css";

const Sidebar = () => {
  const [items, setItems] = useState([]);
  const { userId } = useParams();
  const navigate = useNavigate();

  // Helper function to format date labels (e.g., "Today", "Yesterday", etc.)
  const getTimeLabel = (sessionDate) => {
    const today = moment();
    const sessionMoment = moment(sessionDate);
    const daysBetween = today.diff(sessionMoment, 'days');
    console.log("SEESION DATE: " + sessionDate + "  Days Between :" + daysBetween);


    if (daysBetween === 0) {
      return 'Today';
    } else if (daysBetween === 1) {
      q
      return 'Yesterday';
    } else if (daysBetween < 7) {
      return `${daysBetween} days ago`;
    } else if (daysBetween < 14) {
      return 'A week ago';
    } else if (daysBetween < 30) {
      return `${Math.floor(daysBetween / 7)} weeks ago`;
    } else if (daysBetween < 60) {
      return 'A month ago';
    } else {
      return `${Math.floor(daysBetween / 30)} months ago`;
    }
  };


  useEffect(() => {
    fetch(`http://localhost:8082/api/chat/chat-history/${userId}`)
      .then(response => response.json())
      .then(data => {
        // Process the data and generate the formatted items for display
        const formattedItems = data.map(session => {
          // Get the first message text from the user
          const firstMessage = session.messages.find(
            msg => msg.sender === 'You'
          );
          const messageText = firstMessage ? firstMessage.text : "No user message";

          // Get the time label based on session start time
          const timeLabel = getTimeLabel(session.startedAt);

          // Return the formatted label with the first message text
          return {
            timeLabel,
            messageText,
            sessionId: session.sessionId
          };
        });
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
