import { useMemo, useState } from "react";

const SERVICES = [
  { value: "energy", label: "1:1 Energy Healing" },
  { value: "fire", label: "Group Fire Ceremony" },
  { value: "other", label: "Other / Inquiry" },
];

function BookingForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    service: "energy",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const isValid = useMemo(() => {
    return /\S+@\S+\.\S+/.test(values.email.trim());
  }, [values.email]);

  const handleChange = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!values.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!isValid) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setStatus("sending");

    try {
      // Placeholder for real API submission
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus("success");
      setValues({ name: "", email: "", service: "energy", message: "" });
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="book"
      className="py-20 px-6 bg-gradient-to-b from-white via-indigo-50 to-white"
    >
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4 text-center">
          <h3 className="text-3xl font-serif text-stone-900">Book a session</h3>
          <p className="text-stone-600">
            Submit your booking request and we’ll follow up with next steps and
            available times.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-6 rounded-3xl bg-white/60 p-8 shadow-xl ring-1 ring-stone-200 backdrop-blur-xl"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">Name</span>
              <input
                value={values.name}
                onChange={handleChange("name")}
                required
                className="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                placeholder="Your full name"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-stone-700">Email</span>
              <input
                value={values.email}
                onChange={handleChange("email")}
                required
                type="email"
                className="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium text-stone-700">
              Preferred service
            </span>
            <select
              value={values.service}
              onChange={handleChange("service")}
              className="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            >
              {SERVICES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-stone-700">
              Notes or questions
            </span>
            <textarea
              value={values.message}
              onChange={handleChange("message")}
              rows={4}
              className="w-full resize-none rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              placeholder="Anything you'd like me to know before our session"
            />
          </label>

          {error ? (
            <p className="text-sm font-medium text-rose-600">{error}</p>
          ) : null}

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-stone-600">
              Prefer to book by email? Send a message to
              <a
                className="ml-1 font-medium text-indigo-900 underline"
                href="mailto:whitelotus750@gmail.com"
              >
                whitelotus750@gmail.com
              </a>
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center rounded-full bg-indigo-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send booking request"}
            </button>
          </div>

          {status === "success" ? (
            <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              Thank you! Your request was sent. I’ll be in touch shortly.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default BookingForm;
