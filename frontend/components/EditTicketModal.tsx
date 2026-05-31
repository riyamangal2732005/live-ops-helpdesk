"use client";

import { useState } from "react";
import { Ticket } from "@/types/ticket";
import { form } from "framer-motion/client";

interface Props {
    ticket: Ticket;
    onClose: () => void;
    onSave: (updatedTicket: Ticket) => void;
}

export default function EditTicketModal({
    ticket, onClose, onSave
} : Props){

    const [formData, setFormData] = useState(ticket);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value,
        });
    };

    const handleSave = () => {
        onSave(formData);
    }
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70">
            <div className="w-full max-w-lg rounded-2xl bg-slate-900 p-8">
                <h2 className="mb-4 text-2xl font-bold text-white">
                    Ticket #{ticket.id}
                </h2>

                <div className="grid gap-4">
                    {/* customer read only data */}
                    <input
                        value={ticket.customer}
                        disabled
                        className="rounded-xl bg-slate-800 px-4 py-3 text-slate-400"
                    />

                    {/* issue */}
                    <input
                        name="issue"
                        value={formData.issue}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white"
                    />

                    {/* status */}
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white"
                    >
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                    </select>

                    {/* priority */}
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white"
                    >   
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                    </select>

                    {/* assigned to */}
                    <input 
                        name="assignedTo"
                        value={formData.assignedTo}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white"
                    />

                    <textarea 
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="h-32 rounded-xl bg-slate-800 px-4 py-3 text-white"
                    />
                </div>

                <div>
                    <button 
                        onClick={onClose}
                        className="rounded-xl bg-slate-700 px-5 py-3 text-white"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        className="rounded-xl bg-blue-600 px-5 py-3 text-white"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}