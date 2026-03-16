import { MessageCircle } from "lucide-react";

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-6 max-w-5xl mx-auto">
      <h3 className="text-3xl font-serif text-center mb-16 text-stone-900">
        The Journey of Others
      </h3>
      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="italic text-stone-600 border-l-2 border-indigo-200 pl-6"
          >
            <MessageCircle className="mb-4 text-indigo-200" size={20} />
            "Working with Simran transformed how I view my career. I felt a
            weight lift immediately after our first 1:1."
            <p className="mt-4 font-bold not-italic text-stone-900">
              — Client Name
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
