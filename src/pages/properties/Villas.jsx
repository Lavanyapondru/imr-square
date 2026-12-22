import React from "react";
import VillasHero from "../../components/properties/villas/VillasHero";
import FeaturedVillaProject from "../../components/properties/villas/FeaturedVillaProject";
import ProjectHighlights from "../../components/properties/villas/ProjectHighlights";
// import VillaSpecifications from "../../components/properties/villas/VillaSpecifications";
import VillaAmenities from "../../components/properties/villas/VillaAmenities";
import VillaFloorPlans from "../../components/properties/villas/VillaFloorPlans";
import VillaEnquiry from "../../components/properties/villas/VillaEnquiry";
import Footer from "../../components/Footer";

const Villas = () => {
  return (
    <>
      <VillasHero />
      <FeaturedVillaProject />
       <ProjectHighlights />
       {/* <VillaSpecifications /> */}
       <VillaAmenities />
       <VillaFloorPlans />
         <VillaEnquiry />
         <Footer/>
  
    </>
  );
};

export default Villas;