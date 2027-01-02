export function NewRoomForm() {
  const [state, action, pending] = useActionState(createRoom, {});
  return (
    <form action={action} className="space-y-3">
      <Input name="name" aria-label="Room name" />
      <Input name="description" aria-label="Description" />
      {/* max_members, requires_approval */}
      {state.error && <p role="alert">{state.error}</p>}
      <Button type="submit" disabled={pending}>Create room</Button>
    </form>
  );
}
