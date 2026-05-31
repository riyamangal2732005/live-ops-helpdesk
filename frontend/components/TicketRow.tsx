"use client";

import { Ticket } from "@/types/ticket";


interface Props {
    ticket: Ticket;
    onEdit: (ticket: Ticket) => void;
}

export default function TicketRow({ticket, onEdit}: Props){

    const priorityColors = {
        Low: "bg-emerald-500/20 text-emerald-400",
        Medium: "bg-yellow-500/20 text-yellow-400",
        High: "bg-orange-500/20 text-orange-400",
        Critical: "bg-red-500/20 text-red-400",
    };

    const statusColors = {
        Open: "bg-blue-500/20 text-blue-400",
        "In Progress": "bg-purple-500/20 text-purple-400",
        Resolved : "bg-emerald-500/20 text-emerald-400",
    };

    const isLocked = !!ticket.lockedBy;

    return (
        <tr className={`
        border-t border-slate-800 transition-all duration-300
        ${
          isLocked
            ? "bg-slate-800/40 opacity-60"
            : "hover:bg-slate-800/40"
            }
        `}
        >
            {/* id */}
            <td className="px-6 py-5 text-white font-medium">
                #{ticket.id}
            </td>

            {/* customer */}
            <td className="px-6 py-5 text-slate-300">
                {ticket.customer}
            </td>

            {/* issue */}
            <td className="max-w-xs px-6 py-5 text-slate-300">
                {ticket.issue}
            </td>

            {/* status */}
            <td className="px-6 py-5">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[ticket.status]}`}>
                    {ticket.status}
                </span>
            </td>

            {/* priority */}
            <td className="px-6 py-5">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityColors[ticket.priority]}`}>
                    {ticket.priority}
                </span>
            </td>

            {/* assigned to */}
            <td className="px-6 py-5 text-slate-300">
                {ticket.assignedTo}
            </td>

            <td className="px-6 py-5">
                <button 
                    onClick={() => onEdit(ticket)}
                    disabled={!!ticket.lockedBy}
                    className={`
                        rounded-xl px-4 py-2 text-sm font-medium transition-all
                        ${
                            ticket.lockedBy
                            ? "cursor-not-allowed bg-slate-700 text-slate-500"
                            : "bg-blue-600 text-white hover:bg-blue-500"
                        }
                    `}
                >
                    {ticket.lockedBy ? "Locked" : "Edit"}
                </button>

                {ticket.lockedBy && (
                    <p className="mt-2 text-xs text-red-400">
                        &#128274; {ticket.lockedBy}
                    </p>
                )}
            </td>
        </tr>
    )
}