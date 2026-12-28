// ---------- API answers (Abrar) ----------
export type ApiMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
  meta: ApiMeta | null; // only for lists with pages
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "ROLE_USER" | "ROLE_ADMIN";
};

// ---------- Rooms ----------
export type RoomRole = "owner" | "editor" | "viewer";

export type Room = {
  id: string;
  name: string;
  description: string | null;
  max_members: number;
  requires_approval: boolean;
  created_at: string;
  my_role?: RoomRole;
  member_count?: number;
};

// ---------- Boards and chat (Rokon) ----------
export type Board = { id: string; title: string };

export type Message = { id: string; sender_name: string; body: string; is_edited: boolean };

export type BoardElement =
  | { id: string; type: "stroke"; data: { points: number[]; color: string; width: number } }
  | { id: string; type: "shape"; data: { shape: "rect" | "ellipse" | "line" | "arrow"; x: number; y: number; width: number; height: number; color: string } }
  | { id: string; type: "text"; data: { text: string; x: number; y: number; font_size?: number } }
  | { id: string; type: "sticky_note"; data: { text: string; x: number; y: number; color: string } };
