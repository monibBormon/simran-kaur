import { Calendar, Moon } from "lucide-react";
import { NavLink } from "react-router-dom";

function Services() {
  return (
    <section id="services" className="py-20 max-w-7xl mx-auto px-6">
      <h3 className="text-3xl font-serif text-center mb-16 text-stone-900">
        Sacred Offerings
      </h3>
      <div className="grid gap-12 md:grid-cols-2">
        {/* 1:1 Session */}
        <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur">
          <Calendar className="text-indigo-900 mb-4" size={28} />
          <h4 className="text-2xl font-serif mb-4 text-stone-900">
            1:1 Energy Healing
          </h4>
          <p className="text-stone-600 mb-6">
            Deeply personalized sessions focusing on clearing blocks in your
            career, money mindset, and emotional well-being.
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xl font-semibold text-stone-900">
              $150 / session
            </span>
            <NavLink
              to="/book-now"
              className="rounded-full bg-indigo-900 px-6 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800"
            >
              Book Session
            </NavLink>
          </div>
        </div>

        {/* Fire Ceremony */}
        <div
          id="fire"
          className="bg-stone-900 p-8 rounded-2xl shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <Moon className="text-indigo-300 mb-4" size={28} />
          <h4 className="text-2xl font-serif mb-4 text-white">
            Group Fire Ceremonies
          </h4>
          <p className="text-stone-300 mb-6">
            Harness the power of the Full and New Moon. A collective space for
            releasing the old and manifesting new intentions.
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xl font-semibold text-white">
              $45 / person
            </span>
            <NavLink
              to="/book-now"
              className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-stone-900 shadow-sm transition hover:bg-stone-100"
            >
              Join Circle
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
