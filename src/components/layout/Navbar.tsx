import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  CakeSlice,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Gallery", path: "/gallery" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="bg-amber-600 p-2 rounded-full">
              <CakeSlice className="text-white" size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-stone-800">
                Levon Bakery
              </h1>

              <p className="text-xs text-amber-600 tracking-widest">
                Fresh Every Day
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-amber-600"
                      : "text-stone-700 hover:text-amber-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

          </nav>

          {/* Right Buttons */}
          <div className="hidden lg:flex items-center gap-4">

            <button className="relative">
              <ShoppingBag
                className="text-stone-700 hover:text-amber-600"
                size={24}
              />

              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </button>

            <Link
              to="/booking"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full transition font-medium"
            >
              Book Now
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
          >
            {menuOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-lg">

          <div className="flex flex-col px-6 py-6 gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-medium ${
                    isActive
                      ? "text-amber-600"
                      : "text-stone-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/booking"
              onClick={() => setMenuOpen(false)}
              className="bg-amber-600 text-white py-3 rounded-full text-center"
            >
              Book Now
            </Link>

          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;