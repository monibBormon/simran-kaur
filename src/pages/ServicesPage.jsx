import { NavLink } from "react-router-dom";
import Layout from "../components/shared/layout";

function ServicesPage() {
  const modalities = [
    {
      title: "Vortex Healing",
      description:
        'Clears limiting patterns, restoring emotional balance and energy. Holistic system, guided by divine intelligence, supports healing and spiritual awakening. "Without a doubt, Vortex Healing is the most profound and transformative experience of my life."',
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Spiritual Response Therapy (SRT)",
      description:
        "SRT is a quick and accurate spiritual healing technique that helps you remove blocks that prevent you from living a happier life.",
      color: "from-blue-500 to-teal-500",
    },
    {
      title: "Integrating Divine Union (IDU)",
      description:
        "This modality is unique and designed to help you heal your connection within or with others, especially the connections in relationships.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Galactic Consciousness Therapy (GTC)",
      description:
        "GTC focuses on activation for more and reaching for the power within.",
      color: "from-emerald-500 to-cyan-500",
    },
    {
      title: "Tantric Practices level 2 of 3",
      description: "Tantric healing practices",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Mantra Healing Vortex & Maa Kali Healing",
      description: "Shiv Shakti tantric healings",
      color: "from-rose-500 to-pink-500",
    },
    {
      title: "Theta Healing",
      description:
        "A meditation technique connects you to Theta brainwaves, allows communication with the unconscious parts of your mind. It works with the Creators energy",
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Magnified Healing",
      description:
        "A form of meditation that uses a fifth higher vibrational frequency, the healing energy of love.",
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Lama Fera & Shalvik Mantra Healing",
      description:
        "An ancient healing technique that originated in the Himalayas centuries ago and uses symbols to facilitate the process.",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Merkaba healing",
      description:
        "A spiritual practice that uses a geometric energy pattern to link the body and spirit, helping to raise awareness, heal, and grow spiritually.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Spell Reversal and Imprint Removal Healing",
      description: "Removes all kinds of negative energies and spells.",
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Owl Wisdom and Empowerment",
      description:
        "Owl spirit animals can help us connect with our own inner wisdom and tap into the power of the divine.",
      color: "from-slate-500 to-gray-500",
    },
    {
      title: "Nine Rites of the Munay Ki",
      description:
        "This modality is an initiation to become a person of wisdom and power.",
      color: "from-amber-500 to-yellow-500",
    },
    {
      title: "Reiki (Usui, Angelic, Money, DNA, Egyptian Anubis)",
      description:
        "Energy healing that uses symbols. There are several different Reiki techniques.",
      color: "from-lime-500 to-green-500",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-stone-50">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 text-center">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.24),_transparent_55%)]" />
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-serif mb-6 leading-tight text-stone-900">
              Healing Sessions with Simran
            </h1>
            <div className="w-24 h-1 bg-linear-to-r from-indigo-900 to-stone-900 mx-auto rounded-full mb-12"></div>

            <div className="rounded-3xl bg-white/70 p-8 md:p-12 shadow-xl ring-1 ring-indigo-100 backdrop-blur max-w-4xl mx-auto">
              <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
                <p>
                  We will connect with you over the phone, allowing you to
                  receive healing from the comfort of your home, anywhere in the
                  world. Each session lasts approximately one hour.
                </p>
                <p>
                  Using a kinesiology pendulum and specialized charts, we access
                  the information needed to support your healing process. This
                  approach allows us to quickly tap into the subconscious mind
                  and your soul's records.
                </p>
                <p>
                  We connect with the Creator, Universe, Source, God whatever
                  resonates most with you. This practice helps you align with
                  that higher energy and create a safe, supportive space for
                  healing.
                </p>
                <p>
                  Through the use of specific charts, we communicate directly
                  with your energy to identify imbalances on all levels—soul,
                  body, mind, and emotions—recognizing that we are all made of
                  energy.
                </p>
                <p>
                  This process facilitates the retrieval of essential insights
                  while gently uncovering and releasing energetic blockages.
                  When practiced correctly, it encourages deep healing and
                  harmonizes all dimensions of your being.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Modalities Section */}
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">
              Healing Modalities
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Discover the diverse range of healing techniques and spiritual
              practices available to support your transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modalities.map((modality, index) => (
              <div
                key={index}
                className="group bg-white/70 p-6 rounded-2xl shadow-sm ring-1 ring-indigo-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur"
              >
                <div
                  className={`w-full h-2 bg-linear-to-r ${modality.color} rounded-full mb-6`}
                ></div>
                <h3 className="text-xl font-semibold text-stone-900 mb-4 group-hover:text-stone-900 transition-colors">
                  {modality.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {modality.description}
                </p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-stone-900 rounded-3xl p-8 md:p-12 text-white max-w-4xl mx-auto">
              <h3 className="text-3xl font-serif mb-4">
                Ready to Begin Your Healing Journey?
              </h3>
              <p className="text-lg mb-8 text-stone-300">
                Each modality is carefully selected to address your unique needs
                and support your spiritual growth. Let's explore which approach
                resonates with your soul.
              </p>
              <NavLink
                to="/book-now"
                className="bg-white text-stone-900 px-8 py-4 rounded-full font-semibold hover:bg-stone-100 hover:scale-105 transition-all duration-300 shadow-lg inline-flex items-center justify-center"
              >
                Book Your Session
              </NavLink>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default ServicesPage;
