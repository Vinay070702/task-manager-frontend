import { Button, TextField } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";

export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleLogin = async () => {
        const response = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                username: username,
                password: password,
            },
        });
        console.log(response.headers);
        if (response.ok) {
            localStorage.setItem(
                "authToken",
                response.headers.get("token") || ""
            );
            navigate("/dashboard");
        }
    };

    return (
        <>
            <h2>Login Page</h2>
            <TextField
                label="Username"
                variant="outlined"
                margin="normal"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <TextField
                label="Password"
                variant="outlined"
                type="password"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <Button variant="contained" color="primary" onClick={handleLogin}>
                Log In
            </Button>
        </>
    );
};
