interface Props {
  category: string;
  onCategoryChange: (v: string) => void;
  sort: string;
  onSortChange: (v: string) => void;
}

const Filters: React.FC<Props> = ({
  category,
  onCategoryChange,
  sort,
  onSortChange
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-full border border-slate-300 px-3 py-1 focus:border-primary focus:outline-none"
        aria-label="Filter by category"
      >
        <option value="">All categories</option>
        <option value="Pain Relief">Pain Relief</option>
        <option value="Antibiotic">Antibiotic</option>
        <option value="Vitamin">Vitamin</option>
      </select>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-full border border-slate-300 px-3 py-1 focus:border-primary focus:outline-none"
        aria-label="Sort medicines"
        title="Sort medicines"
      >
        <option value="name-asc">Name (A → Z)</option>
        <option value="price-asc">Price (Low → High)</option>
        <option value="price-desc">Price (High → Low)</option>
      </select>
    </div>
  );
};

export default Filters;
