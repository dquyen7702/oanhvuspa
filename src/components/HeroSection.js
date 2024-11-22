import React from "react";
import banner1 from "../assets/images/Banner_oanhVu.png";
import banner2 from "../assets/images/Banner_oanhVu_mb.png";

const HeroSection = () => {
    return (
        <section className="w-full">
            <picture>
                {/* Hiển thị banner2 trên màn hình nhỏ */}
                <source srcSet={banner2} media="(max-width: 768px)" />
                {/* Hiển thị banner1 trên màn hình lớn */}
                <img
                    src={banner1}
                    alt="Banner"
                    className="w-full h-auto object-cover" // Đảm bảo hình ảnh full chiều ngang
                />
            </picture>
        </section>
    );
};

export default HeroSection;
