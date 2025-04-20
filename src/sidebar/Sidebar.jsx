// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import "./Sidebar.css";

const Sidebar = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8082/api/chat/chat-history")
      .then(response => response.json())
      .then(data => setItems(data))
      .catch(error => console.error("Error fetching sidebar items:", error));
  }, []);

  return (
    <div className="sidebar">
      <div className="sidebar-title">Previous 7 Days</div>
      <ul className="sidebar-list">
        {items.map((item, index) => (
          <li key={index} className="sidebar-item">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
