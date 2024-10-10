import React from "react";

const Footer = () => {
    return(
        <footer className="bg-customBrown text-white py-10">
            <div className="container mx-auto flex flex-col md:flex-row justify-between gap-10">
                {/* Cột 1 */}
                <div className="flex-1">
                    <h3 className="text-lg font-bold mb-4">LIÊN HỆ VỚI CHÚNG TÔI</h3>
                    <ul className="text-left space-y-2 ml-[56px]">
                        <li className="flex items-center"><i className="fa fa-phone mr-2"></i>Phone: 093 596 35 94</li>
                        <li className="flex items-center"><i className="fa fa-envelope mr-2"></i>Email: kimoanhvothi738@gmail.com</li>
                        <li className="flex items-center"><i className="fa fa-globe mr-2"></i><a href="#" className="">Web: https://oanhvuspa.vn/</a></li>
                        <li className="flex items-center"><i className="fa fa-location-arrow mr-2"></i>La Ỷ, Phường Phú Thượng, Thừa Thiên Huế, Việt Nam</li>
                    </ul>
                    <ul className="flex mx-auto gap-10 justify-center mt-10">
                        <li className="w-[60px] h-[60px] border border-black hover:bg-[#f6921a] flex items-center justify-center transition-colors duration-300">
                            <a href="https://www.facebook.com/quy.quy.5076798" target="_blank">
                            <i className="fa-brands fa-facebook-f text-black text-2xl"></i>
                            </a>
                        </li>
                        <li className="w-[60px] h-[60px] border border-black hover:bg-[#f6921a] flex items-center justify-center transition-colors duration-300">
                            <a href="https://www.tiktok.com/@kimoanh.1309" target="_blank">
                            <i className="fa-brands fa-tiktok text-black text-2xl"></i>
                            </a>
                        </li>
                        <li className="w-[60px] h-[60px] border border-black hover:bg-[#f6921a] flex items-center justify-center transition-colors duration-300">
                            <a href="https://www.instagram.com/explore/locations/102323275813456/oanh-vu-spa-nail" target="_blank">
                            <i className="fa-brands fa-instagram text-black text-2xl"></i>
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Cột 2 */}
                <div className="flex-1">
                    <h3 className="text-lg font-bold mb-4">KẾT NỐI VỚI CHÚNG TÔI</h3>
                    <aside className="widget widget_facebook">
                        <div className="fb-page" data-href="https://www.facebook.com/1309kimoanh"
                            data-tabs="timeline" data-width="400" data-height="250" data-small-header="false"
                            data-adapt-container-width="false" data-hide-cover="false"
                            data-show-facepile="false">
                        <blockquote cite="https://www.facebook.com/1309kimoanh" 
                            className="fb-xfbml-parse-ignore"><a
                                href="https://www.facebook.com/1309kimoanh">Oanh Vũ Spa &amp; Nail</a>
                        </blockquote>
                        </div>

                        <div id="fb-root"></div>
                        <script async defer crossorigin="anonymous"
                            src="https://connect.facebook.net/vi_VN/sdk.js#xfbml=1&version=v19.0"

                            nonce="aVgOynZ9"></script>
                    </aside>
                </div>

                {/* Cột 3 */}
                <div className="flex-1">
                    <h3 className="text-lg font-bold mb-4">ĐẾN VỚI CHÚNG TÔI</h3>
                    <div className="flex justify-center">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.5237424821635!2d107.58819102589814!3d16.499636027770457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3141a1aa07c8fe33%3A0xeda59c466f3fea00!2zVGjDtG4gTGEg4bu3LCBwaMO6IHRoxrDhu6NuZywgcGjDuiB2YW5nLCB0aOG7q2EgdGhpw6puIGh14bq_!5e0!3m2!1svi!2s!4v1706973063768!5m2!1svi!2s"
                            width="400" 
                            height="250" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
