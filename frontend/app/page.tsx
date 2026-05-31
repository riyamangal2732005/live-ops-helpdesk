"use client";
import { useEffect, useState } from "react";
import TicketTable from "@/components/TicketTable";
import CreateTicketModal from "@/components/CreateTicketModal";
import { Ticket } from "@/types/ticket";
import { socket } from "@/services/socket";
import { useSocket } from "@/hooks/useSocket";
import AgentModal from "@/hooks/AgentModal";
import EditTicketModal from "@/components/EditTicketModal";

export default function Home(){
  useSocket();

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [agentName, setAgentName] = useState<string | null>(null);
  const [loadingAgent, setLoadingAgent] = useState(true);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [isConnected, setIsConnected] = useState(true);


  const handleEdit = (ticket : Ticket) => {
    socket.emit("lock_ticket", {
      ticketId : ticket.id,
      agentName,
    });

    setEditingTicket(ticket);
  }
  useEffect(() => {
    const savedAgent = localStorage.getItem("agentName");

    if(savedAgent){
      setAgentName(savedAgent);
    }

    setLoadingAgent(false);
  }, []);

  // to get tickets
  const handleAgentSubmit = (name: string) => {
    localStorage.setItem("agentName", name);

    setAgentName(name);
  }
  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected");
      setIsConnected(true);
    })

    socket.on("disconnect", (reason) =>{
      console.log("disconnected", reason);
      setIsConnected(false);

    })

    socket.on("tickets", (data: Ticket[]) => {
      setTickets(data);
    });

    socket.emit("get_tickets");

    return () => {
      socket.off("tickets");
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  const handleCreateTicket = (ticketData: any) => {
    socket.emit("create_ticket", ticketData);
  };

  if(loadingAgent){
    return null;
  } 

  if(!agentName){
    return(
      <AgentModal onSubmit={handleAgentSubmit}/>
    );
  }

  const handleSaveTicket = (updatedTicket: Ticket) => {
    console.log("socket connected?", socket.connected);

    socket.emit("update_ticket", updatedTicket);

    setEditingTicket(null);
  }
  

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10">

      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Live Ops Helpdesk
            </h1>

            <p className="mt-2 text-slate-400">
              Real-time Ticket management dashboard
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm text-emerald-400">
                🟢 {agentName}
            </div>

            <button onClick={() => setIsModalOpen(true)} className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-all hover:bg-blue-500">
              + Create Ticket
            </button>
          </div>
        </div>
        {!isConnected && (
          <div className="mb-6 rounded-xl border border-red 500 bg-red 500/20 px-4 py-3 text-red-300">
            &#9888; Connection Lost: Reconnecting...
            Changes may not be saved until connection returns.
          </div>
        )}

        <TicketTable tickets={tickets} onEdit={handleEdit} />

        <CreateTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={handleCreateTicket}/>

        {editingTicket && (
          <EditTicketModal 
            ticket={editingTicket}
            onClose={() => {
              socket.emit(
                "unlock_ticket",
                editingTicket.id
              );
              setEditingTicket(null);
            }}
            onSave={handleSaveTicket}
          />
        )}
      </div>
    </main>
  );
}