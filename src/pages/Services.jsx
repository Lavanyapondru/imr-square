import React from "react";

import ServicesHero from "../components/services/ServicesHero";
import RealEstateServices from "../components/services/RealEstateServices";
import ServicesWhyChoose from "../components/services/ServicesWhyChoose";
import ServicesJourney from "../components/services/ServicesJourney";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <>
      <ServicesHero />
      <RealEstateServices />
      <ServicesWhyChoose />
      
      <ServicesCTA />
      <ServicesJourney />
      <Footer/>
    </>
  );
};

export default Services;