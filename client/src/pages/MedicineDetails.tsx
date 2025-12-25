import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMedicineByIdApi } from "../services/medicinesApi";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";
import Tooltip from "../components/Tooltip";
import { useAuth } from "../context/AuthContext";
import { addToCartApi } from "../services/cartApi";

const MedicineDetails = () => {
  const { id } = useParams();
  const [medicine, setMedicine] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const [alert, setAlert] = useState<string | null>(null);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getMedicineByIdApi(id!);
      setMedicine(data);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      await addToCartApi(token, { medicineId: medicine._id, quantity: qty });
      setAlert("Added to cart!");
      setTimeout(() => setAlert(null), 3000);
    } catch (error: any) {
      setAlert(error.response?.data?.message || "Failed to add to cart");
      setTimeout(() => setAlert(null), 3000);
    }
  };

  if (loading || !medicine) return <Spinner />;

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      {alert && (
        <div className="mb-4">
          <Alert 
            message={alert} 
            type={alert.includes("Failed") ? "error" : "success"}
            onClose={() => setAlert(null)}
          />
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="mb-4 h-52 rounded-2xl bg-slate-100">
            {medicine.imageUrl ? (
              <img
                src={medicine.imageUrl}
                alt={medicine.name}
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                Medicine image
              </div>
            )}
          </div>
          <h1 className="mb-1 text-xl font-semibold text-slate-900">
            {medicine.name}
          </h1>
          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">
            {medicine.category}
          </p>
          <p className="mb-4 text-sm text-slate-700">{medicine.description}</p>

          <dl className="grid gap-2 text-sm text-slate-700">
            <div>
              <dt className="font-semibold">Dosage</dt>
              <dd>{medicine.dosage}</dd>
            </div>
            <div>
              <dt className="font-semibold">Manufacturer</dt>
              <dd>{medicine.manufacturer}</dd>
            </div>
            {medicine.sideEffects && (
              <div>
                <dt className="font-semibold">Side effects</dt>
                <dd>{medicine.sideEffects}</dd>
              </div>
            )}
          </dl>
        </div>

        <aside className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-center justify_between">
            <span className="text-lg font-bold text-primary">
              ৳ {medicine.price.toFixed(2)}
            </span>
            <span className="text-xs text-slate-500">
              Stock: {medicine.stock > 0 ? medicine.stock : "Out of stock"}
            </span>
          </div>

          {medicine.requiresPrescription && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              This medicine requires a valid prescription. You can upload it during
              checkout.
            </p>
          )}

          <Tooltip text="Select quantity to add to cart">
            <label className="flex items-center gap-2 text-sm">
              Quantity:
              <input
                type="number"
                min={1}
                max={medicine.stock}
                value={qty}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= 1 && val <= medicine.stock) {
                    setQty(val);
                  }
                }}
                className="w-20 rounded-full border-2 border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-label="Quantity"
              />
            </label>
          </Tooltip>

          <Tooltip text={medicine.stock === 0 ? "This medicine is currently out of stock" : "Add this medicine to your cart"}>
            <button
              disabled={medicine.stock === 0}
              onClick={handleAddToCart}
              className="mt-2 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:hover:bg-slate-400"
              aria-label={medicine.stock === 0 ? "Out of stock" : "Add to cart"}
            >
              {medicine.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>
          </Tooltip>
        </aside>
      </div>
    </section>
  );
};

export default MedicineDetails;
