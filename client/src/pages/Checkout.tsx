import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrderApi } from "../services/orderApi";
import { useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import Alert from "../components/Alert";
import Tooltip from "../components/Tooltip";
import { apiClient } from "../services/apiClient";

const CheckoutPage = () => {
  const { items, setItems } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Bangladesh",
    phone: ""
  });

  const [paymentMethod, setPaymentMethod] = useState<"Credit Card" | "Debit" | "PayPal" | "COD">(
    "Credit Card"
  );
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!shipping.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!shipping.address.trim()) newErrors.address = "Address is required";
    if (!shipping.city.trim()) newErrors.city = "City is required";
    if (!shipping.state.trim()) newErrors.state = "State is required";
    if (!shipping.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    if (!shipping.phone.trim()) newErrors.phone = "Phone number is required";
    
    const needsPrescription = items.some((i) => i.requiresPrescription);
    if (needsPrescription && !file) {
      newErrors.prescription = "Prescription is required for this order";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      navigate("/login");
      return;
    }

    if (!validateForm()) {
      setAlert({ message: "Please fill all required fields", type: "error" });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      let prescriptionUrl: string | undefined;

      const needsPrescription = items.some((i) => i.requiresPrescription);
      if (needsPrescription && file) {
        const formData = new FormData();
        formData.append("prescription", file);
        // apiClient is already imported at top, token is added via interceptor
        const { data } = await apiClient.post("/api/upload/prescription", formData, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        });
        prescriptionUrl = data.url;
      }

      await createOrderApi(token, {
        shippingAddress: shipping,
        paymentMethod,
        prescriptionUrl
      });

      setItems([]);
      setAlert({ message: "Order placed successfully! Redirecting...", type: "success" });
      setTimeout(() => navigate("/"), 2000);
    } catch (error: any) {
      setAlert({ 
        message: error.response?.data?.message || "Failed to place order. Please try again.", 
        type: "error" 
      });
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-8">
        <p className="text-sm text-slate-600">Your cart is empty.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Checkout</h1>
      
      {loading && (
        <div className="mb-4">
          <Spinner />
        </div>
      )}
      
      {alert && (
        <div className="mb-4">
          <Alert 
            message={alert.message} 
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="grid gap-6 md:grid-cols-[1fr,1.5fr]"
        aria-label="Checkout form"
      >
        {/* Left Column: Order Summary */}
        <aside className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>
          <ul className="space-y-3 text-sm">
            {items.map((i) => (
              <li key={i.medicineId} className="flex items-center justify-between border-b border-slate-200 pb-3 last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{i.name}</p>
                  <p className="text-xs text-slate-500">Quantity: {i.quantity}</p>
                </div>
                <span className="ml-4 font-semibold text-slate-900">৳ {(i.price * i.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between text-base font-bold">
              <span className="text-slate-900">Total</span>
              <span className="text-xl text-primary">৳ {total.toFixed(2)}</span>
            </div>
          </div>
        </aside>

        {/* Right Column: Shipping Details & Payment Options */}
        <div className="space-y-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Shipping Details</h2>
          
          <div className="space-y-4">
            {(
              [
                ["fullName", "Full Name"],
                ["address", "Address"],
                ["city", "City"],
                ["state", "State"],
                ["postalCode", "Postal Code"]
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block text-sm">
                <span className="mb-1 block text-slate-700">{label}</span>
                <input
                  required
                  value={(shipping as any)[key]}
                  onChange={(e) => {
                    setShipping((prev) => ({ ...prev, [key]: e.target.value }));
                    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
                  }}
                  className={`w-full rounded-lg border-2 px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors[key] 
                      ? "border-red-300 focus:border-red-500" 
                      : "border-slate-300 focus:border-primary"
                  }`}
                  aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? `${key}-error` : undefined}
                />
                {errors[key] && (
                  <p id={`${key}-error`} className="mt-1 text-xs text-red-600" role="alert">
                    {errors[key]}
                  </p>
                )}
              </label>
            ))}

            <label className="block text-sm">
              <span className="mb-1 block text-slate-700">Phone Number</span>
              <input
                required
                type="tel"
                value={shipping.phone}
                onChange={(e) => {
                  setShipping((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                }}
                className={`w-full rounded-lg border-2 px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.phone 
                    ? "border-red-300 focus:border-red-500" 
                    : "border-slate-300 focus:border-primary"
                }`}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600" role="alert">
                  {errors.phone}
                </p>
              )}
            </label>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-900">Payment Options</h3>
            <div className="space-y-2">
              {(["Credit Card", "Debit", "PayPal", "COD"] as const).map((method) => (
                <label 
                  key={method} 
                  className={`flex items-center gap-3 cursor-pointer rounded-lg border-2 p-3 transition-all hover:bg-slate-50 ${
                    paymentMethod === method 
                      ? "border-primary bg-primary/5" 
                      : "border-slate-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="h-4 w-4 text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-slate-900">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Prescription Upload (if needed) */}
          {items.some((i) => i.requiresPrescription) && (
            <div className="space-y-2 border-t border-slate-200 pt-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900">
                  Prescription Upload <span className="text-red-600">*</span>
                </span>
                <Tooltip text="Required for prescription medicines in your cart">
                  <span className="text-xs text-amber-600">⚠️ Required</span>
                </Tooltip>
              </div>
              <p className="text-xs text-slate-500">
                Upload a clear image or PDF of your prescription.
              </p>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => {
                  setFile(e.target.files?.[0] || null);
                  if (errors.prescription) setErrors((prev) => ({ ...prev, prescription: "" }));
                }}
                className={`w-full rounded-lg border-2 px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.prescription 
                    ? "border-red-300 focus:border-red-500" 
                    : "border-slate-300 focus:border-primary"
                }`}
                aria-invalid={!!errors.prescription}
              />
              {errors.prescription && (
                <p className="text-xs text-red-600" role="alert">
                  {errors.prescription}
                </p>
              )}
              {file && (
                <p className="text-xs text-green-600">✓ File selected: {file.name}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label="Place order"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CheckoutPage;
