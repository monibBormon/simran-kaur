import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 300);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <NavLink
      to="/book-now"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-indigo-900 px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:translate-y-[-2px] hover:bg-indigo-800 focus:outline-none focus-visible:ring "
      aria-label="Book now"
    >
      Book Now
    </NavLink>
  );
}
