export type ApiMeta = { page: number; limit: number; total: number; totalPages: number };

export type Board = { id: string; title: string };

export type Message = { id: string; sender_name: string; body: string; is_edited: boolean };

export type BoardElement =
  | { id: string; type: "stroke"; data: { points: number[]; color: string; width: number } }
  | { id: string; type: "shape"; data: { shape: "rect" | "ellipse" | "line" | "arrow"; x: number; y: number; width: number; height: number; color: string } }
  | { id: string; type: "text"; data: { text: string; x: number; y: number; font_size?: number } }
  | { id: string; type: "sticky_note"; data: { text: string; x: number; y: number; color: string } };