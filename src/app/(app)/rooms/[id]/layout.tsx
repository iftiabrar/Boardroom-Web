type Props = { children: React.ReactNode; params: Promise<{ id: string }> };
 
export default function RoomLayout(props: Props) {
  return (
    <Suspense fallback={<p>Loading room...</p>}>
      <RoomFrame {...props} />
    </Suspense>
  );
}
 
async function RoomFrame({ children, params }: Props) {
  const { id } = await params;
  let room: Room;
  try {
    room = (await api<Room>("/rooms/" + id)).data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 403) return <NoAccess />;
    throw e;
  }
  return (
    <RoomProvider room={room}>
      <RoomHeader room={room} />
      {children}
    </RoomProvider>
  );
}
