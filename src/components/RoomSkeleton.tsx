const RoomSkeleton = () => (
  <div aria-hidden="true" className="flex animate-pulse flex-col gap-6">
    <div className="h-8 w-36 rounded-full bg-neutral-200" />
    <div className="aspect-[4/3] w-full rounded-xl bg-neutral-200 md:aspect-[21/9]" />
    <div className="flex flex-col gap-6 md:grid md:grid-cols-3 md:gap-12">
      <div className="flex flex-col gap-3 md:col-span-2">
        <div className="mx-auto h-7 w-3/4 rounded bg-neutral-200 md:mx-0" />
        <div className="mx-auto h-4 w-1/2 rounded bg-neutral-200 md:mx-0" />
        <div className="mt-4 h-16 w-full rounded bg-neutral-200" />
        <div className="h-24 w-full rounded bg-neutral-200" />
      </div>
      <div className="h-56 w-full rounded-xl bg-neutral-200" />
    </div>
  </div>
);

export default RoomSkeleton;
