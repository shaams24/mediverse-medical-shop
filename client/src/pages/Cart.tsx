import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { updateCartItemApi, removeFromCartApi } from "../services/cartApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Alert from "../components/Alert";
import Tooltip from "../components/Tooltip";
import Spinner from "../components/Spinner";

const CartPage = () => {
  const { items, setItems } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [alert, setAlert] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const updateQty = async (id: string, qty: number) => {
    if (!token || qty < 1) return;
    setLoadingId(id);  
    try {
      await updateCartItemApi(token, { medicineId: id, quantity: qty });
      setItems((prev) =>
        prev.map((i) => (i.medicineId === id ? { ...i, quantity: qty } : i))
      );
      setAlert({ message: "Cart updated", type: "success" });
      setTimeout(() => setAlert(null), 2000);
    } catch (error) {
      setAlert({ message: "Failed to update cart", type: "error" });
      setTimeout(() => setAlert(null), 3000);
    }
    setLoadingId(null);
  };

  const removeItem = async (id: string) => {
    if (!token) return;
    setLoadingId(id);
    try {
      await removeFromCartApi(token, id);
      setItems((prev) => prev.filter((i) => i.medicineId !== id));
      setAlert({ message: "Item removed from cart", type: "success" });
      setTimeout(() => setAlert(null), 2000);
    } catch (error) {
      setAlert({ message: "Failed to remove item", type: "error" });
      setTimeout(() => setAlert(null), 3000);
    }
    setLoadingId(null);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Your Shopping Cart</h1>
      
      {alert && (
        <div className="mb-4">
          <Alert 
            message={alert.message} 
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
          <div className="mb-4 text-6xl">🛒</div>
          <p className="mb-2 text-lg font-semibold text-slate-900">Your cart is empty</p>
          <p className="mb-6 text-sm text-slate-600">Add some medicines to get started!</p>
          <button
            onClick={() => navigate("/medicines")}
            className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Medicines
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[1.7fr,1fr]">
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.medicineId}
                className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    Price: ৳ {item.price.toFixed(2)} | Qty: {item.quantity}
                  </p>
                  {item.requiresPrescription && (
                    <p className="mt-1 text-[11px] text-amber-700">
                      Prescription required
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Tooltip text="Update quantity">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      aria-label={`Quantity for ${item.name}`}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 1) updateQty(item.medicineId, val);
                      }}
                      disabled={loadingId === item.medicineId}
                      className="w-20 rounded-full border-2 border-slate-300 px-2 py-1 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                    />
                  </Tooltip>
                  <Tooltip text="Remove this item from cart">
                    <button
                      onClick={() => removeItem(item.medicineId)}
                      disabled={loadingId === item.medicineId}
                      className="rounded-full border-2 border-red-500 px-3 py-1 text-xs font-medium text-red-600 transition-all hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500/20 disabled:opacity-60"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      {loadingId === item.medicineId ? "..." : "Remove"}
                    </button>
                  </Tooltip>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Order Summary</h2>
            <div className="mb-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Items ({items.length})</span>
                <span className="font-medium">৳ {total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="border-t border-slate-200 pt-2"></div>
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-xl text-primary">৳ {total.toFixed(2)}</span>
              </div>
            </div>
            <Tooltip text="Continue to checkout and place your order">
              <button
                onClick={() => navigate("/checkout")}
                className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50"
                aria-label="Proceed to checkout"
              >
                Proceed to Checkout
              </button>
            </Tooltip>
          </aside>
        </div>
      )}
    </section>
  );
};

export default CartPage;
