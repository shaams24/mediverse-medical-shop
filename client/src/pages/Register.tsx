import { useState } from "react";
import { registerApi } from "../services/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Alert from "../components/Alert";
import Tooltip from "../components/Tooltip";

const RegisterPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setError(null);
      setLoading(true);
      const data = await registerApi(form.name, form.email, form.password);
      login(
        { _id: data._id, name: data.name, email: data.email },
        data.token as string
      );
      setLoading(false);
      navigate("/");
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-1 items-center justify-center px-4 py-8">
      <div className="w-full rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-2xl font-bold text-slate-900">Create Account</h1>
          <p className="text-sm text-slate-600">Join MediVerse today</p>
        </div>
        {error && (
          <div className="mb-4">
            <Alert message={error} type="error" onClose={() => setError(null)} />
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          {(
            [
              ["name", "Full name"],
              ["email", "Email"],
              ["password", "Password"]
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block text-sm">
              <span className="mb-1 flex items-center gap-1 text-slate-700">
                {label}
                {key === "password" && (
                  <Tooltip text="Password must be at least 6 characters">
                    <span className="text-xs text-slate-400">ℹ️</span>
                  </Tooltip>
                )}
              </span>
              <input
                type={key === "password" ? "password" : key === "email" ? "email" : "text"}
                required
                minLength={key === "password" ? 6 : undefined}
                value={(form as any)[key]}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
                className="w-full rounded-lg border-2 border-slate-300 px-3 py-2 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-label={label}
              />
            </label>
          ))}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label="Create account"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                Creating account...
              </span>
            ) : (
              "Create Account"
            )}
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="text-primary underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default RegisterPage;
