"use client";

import { useEffect } from "react";
import { socket } from "@/services/socket";

export const useSocket = () => {
    useEffect(() => {

        console.log("Hook started");
        if(socket.connected){
            console.log("Already Connected: ", socket.id);
        }
        socket.on("connect", () => {
            console.log("Connected to backend: ", socket.id);
        });

        socket.on("disconnect", () => {
            console.log("Disconnected from backend");
        });

        return () => {
            socket.off("connect");
            socket.off("disconnect");
        };
    }, []);
};
