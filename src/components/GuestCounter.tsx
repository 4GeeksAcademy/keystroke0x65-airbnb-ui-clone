"use client";

type GuestCounterProps = {
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
};

const STEP_BUTTON =
  "grid h-8 w-8 place-items-center rounded-full border border-neutral-400 text-lg leading-none text-neutral-700 hover:border-neutral-900 disabled:cursor-not-allowed disabled:border-neutral-200 disabled:text-neutral-300";

const GuestCounter = ({ value, min = 1, max, onChange }: GuestCounterProps) => (
  <div className="flex items-center justify-between">
    <div className="flex flex-col">
      <span className="font-semibold text-neutral-900">Guests</span>
      <span className="text-xs text-neutral-500">Up to {max}</span>
    </div>
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Remove a guest"
        className={STEP_BUTTON}
      >
        −
      </button>
      <span aria-live="polite" className="w-6 text-center font-medium">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Add a guest"
        className={STEP_BUTTON}
      >
        +
      </button>
    </div>
  </div>
);

export default GuestCounter;
