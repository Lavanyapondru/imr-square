
import React from "react";

import GalleryHero from "../components/gallery/GalleryHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import Footer from "../components/Footer";
// import ProjectsCTA from "../components/projects/ProjectsCTA";
// import GalleryCTA from "../components/gallery/GalleryCTA";

const Gallery = () => {
  return (
    <>
      <GalleryHero />
      <GalleryGrid />
      <Footer/>
       {/* <ProjectsCTA /> */}
      {/* <GalleryCTA /> */}
    </>
  );
};

export default Gallery;
