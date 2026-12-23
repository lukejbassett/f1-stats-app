import type { ReactNode } from "react";

type SeasonControllerProps<T extends string> = {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
  // anything on the left, e.g. the season picker
  children?: ReactNode;
};

export function SeasonController<T extends string>({
  tabs,
  active,
  onChange,
  children,
}: SeasonControllerProps<T>) {
  return (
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
                ? "border-red-600 text-neutral-900"
                : "border-transparent text-neutral-500 hover:text-neutral-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
