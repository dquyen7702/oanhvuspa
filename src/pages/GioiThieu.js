import React from "react";

const GioiThieu = () => {
  const services = [
    "Làm sạch da",
    "Tẩy tế bào chết",
    "Xông hơi",
    "Massage mặt",
    "Đắp mặt nạ và dưỡng ẩm",
    "Giúp da mềm mịn và sáng khỏe",
    "Tẩy tế bào chết chuyên sâu",
    "Điều trị mụn",
    "Liệu trình trẻ hóa da",
    "Điều trị thâm nám",
    "Dưỡng trắng và cấp ẩm sâu",
    "Liệu pháp phục hồi da",
    "Cấy trắng Nano cao cấp",
    "Ủ hấp tráng nhã nắng",
    "Cấy diệp lục se khít LCL",
    "Cấy vi sinh tảo soắn Mix",
    "Cấy pha lê căng bóng",
    "Mulwang X5 trẻ hóa da",
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-pink-500 text-white text-center py-6">
        <h1 className="text-4xl font-bold">Oanh Vũ Spa & Nail</h1>
        <p className="mt-2 text-lg">Nơi chăm sóc sắc đẹp hoàn hảo</p>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Giới thiệu */}
        <section className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-pink-500">
            Chào mừng bạn đến với Oanh Vũ Spa & Nail
          </h2>
          <p className="mt-4 text-gray-600">
            Chúng tôi mang đến những liệu pháp chăm sóc sắc đẹp hiện đại, giúp
            bạn luôn rạng rỡ và tự tin.
          </p>
        </section>

        {/* Dịch vụ */}
        <section>
          <h2 className="text-2xl font-semibold text-pink-500 mb-6">Dịch vụ của chúng tôi</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <li
                key={index}
                className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-700 font-medium">{service}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-pink-500 text-white text-center py-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Oanh Vũ Spa & Nail. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default GioiThieu;
