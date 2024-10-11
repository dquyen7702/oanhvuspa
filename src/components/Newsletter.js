import React from "react";

const Newsletter = () => {
    return (
        <div className="bg-gradient-to-t from-yellow-700 via-yellow-600 to-yellow-700 py-20 px-4 ">
            <div className="max-w-4xl w-full mx-auto text-center">
                <h2 className="text-gray-800 text-4xl md:text-5xl  mb-6 leading-[45px]">Đăng ký nhận ưu đãi của chúng tôi</h2>
                <p className="text-base text-gray-800">Luôn cập nhật những tin tức mới nhất và ưu đãi độc quyền của chúng tôi. Hãy tham gia cộng đồng của chúng tôi ngay hôm nay!</p>

                <div className="mt-12 bg-white flex items-center sm:p-4 p-2 max-w-xl mx-auto rounded-2xl border border-gray-300">
                <input type="email" placeholder="Nhập email của bạn!" className="w-full bg-transparent py-4 px-2 text-black text-base border-none outline-none" />
                <button className="bg-[#996633] hover:bg-[#f6921a] text-white text-base py-4 px-4 sm:px-8 rounded-xl focus:outline-none">
                    Subscribe
                </button>
                </div>
            </div>
        </div>
    );
};

export default Newsletter;