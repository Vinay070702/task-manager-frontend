export interface Task {
    id: string;
    title: string;
    description: string;
    status: "pending" | "in-progress" | "completed";
    createdAt: string;
    updatedAt: string;
}

export interface ModifyTaskDialogProps {
    selectedTask: Task | null;
    setSelectedTask: React.Dispatch<React.SetStateAction<Task | null>>;
}

export interface TaskTableProps {
    tasks: Task[];
    onModify: (taskId: string) => void;
    onDelete: (taskId: string) => void;
}
