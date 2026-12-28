import { Suspense } from "react";
import Link from "next/link";
import { NewBoardForm } from "@/components/boards/new-board-form";
import { Pagination } from "@/components/pagination";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import type { Board } from "@/lib/types";

// Sample data until the API helper is ready
const boards: Board[] = [
  { id: "1", title: "Trees" },
  { id: "2", title: "Graphs" },
  { id: "3", title: "Sorting" },
];
const meta = { page: 1, limit: 6, total: 3, totalPages: 1 };

export default function BoardsPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <section className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Boards</h1>
      <NewBoardForm />
      <Suspense fallback={<p>Loading boards...</p>}>
        <BoardList params={params} />
      </Suspense>
    </section>
  );
}

async function BoardList({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const path = `/rooms/${id}/boards`;

  if (boards.length === 0) return <p>No boards yet</p>;

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-3">
        {boards.map((board) => (
          <li key={board.id}>
            <Link href={`${path}/${board.id}`}>
              <Card>
                <CardHeader>
                  <CardTitle>{board.title}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination meta={meta} path={path} />
    </>
  );
}