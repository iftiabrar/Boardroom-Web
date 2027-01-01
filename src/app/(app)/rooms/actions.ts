export type RoomFormState = { error?: string };
 
export async function createRoom(
  _old: RoomFormState,
  form: FormData,
): Promise<RoomFormState> {
  const parsed = roomSchema.safeParse({
    name: form.get("name"),
    description: form.get("description"),
    max_members: form.get("max_members"),
    requires_approval: form.get("requires_approval") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
 
  let room: Room;
  try {
    const res = await api<Room>("/rooms", {
      method: "POST",
      body: JSON.stringify(parsed.data),
    });
    room = res.data;
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }
  redirect("/rooms/" + room.id); // must stay outside the try block
}
