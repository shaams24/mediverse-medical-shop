import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-10 bg-white/80 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2" aria-label="MediVerse Home">
          <span className="rounded-full bg-primary px-2 py-1 text-sm font-bold text-white">
            MV
          </span>
          <span className="text-lg font-semibold text-primary">MediVerse</span>
        </Link>
        <div className="flex items-center gap-4">
          <NavLink
            to="/medicines"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-primary underline" : "text-slate-600 hover:text-primary"
              }`
            }
          >
            Medicines
          </NavLink>
          <NavLink
            to="/cart"
            className="relative text-sm font-medium text-slate-600 hover:text-primary"
            aria-label="Cart"
          >
            Cart
            {cartCount > 0 && (
              <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-white">
                {cartCount}
              </span>
            )}
          </NavLink>
          {user ? (
            <button
              onClick={handleLogout}
              className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="rounded-full border border-primary px-3 py-1 text-sm font-medium text-primary hover:bg-primary hover:text-white"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
