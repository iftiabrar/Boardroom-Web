import { BoardCanvas } from "@/components/boards/board-canvas";

export default function BoardPage() {
  return (
    <section className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Board</h1>
      {/* later: canEdit comes from useRoom() */}
      <BoardCanvas canEdit />
    </section>
  );
}