import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/75 backdrop-blur-lg border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink
          to="/"
          className="text-2xl font-serif tracking-widest uppercase text-indigo-900"
        >
          Simran Kaur
        </NavLink>

        <div className="hidden md:flex items-center space-x-6 text-sm uppercase tracking-wider">
          <NavLink to="/about" className="transition hover:text-amber-500">
            About
          </NavLink>
          <NavLink to="/services" className="transition hover:text-amber-500">
            Services
          </NavLink>
          <NavLink
            to="/testimonials"
            className="transition hover:text-amber-500"
          >
            Testimonials
          </NavLink>
          <NavLink to="/contact" className="transition hover:text-amber-500">
            Contact
          </NavLink>
          <NavLink
            to="/book-now"
            className="rounded-full bg-indigo-900 px-5 py-2 text-white shadow-sm transition hover:bg-indigo-800"
          >
            Book Now
          </NavLink>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-stone-700 hover:bg-white/70 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-out ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="px-6 pb-6 flex flex-col gap-4 bg-white/90">
          <NavLink
            to="/about"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-stone-700 hover:bg-indigo-50"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/services"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-stone-700 hover:bg-indigo-50"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </NavLink>
          <NavLink
            to="/testimonials"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-stone-700 hover:bg-indigo-50"
            onClick={() => setMenuOpen(false)}
          >
            Testimonials
          </NavLink>
          <NavLink
            to="/contact"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-stone-700 hover:bg-indigo-50"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
          <NavLink
            to="/book-now"
            className="inline-flex w-full items-center justify-center rounded-full bg-indigo-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-800"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;
