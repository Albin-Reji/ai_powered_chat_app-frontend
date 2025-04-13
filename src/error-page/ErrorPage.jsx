import React from "react";
import "./ErrorPage.css";
import { useLocation } from "react-router-dom";

const ErrorPage = (props) => {
    const location = useLocation();
    const errorMsg = location.state?.errorMessage || "Something went wrong!!!";
    return (
        <div className="error-container">
            <div className="error-card">
                <h1>Error!!!</h1>
                <p>Oops! {errorMsg}</p>
                <button onClick={() => window.location.href = "/login"}>
                    Please try again..
                </button>
            </div>
        </div>
    );
};

export default ErrorPage;
