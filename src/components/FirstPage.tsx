import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const FirstPage: React.FC = () => {
    const navigate = useNavigate();
    return (
        <>
            <Button variant="contained" color="primary">
                Sign Up
            </Button>
            <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate("/login")}
            >
                Log In
            </Button>
        </>
    );
};
