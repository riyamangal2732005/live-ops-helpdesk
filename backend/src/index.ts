import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { readTickets, saveTickets } from "./utils/ticketStore.js";
import { read } from "fs";

console.log("Starting Server...");

const app = express();

app.use(cors());

const server = http.createServer(app);


const io = new Server(server, {
    cors: {
        origin: "*",
    }
});

app.get("/", (_, res) => {
    res.send("Server is running");
})

const tickets = readTickets();

tickets.forEach((ticket: any) => {
    ticket.lockedBy = null;
});
saveTickets(tickets);
io.on("connection", (socket) => {

    socket.onAny((event) => {
        console.log("Event: ", event);
    })
    console.log("User connected: ", socket.id);

    socket.on("get_tickets", () => {
        socket.emit("tickets", readTickets());
    });
    

    socket.on("create_ticket", (ticket) =>{
        const tickets = readTickets();
        const nextId = (
            Math.max(...tickets.map((t: any) => Number(t.id))) + 1
        ).toString();

        const newTicket = {
            id: nextId,
            ...ticket,
            lockedBy: null,
        };

        tickets.unshift(newTicket);

        saveTickets(tickets);
        io.emit("tickets", readTickets());
    })

    // lock ticket logic
    socket.on(
        "lock_ticket",
        ({ ticketId, agentName }) => {

            (socket as any).agentName = agentName;
            const tickets = readTickets();

            const ticket = tickets.find(
                (t: any) => t.id === ticketId
            );

            if(!ticket) return;

            if(ticket.lockedBy) return;

            ticket.lockedBy = agentName;

            saveTickets(tickets);

            io.emit("tickets", tickets);
        }
    );

    socket.on("unlock_ticket", (ticketId) => {
        const tickets = readTickets();

        const ticket = tickets.find(
            (t: any) => t.id === ticketId
        );

        if(!ticket) return;

        ticket.lockedBy = null;

        saveTickets(tickets);

        io.emit("tickets", tickets);
    });

    socket.on("update_ticket", (updatedTicket) => {        
        const tickets = readTickets();
        
        const index = tickets.findIndex(
            (t:any) => String(t.id) === String(updatedTicket.id)
        );

        if(index === -1){
            
            return;
        }

        tickets[index] = {
            ...updatedTicket,
            lockedBy: null,
        };
        

        saveTickets(tickets);
        io.emit("tickets", tickets);
    })

    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);

        const agentName = (socket as any).agentName;

        if(!agentName) return;

        const tickets = readTickets();

        let changed = false;

        tickets.forEach((ticket:any) => {
            if(ticket.lockedBy === agentName){
                ticket.lockedBy = null;

                changed = true;
            }
        });

        if(changed){
            saveTickets(tickets);

            io.emit("tickets", tickets);

            console.log(`Unlocked tickets for ${agentName}`);
        }
    })
})
server.listen(5000, () => {
    console.log("Server running on port 5000");
});

