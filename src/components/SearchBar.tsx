"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search destinations",
}: SearchBarProps) => (
  <div
    role="search"
    className="flex w-full items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 shadow-md md:mx-auto md:max-w-md"
  >
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 fill-none stroke-neutral-900 stroke-[3]"
    >
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" strokeLinecap="round" />
    </svg>
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search by title or location"
      className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-neutral-500 [&::-webkit-search-cancel-button]:hidden"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange("")}
        aria-label="Clear search"
        className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-neutral-200 text-xs text-neutral-700 hover:bg-neutral-300"
      >
        ✕
      </button>
    )}
  </div>
);

export default SearchBar;
