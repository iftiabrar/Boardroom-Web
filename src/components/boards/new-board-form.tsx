"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewBoardForm() {
  const [title, setTitle] = useState("");

  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setTitle(""); // later: send POST to the API here
      }}
    >
      <Input aria-label="Board title" placeholder="Board title" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} />
      <Button type="submit" disabled={!title.trim()}>New board</Button>
    </form>
  );
}