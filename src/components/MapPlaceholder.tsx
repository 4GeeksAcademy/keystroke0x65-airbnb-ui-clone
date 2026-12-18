type MapPlaceholderProps = {
  label?: string;
};

const MapPlaceholder = ({ label = "Map" }: MapPlaceholderProps) => (
  <div
    role="img"
    aria-label="Map placeholder"
    className="grid h-64 w-full place-items-center rounded-xl bg-neutral-200 text-lg font-medium text-neutral-500 md:h-[calc(100vh-8rem)]"
  >
    {label}
  </div>
);

export default MapPlaceholder;
