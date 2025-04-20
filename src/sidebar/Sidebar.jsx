// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const [items, setItems] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    fetch("http://localhost:8082/api/chat/chat-history")
      .then(response => response.json())
      .then(data => setItems(data))
      .catch(error => console.error("Error fetching sidebar items:", error));
  }, []);


  const handleItemClick = (chat_id) => {


    console.log("id is ::::::::::" + id);

    const userUUID = localStorage.getItem("userUUID");
    console.log("USER UUID in Sidebar >>>", userUUID);
    navigate(`/chat/${id}/${chat_id}`);
  };


  return (
    <div className="sidebar">
      <div className="sidebar-title">Previous 7 Days</div>
      <ul className="sidebar-list">
        {items.map((item, index) => (
          <li
            key={index}
            className="sidebar-item"
            onClick={() => handleItemClick(index)}  // Handle item click
          >{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
