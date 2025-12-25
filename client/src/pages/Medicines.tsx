import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getMedicinesApi } from "../services/medicinesApi";
import Filters from "../components/Filters";
import MedicineCard from "../components/MedicineCard";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";

const Medicines = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("name-asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [medicines, setMedicines] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [sortField, order] = sort.split("-");
      const data = await getMedicinesApi({
        search: search || undefined,
        category: category || undefined,
        sort: sortField,
        order
      });
      
      // Handle both array and object responses
      if (Array.isArray(data)) {
        setMedicines(data);
      } else if (data && Array.isArray(data.medicines)) {
        setMedicines(data.medicines);
      } else if (data && data.data && Array.isArray(data.data)) {
        setMedicines(data.data);
      } else {
        setMedicines([]);
      }
    } catch (err: any) {
      console.error("Error fetching medicines:", err);
      setError(
        err.response?.data?.message || 
        err.message || 
        "Failed to load medicines. Please check if the backend server is running."
      );
      setMedicines([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, sort]);

  // Handle search from URL params
  useEffect(() => {
    const urlSearch = searchParams.get("search");
    if (urlSearch && urlSearch !== search) {
      setSearch(urlSearch);
      fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Medicines</h2>
        <Filters
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
        />
      </header>

      <div className="mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchData()}
          placeholder="Search medicines..."
          aria-label="Search medicines"
          className="w-full rounded-full border border-slate-300 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {error && (
        <div className="mb-4">
          <Alert 
            message={error} 
            type="error" 
            onClose={() => setError(null)} 
          />
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : medicines.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {medicines.map((m) => (
            <MedicineCard key={m._id || m.id} medicine={m} />
          ))}
        </div>
      ) : (
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500 mb-2">
            No medicines found. Try adjusting filters or search.
          </p>
          {!error && (
            <p className="text-xs text-slate-400">
              If this is your first time, you may need to seed the database.
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default Medicines;
