import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/shared/ScrollToTop";
import AboutPage from "./pages/AboutPage";
import BookNowPage from "./pages/BookNowPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/Homepage";
import ServicesPage from "./pages/ServicesPage";
import TestimonialsPage from "./pages/TestimonialsPage";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book-now" element={<BookNowPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
