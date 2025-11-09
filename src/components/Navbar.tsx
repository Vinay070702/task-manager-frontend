import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export const Navbar: React.FC = () => {
    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography
                    variant="h6"
                    component="div"
                    sx={{ flexGrow: 1, flexDirection: "row", display: "flex" }}
                >
                    Task Manager
                </Typography>
                <Button
                    color="inherit"
                    onClick={() => {
                        localStorage.removeItem("authToken");
                        window.location.href = "/login";
                    }}
                >
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    );
};
