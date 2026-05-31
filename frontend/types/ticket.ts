export interface Ticket {
    id: string;
    customer: string;
    issue: string;
    status: "Open" | "In Progress" | "Resolved";
    priority: "Low" | "Medium" | "High";
    assignedTo: string;
    notes: string,
    lockedBy: string | null;
}