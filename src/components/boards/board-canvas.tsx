"use client";

import { useState } from "react";
import { ElementView } from "@/components/boards/element-view";
import { Button } from "@/components/ui/button";
import type { BoardElement } from "@/lib/types";

export function BoardCanvas({ canEdit }: { canEdit: boolean }) {
  const [elements, setElements] = useState<BoardElement[]>([]);
  const [tool, setTool] = useState<"pen" | "note" | "erase">("pen");
  const [points, setPoints] = useState<number[]>([]);

  // Every screen uses the same 1600 x 900 board
  function position(e: React.PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const scale = 1600 / box.width;
    return [Math.round((e.clientX - box.left) * scale), Math.round((e.clientY - box.top) * scale)];
  }

  function add(element: BoardElement) {
    setElements((old) => [...old, element]); // later: save with POST
  }

  function remove(id: string) {
    setElements((old) => old.filter((element) => element.id !== id)); // later: DELETE
  }

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 1600 900"
        className="aspect-video w-full touch-none rounded-xl border bg-card"
        onPointerDown={(e) => {
          if (!canEdit || tool === "erase") return;
          const [x, y] = position(e);
          if (tool === "note") {
            add({ id: crypto.randomUUID(), type: "sticky_note", data: { text: "New note", x, y, color: "#ffcc00" } });
            return;
          }
          e.currentTarget.setPointerCapture(e.pointerId);
          setPoints([x, y]);
        }}
        onPointerMove={(e) => {
          if (points.length === 0 || points.length >= 4000) return; // API limit
          const next = position(e);
          setPoints((old) => [...old, ...next]);
        }}
        onPointerUp={() => {
          if (points.length >= 4) {
            add({ id: crypto.randomUUID(), type: "stroke", data: { points, color: "#2563eb", width: 4 } });
          }
          setPoints([]);
        }}
      >
        {elements.map((element) => (
          <g
            key={element.id}
            className={tool === "erase" ? "cursor-pointer" : undefined}
            onPointerDown={() => {
              if (canEdit && tool === "erase") remove(element.id);
            }}
          >
            <ElementView element={element} />
            {/* a wide invisible line, so a thin drawing is easy to click */}
            {element.type === "stroke" && (
              <polyline points={element.data.points.join(" ")} fill="none" stroke="transparent" strokeWidth={24} />
            )}
          </g>
        ))}
        <polyline points={points.join(" ")} fill="none" stroke="#2563eb" strokeWidth={4} />
      </svg>
      {canEdit && (
        <div className="flex gap-2 pl-14">
          <Button variant={tool === "pen" ? "default" : "outline"} onClick={() => setTool("pen")}>Pen</Button>
          <Button variant={tool === "note" ? "default" : "outline"} onClick={() => setTool("note")}>Note</Button>
          <Button variant={tool === "erase" ? "default" : "outline"} onClick={() => setTool("erase")}>Erase</Button>
          <Button variant="outline" onClick={() => setElements([])}>Clear all</Button>
        </div>
      )}
    </div>
  );
}