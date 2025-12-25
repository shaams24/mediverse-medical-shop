import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { useState } from "react";

const Home = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const categories = [
    { name: "Pain Relief", icon: "💊", color: "bg-red-100 text-red-700" },
    { name: "Antibiotic", icon: "🦠", color: "bg-blue-100 text-blue-700" },
    { name: "Vitamin", icon: "🍊", color: "bg-orange-100 text-orange-700" },
    { name: "Cardiac", icon: "❤️", color: "bg-pink-100 text-pink-700" },
    { name: "Diabetes", icon: "🩺", color: "bg-green-100 text-green-700" },
    { name: "Respiratory", icon: "🌬️", color: "bg-cyan-100 text-cyan-700" }
  ];

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    navigate(`/medicines?${params.toString()}`);
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/medicines?category=${category}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-blue-600 to-secondary py-16 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIzMCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-center gap-6">
              <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                MediVerse
                <span className="block text-2xl md:text-3xl lg:text-4xl font-normal mt-2">
                  Your Trusted Online Medicine Shop
                </span>
              </h1>
              <p className="text-lg text-blue-100 md:text-xl">
                Order authentic medicines from the comfort of your home. Fast delivery, secure ordering,
                and verified pharmacists at your service 24/7.
              </p>
              <div className="mt-4">
                <SearchBar value={search} onChange={setSearch} onSubmit={handleSearch} />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <span>Verified Medicines</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🚚</span>
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🔒</span>
                  <span>Secure Payment</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-white/20 blur-2xl"></div>
                <div className="relative rounded-3xl bg-white/10 p-8 backdrop-blur-sm border border-white/20">
                  <div className="space-y-4 text-center">
                    <div className="text-6xl">💊</div>
                    <h3 className="text-xl font-semibold">Trusted Pharmacy</h3>
                    <p className="text-sm text-blue-100">
                      Licensed pharmacists ready to assist you
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Shop by Category</h2>
          <p className="text-slate-600">Browse medicines by category</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              className={`group flex flex-col items-center gap-3 rounded-2xl p-6 transition-all hover:scale-105 hover:shadow-lg ${cat.color}`}
              aria-label={`Browse ${cat.name} medicines`}
            >
              <span className="text-4xl transition-transform group-hover:scale-110">{cat.icon}</span>
              <span className="text-sm font-semibold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">🛡️</div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">100% Authentic</h3>
              <p className="text-sm text-slate-600">
                All medicines are verified and sourced from licensed manufacturers
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">⚡</div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Fast Delivery</h3>
              <p className="text-sm text-slate-600">
                Quick and reliable delivery to your doorstep within 24-48 hours
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">👨‍⚕️</div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">Expert Support</h3>
              <p className="text-sm text-slate-600">
                Get advice from licensed pharmacists whenever you need it
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
