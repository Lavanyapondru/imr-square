
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import TrustHighlights from "./components/TrustHighlights";
import AboutSection from "./components/AboutSection";
import OurProjects from "./components/OurProjects";
import AmenitiesSection from "./components/AmenitiesSection"; 
import WhyChooseIMR from "./components/WhyChooseIMR";
import FeaturedProperties from "./components/FeaturedProperties"; 
import PropertyCategories from "./components/PropertyCategories";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Villas from "./pages/properties/Villas";
// import ResidentialPlots from "./pages/properties/ResidentialPlots";


function Home() {
  return (
    <>
      <HeroSlider />
       <TrustHighlights />

      <AboutSection />
      <OurProjects />
      <AmenitiesSection />

      <WhyChooseIMR />
      <FeaturedProperties />
      <PropertyCategories />
      <Testimonials />
         <Footer />

         


    </>
  );
}

function PlaceholderPage({ title }) {
  return (
    <section className="container py-5 text-center">
      <h1>{title}</h1>
      <p>Page content will be added in the next steps.</p>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

<Routes>
  <Route path="/" element={<Home />} />

  <Route path="/about" element={<About />} />

  <Route path="/projects" element={<Projects />} />

  <Route path="/services" element={<Services />} />

  <Route path="/gallery" element={<Gallery />} />

  <Route path="/contact" element={<Contact />} />

  {/* Property Pages */}
  <Route path="/properties/villas" element={<Villas />} />

  {/* <Route
    path="/properties/residential-plots"
    element={<ResidentialPlots />}
  /> */}

  {/* Placeholder for upcoming property pages */}
  <Route
    path="/properties/:type"
    element={<PlaceholderPage title="Our Properties" />}
  />
</Routes>
    </BrowserRouter>
  );
}

export default App;
