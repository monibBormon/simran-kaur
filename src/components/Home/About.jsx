function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-b from-white via-indigo-50 to-white"
    >
      <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h3 className="text-3xl font-serif text-stone-900 mb-4">
            Guided Spiritual Support
          </h3>
          <p className="text-stone-600 mb-6 leading-relaxed">
            I blend ancient practices with modern clarity to help you realign
            with your highest self. Whether you’re navigating a big life
            transition or seeking ongoing healing, each session is crafted to
            meet you where you are.
          </p>
          <ul className="space-y-3 text-stone-700">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              Personalized chakra and energy clearing
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              Intuitive guidance for relationships + career direction
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              Global online sessions with secure payment and privacy
            </li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white/70 p-8 shadow-xl ring-1 ring-indigo-100 backdrop-blur">
          <h4 className="text-xl font-semibold text-stone-900 mb-3">
            Ready to begin?
          </h4>
          <p className="text-stone-600 mb-6">
            Book a free 10-minute consult to explore what feels aligned for you.
          </p>
          <a
            href="#services"
            className="inline-flex w-full items-center justify-center rounded-full bg-indigo-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-800"
          >
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
