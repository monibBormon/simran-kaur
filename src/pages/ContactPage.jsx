import { Calendar, Globe, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import Layout from "../components/shared/layout";

function ContactPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-stone-50">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 text-center">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.24),transparent_55%)]" />
          <div className="max-w-4xl mx-auto">
            <Sparkles className="mx-auto mb-6 text-indigo-400" size={32} />
            <h1 className="text-5xl md:text-6xl font-serif mb-6 leading-tight text-stone-900">
              Connect & Begin Your Healing Journey
            </h1>
            <p className="text-lg text-stone-600 mb-10 max-w-3xl mx-auto">
              We are dedicated to providing exceptional spiritual healing
              services tailored to your needs. Discover your healing journey
              designed to promote your well-being and inner harmony.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a
                href="tel:+447361149725"
                className="inline-flex items-center justify-center rounded-full bg-indigo-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-800"
              >
                <Phone className="mr-2" size={16} />
                Call Now
              </a>
              <a
                href="mailto:whitelotus750@gmail.com"
                className="inline-flex items-center justify-center rounded-full border border-indigo-900 bg-white/80 px-8 py-4 text-sm font-semibold text-indigo-900 shadow-sm transition hover:bg-indigo-50"
              >
                <Mail className="mr-2" size={16} />
                Send Email
              </a>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-stone-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Get in touch if you have any questions or to schedule a healing
              session.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
            {/* Phone */}
            <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="text-indigo-900" size={24} />
              </div>
              <h3 className="text-xl font-serif mb-4 text-stone-900">Phone</h3>
              <a
                href="tel:+447361149725"
                className="text-lg text-indigo-900 hover:text-indigo-800 transition-colors font-medium"
              >
                +44 7361149725
              </a>
            </div>

            {/* Email */}
            <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="text-indigo-900" size={24} />
              </div>
              <h3 className="text-xl font-serif mb-4 text-stone-900">Email</h3>
              <a
                href="mailto:whitelotus750@gmail.com"
                className="text-lg text-indigo-900 hover:text-indigo-800 transition-colors font-medium"
              >
                whitelotus750@gmail.com
              </a>
            </div>

            {/* Location */}
            <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-indigo-900" size={24} />
              </div>
              <h3 className="text-xl font-serif mb-4 text-stone-900">
                Location
              </h3>
              <p className="text-lg text-stone-600 font-medium">
                Leicester, England
                <br />
                United Kingdom
              </p>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-serif text-center mb-12 text-stone-900">
              Energy Exchange
            </h2>
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              {/* Healing Sessions */}
              <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 transition hover:-translate-y-1 hover:shadow-lg backdrop-blur">
                <Calendar className="text-indigo-900 mb-4" size={28} />
                <h3 className="text-2xl font-serif mb-4 text-stone-900">
                  Healing Sessions
                </h3>
                <p className="text-stone-600 mb-6">
                  Personalized spiritual healing sessions tailored to your
                  unique needs and energy.
                </p>
                <div className="text-2xl font-semibold text-indigo-900">
                  £60 / hour
                </div>
              </div>

              {/* Tantric Hawan */}
              <div className="bg-stone-900 p-8 rounded-2xl shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Sparkles className="text-indigo-300 mb-4" size={28} />
                <h3 className="text-2xl font-serif mb-4 text-white">
                  Tantric Hawan Sacred Fire Ceremony
                </h3>
                <p className="text-stone-300 mb-6">
                  Powerful sacred fire ceremony for deep transformation and
                  spiritual awakening.
                </p>
                <div className="text-2xl font-semibold text-indigo-300">
                  £100
                </div>
              </div>
            </div>
          </div>

          {/* Global Availability */}
          <div className="text-center mb-16">
            <div className="bg-linear-to-r from-indigo-900 to-stone-900 p-8 rounded-2xl shadow-lg text-white max-w-2xl mx-auto">
              <Globe className="mx-auto mb-4" size={32} />
              <h3 className="text-2xl font-serif mb-4">Global Availability</h3>
              <p className="text-lg text-indigo-100">
                Services are available globally. All sessions are conducted
                remotely via phone for your convenience.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white/70 p-8 rounded-2xl shadow-sm border border-stone-100 backdrop-blur max-w-2xl mx-auto">
              <h3 className="text-2xl font-serif mb-4 text-stone-900">
                Ready to Begin Your Transformation?
              </h3>
              <p className="text-lg text-stone-600 mb-6">
                Take the first step towards healing and spiritual growth.
                Contact us today to schedule your session.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+447361149725"
                  className="inline-flex items-center justify-center rounded-full bg-indigo-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-800"
                >
                  <Phone className="mr-2" size={16} />
                  Call to Book
                </a>
                <a
                  href="mailto:whitelotus750@gmail.com"
                  className="inline-flex items-center justify-center rounded-full border border-indigo-900 bg-white px-8 py-4 text-sm font-semibold text-indigo-900 shadow-sm transition hover:bg-indigo-50"
                >
                  <Mail className="mr-2" size={16} />
                  Send Message
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default ContactPage;
