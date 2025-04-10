import React from "react";
import "./Message.css";

function Message({ sender, text }) {
    return (
        <div className={`message ${sender === "You" ? "sent" : "received"}`}>
            {/* Use innerHTML only for trusted content */}
            <div dangerouslySetInnerHTML={{ __html: text }} />
        </div>
    );
}

export default Message;
