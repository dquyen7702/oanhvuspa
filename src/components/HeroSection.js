import React from "react";
import banner from "../assets/images/Banner_oanhVu.png";

const HeroSection = () => {
    return (
        <section className="flex flex-col items-center justify-center">
            {/* Display the image */}
            <img src={banner} alt="Banner" className="w-full max-h-[600px] object-cover" />
            
        </section>
    );
}

export default HeroSection;
