import React, { useEffect, useState } from "react";

const UserPage = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("http://localhost:8081/api/auth/user-info", {
                    method: "GET",
                    credentials: "include", 
                });


                if (!response.ok) {
                    throw new Error("Failed to fetch user");
                }

                const data = await response.json();
                setUser(data);
            } catch (err) {
                console.error("OAuth user fetch error:", err);
            }
        };

        fetchUser();
    }, []);

    return (
        <div>
            <h2>Welcome to Chat</h2>
            {user ? (
                <div>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <img src={user.picture} alt="Profile" width={50} height={50} />
                </div>
            ) : (
                <p>Loading user info...</p>
            )}
        </div>
    );
};

export default UserPage;
