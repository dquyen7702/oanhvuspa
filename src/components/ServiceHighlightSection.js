import React from "react";
import imgseoro from "../assets/images/img-seo-ro.png"
import imglamtrang from "../assets/images/img-lam-trang.png"
import imgchamsoda from "../assets/images/img-chamsoda.png"

const ServiceHighlightSection = () => {
  return (
    <>
      <section className="bg-gray-2 pb-10 pt-5 dark:bg-dark lg:pb-[60px] lg:pt-[60px]">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <SingleCard
              image={imgseoro}
              CardTitle="Điều trị MỤN - NÁM - RỖ"
              titleHref="/#"
              btnHref="/#"
              CardDescription="Giúp bạn lấy lại làn da mịn màng, tươi trẻ và tự tin. Với liệu trình hiện đại, an toàn và được thực hiện bởi đội ngũ chuyên gia giàu kinh nghiệm, chúng tôi cam kết mang đến hiệu quả tối ưu trong việc cải thiện làn da, xóa mờ khuyết điểm và khôi phục sự rạng rỡ cho bạn."
              Button="View Details"
            />
            <SingleCard
              image={imglamtrang}
              CardTitle="Tắm trắng Face - Tẩy da chết - Body"
              CardDescription="Mang đến cho bạn làn da sáng mịn. Với quy trình chăm sóc da toàn diện, kết hợp các liệu trình hiện đại và an toàn, chúng tôi giúp làm sạch sâu, loại bỏ tế bào chết và nuôi dưỡng làn da khỏe mạnh, mịn màng, mang lại cảm giác thư giãn và tươi mới cho cơ thể bạn."
              Button="View Details"
            />
            <SingleCard
              image={imgchamsoda}
              CardTitle="Dịch vụ Phục hồi da - Căng Bóng"
              CardDescription="tái tạo và nuôi dưỡng làn da từ bên trong, mang lại vẻ căng mịn, sáng khỏe và tươi trẻ tự nhiên. Với công nghệ tiên tiến và liệu trình chăm sóc đặc biệt, chúng tôi cam kết cải thiện độ đàn hồi, làm mờ nếp nhăn và phục hồi độ ẩm cho làn da, giúp bạn tự tin tỏa sáng với vẻ ngoài rạng rỡ."
              Button="View Details"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceHighlightSection;

const SingleCard = ({
  image,
  Button,
  CardDescription,
  CardTitle,
  titleHref,
  btnHref,
}) => {
  return (
    <>
      {/*  */}
      <div className="mb-10 overflow-hidden rounded-lg bg-white shadow-1 duration-300 hover:shadow-3 dark:bg-dark-2 dark:shadow-card dark:hover:shadow-3">
        <img src={image} alt="" className="w-full" />
        <div className="p-8 text-center sm:p-9 md:p-7 xl:p-9">
          <h3>
            <a
              href={titleHref ? titleHref : "/#"}
              className="mb-4 block text-xl font-semibold text-dark hover:text-primary sm:text-[22px] md:text-xl lg:text-[22px] xl:text-xl 2xl:text-[22px]"
            >
              {CardTitle}
            </a>
          </h3>
          <p className="mb-7 text-base leading-relaxed text-body-color dark:text-dark-6">
            {CardDescription}
          </p>

          {Button && (
            <a
              href={btnHref ? btnHref : "#"}
              className="inline-block rounded-full border border-gray-3 px-7 py-2 text-base font-medium text-body-color transition hover:border-primary hover:bg-[#f6921a] hover:text-white dark:border-dark-3 dark:text-dark-6"
            >
              {Button}
            </a>
          )}
        </div>
      </div>
      {/*  */}
    </>
  );
};