import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const loginHandler = async () => {
        if (loading) return; // 🚫 prevent spam clicks
        setError("");
        setLoading(true);

        try {
            const res = await API.post("/auth/login", {
                email,
                password,
            });

            // ✅ store token (your backend sends only token)
            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");
        } catch (err) {
            // 🎯 handle rate limit separately
            if (err.response?.status === 429) {
                setError("Too many attempts. Please wait and try again.");
            } else if (err.response?.status === 401) {
                setError("Invalid email or password");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Sign In</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && (
                    <p className="auth-error">
                        {error}
                    </p>
                )}

                <button
                    className="auth-btn"
                    onClick={loginHandler}
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="auth-link" onClick={() => navigate("/register")}>
                    New here? Register
                </p>
            </div>
        </div>
    );
};

export default Login;
