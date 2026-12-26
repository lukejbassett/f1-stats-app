import type { ReactNode } from "react";

// only used for standings.tsx

type SeasonControllerProps<T extends string> = {
  // array of tab objects (driver and constructor standings table)
  tabs: { id: T; label: string }[];
  active: T;
  // takes id, return is ignored
  onChange: (id: T) => void;
  // anything on the left, e.g. the season picker
  children: ReactNode;
};

export function SeasonController<T extends string>({
  tabs,
  active,
  onChange,
  children,
}: SeasonControllerProps<T>) {
  return (
    <div className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6">
        {children}
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`-mb-px border-b-2 px-5 py-4 text-sm font-semibold transition ${
                active === tab.id
                  ? "border-black text-neutral-900"
                  : "border-transparent text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
