import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "../data/tickets.json");

export const readTickets = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
};

export const saveTickets = (tickets: any) => {
    fs.writeFileSync(filePath, JSON.stringify(tickets, null, 2));
};