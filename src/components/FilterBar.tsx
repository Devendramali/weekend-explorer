import { Search, X } from 'lucide-react';

interface FilterBarProps {
  query: string;
  onQuery: (v: string) => void;
  categories: string[];
  active: string;
  onCategory: (c: string) => void;
  placeholder?: string;
}

export default function FilterBar({
  query,
  onQuery,
  categories,
  active,
  onCategory,
  placeholder = 'Search…',
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="relative w-full">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          className="input-field !rounded-full !pl-11 !pr-11"
        />
        {query && (
          <button
            onClick={() => onQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-primary/40 hover:bg-primary/5 hover:text-primary"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            onClick={() => onCategory(c)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
              active === c
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'border border-primary/15 bg-white text-primary/70 hover:border-primary hover:text-primary'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
