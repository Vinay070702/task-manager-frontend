import {
    Button,
    Dialog,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from "@mui/material";
import React from "react";
import { Navbar } from "./Navbar";
import { TaskTable } from "./TaskTable";
import { ModifyTaskDialogProps, Task } from "./interfaces";

export const Dashboard: React.FC = () => {
    const [tasks, setTasks] = React.useState<Task[]>([]);
    const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);
    const fetchTasks = async () => {
        const token = localStorage.getItem("authToken");
        const response = await fetch("http://localhost:3000/tasks", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (response.ok) {
            const data = await response.json();
            setTasks(data);
        }
    };
    React.useEffect(() => {
        fetchTasks();
    }, [selectedTask]);
    const handleModify = (taskId: string) => {
        console.log("Modify task:", taskId);
        setSelectedTask(tasks.find((task) => task.id === taskId) || null);
    };
    return (
        <div>
            <Navbar />
            <Typography variant="h4" sx={{ mt: 3, mb: 2 }} align="center">
                Dashboard
            </Typography>
            <Button>Create Item</Button>
            <TaskTable
                tasks={tasks}
                onModify={handleModify}
                onDelete={() => {}}
            />
            <ModifyTaskDialog
                selectedTask={selectedTask}
                setSelectedTask={setSelectedTask}
            />
        </div>
    );
};

const ModifyTaskDialog: React.FC<ModifyTaskDialogProps> = ({
    selectedTask,
    setSelectedTask,
}) => (
    <Dialog open={Boolean(selectedTask)} onClose={() => setSelectedTask(null)}>
        {selectedTask && (
            <div>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Modify Task
                </Typography>
                <form>
                    <TextField
                        label="Title"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={selectedTask.title}
                        onChange={(e) =>
                            setSelectedTask({
                                ...selectedTask,
                                title: e.target.value,
                            })
                        }
                    />
                    <TextField
                        label="Description"
                        variant="outlined"
                        fullWidth
                        margin="normal"
                        value={selectedTask.description}
                        onChange={(e) =>
                            setSelectedTask({
                                ...selectedTask,
                                description: e.target.value,
                            })
                        }
                    />
                    <FormControl fullWidth margin="normal">
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={selectedTask.status}
                            onChange={(e) =>
                                setSelectedTask({
                                    ...selectedTask,
                                    status: e.target.value,
                                })
                            }
                        >
                            <MenuItem value="pending">Pending</MenuItem>
                            <MenuItem value="in-progress">In Progress</MenuItem>
                            <MenuItem value="completed">Completed</MenuItem>
                        </Select>
                    </FormControl>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={async () => {
                            // Handle task modification
                            const token = localStorage.getItem("authToken");
                            const updateRes = await fetch(
                                `http://localhost:3000/tasks/${selectedTask?.id}`,
                                {
                                    method: "PATCH",
                                    headers: {
                                        "Content-Type": "application/json",
                                        Authorization: `Bearer ${token}`,
                                    },
                                    body: JSON.stringify(selectedTask),
                                }
                            );
                            if (updateRes.ok) {
                                console.log("Task updated successfully");
                            } else {
                                console.error("Failed to update task");
                            }
                            console.log("Task modified:", selectedTask);
                            setSelectedTask(null);
                        }}
                    >
                        Save Changes
                    </Button>
                </form>
            </div>
        )}
    </Dialog>
);
