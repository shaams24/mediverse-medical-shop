import { useState } from "react";
import { loginApi } from "../services/authApi";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Alert from "../components/Alert";
import Spinner from "../components/Spinner";
import Tooltip from "../components/Tooltip";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    try {
      setError(null);
      setLoading(true);
      const data = await loginApi(email, password);
      login(
        { _id: data._id, name: data.name, email: data.email },
        data.token as string
      );
      setLoading(false);
      navigate(from, { replace: true });
    } catch (err: any) {
      setLoading(false);
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-1 items-center justify-center px-4 py-8">
      <div className="w-full rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-2xl font-bold text-slate-900">Welcome Back</h1>
          <p className="text-sm text-slate-600">Login to your MediVerse account</p>
        </div>
        {error && (
          <div className="mb-4">
            <Alert message={error} type="error" onClose={() => setError(null)} />
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-3">
          <label className="block text-sm">
            <span className="mb-1 block text-slate-700">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-slate-700">Password</span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label="Login to account"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-600">
          New to MediVerse?{" "}
          <Link to="/register" className="text-primary underline">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
