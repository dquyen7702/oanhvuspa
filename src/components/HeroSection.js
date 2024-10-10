import React from "react";
import banner from "../assets/images/Banner_oanhVu.png";

const HeroSection = () => {
    return (
        <section className="flex flex-col items-center justify-center">
            {/* Display the image */}
            <img src={banner} alt="Banner" className="w-full max-h-[600px] object-cover" />
            
            {/* Button with margin 10px on top and bottom */}
            <button className="mt-2 mb-2 px-8 py-3 bg-[#996633] hover:bg-[#f6921a] text-white rounded-lg">
                Đặt lịch ngay
            </button>
        </section>
    );
}

export default HeroSection;
