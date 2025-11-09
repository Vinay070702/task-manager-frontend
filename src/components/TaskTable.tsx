import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
} from "@mui/material";
import { Task } from "./Dashboard";

interface TaskTableProps {
    tasks: Task[];
    onModify: (taskId: string) => void;
    onDelete: (taskId: string) => void;
}

export const TaskTable: React.FC<TaskTableProps> = ({
    tasks,
    onModify,
    onDelete,
}) => {
    return (
        <TableContainer
            component={Paper}
            sx={{ maxWidth: 900, margin: "auto", mt: 2 }}
        >
            <Table>
                <TableHead sx={{ backgroundColor: "lightgray" }}>
                    <TableRow>
                        <TableCell>Task ID</TableCell>
                        <TableCell>Title</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Created At</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {tasks.map((task) => (
                        <TableRow key={task.id}>
                            <TableCell>{task.id}</TableCell>
                            <TableCell>{task.title}</TableCell>
                            <TableCell>{task.description}</TableCell>
                            <TableCell>{task.status}</TableCell>
                            <TableCell>{task.createdAt}</TableCell>
                            <TableCell>{task.updatedAt}</TableCell>
                            <TableCell>
                                <Button
                                    sx={{ mt: 1 }}
                                    variant="contained"
                                    onClick={() => onModify(task.id)}
                                >
                                    modify
                                </Button>
                                <Button
                                    sx={{ mt: 1 }}
                                    variant="contained"
                                    color="error"
                                    onClick={() => onDelete(task.id)}
                                >
                                    Delete
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
