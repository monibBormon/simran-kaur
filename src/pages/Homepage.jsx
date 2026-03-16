import About from "../components/Home/About";
import BookingForm from "../components/Home/BookingForm";
import Hero from "../components/Home/Hero";
import Notice from "../components/Home/Notice";
import Services from "../components/Home/Services";
import Testimonials from "../components/Home/Testimonials";
import Layout from "../components/shared/layout";

function HomePage() {
  return (
    <Layout>
      <div>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services />

        {/* Booking form */}
        <BookingForm />

        {/* Booking Notice & Payments */}
        <Notice />

        {/* Testimonials */}
        <Testimonials />
      </div>
    </Layout>
  );
}

export default HomePage;
