import type { Host } from "@/types/listing";

type HostInfoProps = {
  host: Host;
};

const HostInfo = ({ host }: HostInfoProps) => (
  <div className="flex items-center gap-4 border-y border-neutral-200 py-6">
    <div
      aria-hidden="true"
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-semibold text-neutral-900 ${host.avatar}`}
    >
      {host.name.charAt(0)}
    </div>
    <div className="flex flex-col">
      <p className="font-semibold text-neutral-900">Hosted by {host.name}</p>
      <p className="text-sm text-neutral-500">
        {host.yearsHosting} {host.yearsHosting === 1 ? "year" : "years"} hosting
        {host.isSuperhost && (
          <span className="ml-2 rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-700">
            Superhost
          </span>
        )}
      </p>
    </div>
  </div>
);

export default HostInfo;
