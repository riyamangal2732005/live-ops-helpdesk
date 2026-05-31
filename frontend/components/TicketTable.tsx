"use Client";

import {Ticket} from "@/types/ticket";
import TicketRow from "./TicketRow";

interface Props{
    tickets : Ticket[];
    onEdit: (ticket: Ticket) => void;
}

export default function TicketTable({
    tickets,
    onEdit,
    }: Props){

    return (
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead className="bg-slate-800">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Ticket ID
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Customer
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Issue
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Status
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Priority
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Assigned To
                            </th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {tickets.map((ticket) => (
                            <TicketRow key={ticket.id} ticket={ticket} onEdit={onEdit}/>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}