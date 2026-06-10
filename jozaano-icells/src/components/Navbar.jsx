import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive ? "text-blue-500 font-bold" : "text-gray-300 hover:text-white";

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#030712]/95 border-b border-white/10">
      <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white text-center py-2 text-sm font-bold">
        🚚 Free Delivery Within Accra • Original Devices Only • Warranty Available
      </div>

      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="leading-none">
          <h1 className="text-2xl md:text-3xl font-black">
            <span className="text-blue-500">Jozaano</span>
            <span className="text-green-400">_iCells</span>
          </h1>
          <p className="text-xs text-gray-400">Premium Phones & Accessories</p>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/shop" className={navClass}>Shop</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </div>

        <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 w-72">
          <input
            type="text"
            placeholder="Search iPhone, Samsung..."
            className="bg-transparent flex-1 outline-none text-sm text-white"
          />
          <Search size={18} />
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="bg-white/5 hover:bg-white/10 p-3 rounded-full relative transition"
          >
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 bg-green-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
              2
            </span>
          </Link>

          <button className="hidden md:flex bg-white/5 hover:bg-white/10 p-3 rounded-full transition">
            <User size={20} />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden bg-white/5 p-3 rounded-full"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
    <div className="lg:hidden border-t border-white/10 bg-[#030712]">
        <div className="px-6 py-5 flex flex-col gap-5">
        <Link onClick={() => setMobileOpen(false)} to="/">Home</Link>
        <Link onClick={() => setMobileOpen(false)} to="/shop">Shop</Link>
        <Link onClick={() => setMobileOpen(false)} to="/about">About</Link>
        <Link onClick={() => setMobileOpen(false)} to="/contact">Contact</Link>

        {/* WhatsApp Help */}
        <div className="border-t border-white/10 pt-5 mt-2">
            <p className="text-sm text-gray-400 mb-3">
            Need help choosing a phone?
            </p>

            <a
            href="https://wa.me/233XXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-green-500 py-3 rounded-xl font-bold"
            >
            Chat On WhatsApp
            </a>
        </div>

        <Link
            onClick={() => setMobileOpen(false)}
            to="/cart"
            className="bg-gradient-to-r from-blue-600 to-green-400 text-center py-3 rounded-xl font-bold"
        >
            View Cart
        </Link>
        </div>
    </div>
    )}
    </header>
  );
};

export default Navbar;