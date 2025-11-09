import { ReactElement } from "react";
import { Navigate } from "react-router-dom";

const isAuthenticated = () => {
    return !!localStorage.getItem("authToken");
};

export const PrivateRoute = ({ children }: { children: ReactElement }) => {
    return isAuthenticated() ? children : <Navigate to="/login" replace />;
};
