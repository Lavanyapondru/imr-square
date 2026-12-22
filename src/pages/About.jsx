
import React from "react";
import AboutHero from "../components/about/AboutHero";
import AboutCompany from "../components/about/AboutCompany";
import AboutMissionVision from "../components/about/AboutMissionVision";
import AboutWhyChoose from "../components/about/AboutWhyChoose";
// import AboutValues from "../components/about/AboutValues";
import AboutCTA from "../components/about/AboutCTA";
import Footer from "../components/Footer";


const About = () => {
    return (
        <>
            <AboutHero />
            <AboutCompany />
             <AboutMissionVision />
             <AboutWhyChoose />
              {/* <AboutValues /> */}
            <AboutCTA />
            <Footer/>
            {/* Next About page sections will go here */}
        </>
    );
};

export default About;
