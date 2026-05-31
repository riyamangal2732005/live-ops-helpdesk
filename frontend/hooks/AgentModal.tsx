"use client";

import { useState } from "react";

interface AgnetModalProps{
    onSubmit: (name: string) => void;
}

export default function AgentModal ({
    onSubmit,
}: AgnetModalProps) {
    const [agentName, setAgentName] = useState("");

    const handleContinue = () => {
        if(!agentName.trim()) return;

        onSubmit(agentName.trim());
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-950">
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
                <h1 className="mb-2 text-3xl font-bold text-white">
                    Live Ops Helpdesk
                </h1>

                <p className="mb-6 text-slate-400">
                    Enter your agent name to continue
                </p>

                <input
                    type="text"
                    placeholder="Agent A"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
                />

                <button onClick={handleContinue} className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-medium text-white hover:bg-blue-500">
                    Continue
                </button>
            </div>
        </div>
    )
}