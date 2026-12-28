"use client"
import { createContext, useContext } from "react";
import type {Room} from "@/lib/types";

const RoomContext = createContext<Room | null>(null);

export function RoomProvider({ room, children }: 
    { room: Room; children: React.ReactNode; }) {
        return <RoomContext value={room}>{children}</RoomContext>;
    }
