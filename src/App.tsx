import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./App.css";
import { Dashboard } from "./components/Dashboard";
import { FirstPage } from "./components/FirstPage";
import { LoginPage } from "./components/LoginPage";
import { MainPage } from "./components/MainPage";
import { PrivateRoute } from "./components/PrivateRoute";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1976d2",
        },
        secondary: {
            main: "#dc004e",
        },
    },
    typography: {
        fontFamily: "Roboto, Arial, sans-serif",
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <div className="App">
                    <header className="App-header">
                        <Routes>
                            <Route path="/" element={<FirstPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route
                                path="/dashboard"
                                element={
                                    <PrivateRoute>
                                        <Dashboard />
                                    </PrivateRoute>
                                }
                            />
                            <Route path="/main" element={<MainPage />} />
                        </Routes>
                    </header>
                </div>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
