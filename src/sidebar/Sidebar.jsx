import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import "./Sidebar.css";
import Swal from 'sweetalert2';

const Sidebar = ({ refreshTrigger, currentSessionId }) => {
    const [items, setItems] = useState([]);
    const [openDropdown, setOpenDropdown] = useState(null);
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

    const toggleDropdown = (sessionId) => {
        setOpenDropdown(prev => (prev === sessionId ? null : sessionId));
    };




    const handleDelete = (sessionId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This will permanently delete the session.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:8082/api/chat/delete/chat-session/${sessionId}`, {
                    method: 'DELETE',
                })
                    .then((res) => {
                        if (res.ok) {
                            Swal.fire('Deleted!', 'Session has been deleted.', 'success');
                            setItems(prevItems => prevItems.filter(item => item.sessionId !== sessionId));
                            setOpenDropdown(null);
                        } else {
                            throw new Error("Failed to delete session.");
                        }
                    })
                    .catch((err) => {
                        console.error("Delete error:", err);
                        Swal.fire('Error', 'Failed to delete session.', 'error');
                    });
            }
        });
    };




    const handleCreateNewSession = () => {
        fetch(`http://localhost:8081/api/auth/new-session/${userId}`, {
            method: 'POST'
        })
            .then(res => {
                if (!res.ok) throw new Error('Failed to create new session');
                return res.json();
            })
            .then(data => {
                const sessionId = data.sessionId;
                navigate(`/c/${userId}/chat/${sessionId}`);
            })
            .catch(err => {
                console.error("New session error:", err);
                alert("Error creating new session.");
            });
    };



    return (
        <div className="sidebar">
            <button className="add-button" onClick={handleCreateNewSession}>
                ＋
            </button>

            <div className="sidebar-title">Previous 7 Days</div>

            <ul className="sidebar-list">
                {items.map((item, idx) => (
                    <li
                        key={idx}
                        className={`sidebar-item ${item.sessionId === currentSessionId ? "active" : ""}`}
                    >
                        <div className="sidebar-content" onClick={() => handleItemClick(item.sessionId)}>
                            <span className="time-label">{item.timeLabel}</span>: {item.messageText}
                        </div>
                        <a
                            href="#"
                            className="options-anchor"
                            onClick={(e) => {
                                e.preventDefault();
                                toggleDropdown(item.sessionId);
                            }}
                        >
                            ...
                        </a>
                        {openDropdown === item.sessionId && (
                            <div className="dropdown-menu">
                                <a

                                    className="dropdown-item delete"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleDelete(item.sessionId);
                                    }}
                                >
                                    Delete
                                </a>
                            </div>


                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;
