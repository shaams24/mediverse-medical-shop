import Tooltip from "./Tooltip";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  placeholder?: string;
}

const SearchBar: React.FC<Props> = ({ 
  value, 
  onChange, 
  onSubmit, 
  placeholder = "Search medicines by name, category..." 
}) => {
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      aria-label="Search medicines"
    >
      <div className="relative flex-1">
        <input
          className="w-full rounded-full border-2 border-slate-300 px-4 py-3 pl-12 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search medicines"
        />
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true">
          🔍
        </span>
      </div>
      <Tooltip text="Press Enter or click to search">
        <button
          type="submit"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50"
          aria-label="Search medicines"
        >
          Search
        </button>
      </Tooltip>
    </form>
  );
};

export default SearchBar;
