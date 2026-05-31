"use client";
import { useState } from "react";

interface Props{
    isOpen: boolean;
    onClose: () => void;
    onCreate: (ticket: any) => void;
}

export default function CreateTicketModal({
    isOpen,
    onClose,
    onCreate,    
}: Props){
    const [formData, setFormData] = useState({
        customer: "",
        issue: "",
        status: "Open",
        priority: "Medium",
        assignedTo: "",
        notes: "",
    });

    if(!isOpen) return null;

    const handleChange = (
        e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = () => {
        onCreate(formData);
        setFormData({
            customer: "",
            issue: "",
            status: "Open",
            priority: "Medium",
            assignedTo: "",
            notes: "",
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
            <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
                <h2 className="mb-6 text-3xl font-bold text-white">
                    Create Ticket
                </h2>

                <div className="grid gap-4">
                    <input 
                        name="customer"
                        placeholder="Customer"
                        value={formData.customer}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
                    />

                    <input 
                        name="issue"
                        placeholder="Issue"
                        value={formData.issue}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
                    />

                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                    </select>

                    <input 
                        name="assignedTo"
                        placeholder="Assigned To"
                        value={formData.assignedTo}
                        onChange={handleChange}
                        className="rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
                    />

                    <textarea 
                        name="notes"
                        placeholder="Notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="h-32 rounded-xl bg-slate-800 px-4 py-3 text-white outline-none"
                    />
                </div>

                <div className="mt-8 flex justify-end gap-4">

                    <button onClick={onClose} className="rounded-xl bg-slate-700 px-5 py-3 text-white">
                        Cancel
                    </button>

                    <button onClick={handleSubmit} className="rounded-xl bg-slate-700 px-5 py-3 text-white">
                        Create Ticket
                    </button>
                </div>
            </div>
        </div>
    )
}