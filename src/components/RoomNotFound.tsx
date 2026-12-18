import Link from "next/link";

const RoomNotFound = () => (
  <div className="flex flex-col items-center gap-4 py-24 text-center">
    <h1 className="text-2xl font-semibold text-neutral-900">Room not found</h1>
    <p className="text-neutral-500">We couldn&apos;t find a stay with that id.</p>
    <Link
      href="/catalog"
      className="rounded-lg bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
    >
      Back to all stays
    </Link>
  </div>
);

export default RoomNotFound;
