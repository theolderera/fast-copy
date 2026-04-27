import { useEffect, useState } from "react";
import { Rating } from "@mui/material";
import { Truck, Headphones, ShieldCheck, ArrowUp } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { apiProduct } from "../services/apiProduct";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import iph1 from "../assets/iph11.png";
import iph2 from "../assets/iph22.png";
import iph3 from "../assets/iph33.png";
import iph4 from "../assets/iph44.png";
import iph5 from "../assets/iph55.png";
import img5 from "../assets/img5.svg";
import img6 from "../assets/img6.svg";
import img7 from "../assets/img7.svg";
import img8 from "../assets/img8.svg";
import img9 from "../assets/img9.svg";
import { Link } from "react-router-dom";
import { useWishlist } from "../services/storeWishlist";
import { useCart } from "../services/storeCart";

const categories = [
  { name: "Woman's Fashion", hasArrow: true },
  { name: "Men's Fashion", hasArrow: true },
  { name: "Electronics", hasArrow: false },
  { name: "Home & Lifestyle", hasArrow: false },
  { name: "Medicine", hasArrow: false },
  { name: "Sports & Outdoor", hasArrow: false },
  { name: "Baby's & Toys", hasArrow: false },
  { name: "Groceries & Pets", hasArrow: false },
  { name: "Health & Beauty", hasArrow: false },
];

const appleIcon = (
  <svg width="22" height="26" viewBox="0 0 26 32" fill="white">
    <path
      d="M21.514 16.94c-.032-3.182 1.39-5.58 4.283-7.34-1.584-2.272-3.96-3.526-7.08-3.774-2.96-.24-6.2 1.74-7.39 1.74-1.26 0-4.12-1.66-6.34-1.66C1.614 5.98-1.746 9.68-1.746 17.18c0 2.22.406 4.51 1.22 6.88 1.08 3.14 4.98 10.84 9.04 10.72 2.12-.06 3.62-1.52 6.28-1.52 2.58 0 3.96 1.52 6.34 1.52 4.1-.06 7.62-7.1 8.66-10.24-5.52-2.6-5.28-7.62-5.28-7.62zM17.694 3.58c2.34-2.82 2.12-5.4 2.06-6.34-2.06.12-4.44 1.42-5.8 3.06-1.5 1.78-2.38 3.96-2.2 6.44 2.24.18 4.28-1.14 5.94-3.16z"
      transform="translate(2,3) scale(0.75)"
    />
  </svg>
);

const sliderContent = {
  subtitle: "iPhone 14 Series",
  title: "Up to 10%\noff Voucher",
};

const slides = [
  { image: iph1 },
  { image: iph2 },
  { image: iph3 },
  { image: iph4 },
  { image: iph5 },
];

const Home = () => {
  const { data, getProduct } = apiProduct();
  const { wishlist, toggleWishlist } = useWishlist();
  const { cart, toggleCart } = useCart();

  const [timeLeft, setTimeLeft] = useState(343196);

  useEffect(() => {
    getProduct();

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (24 * 3600));
  const hours = Math.floor((timeLeft % (24 * 3600)) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  return (
    <>
      <div className="px-[150px] my-10">
        <div className="flex justify-between gap-10">
          <div className="w-[230px] flex-shrink-0 border-r border-[#cdcccc] border-opacity-30 pt-10 pb-4 pr-6">
            <ul className="flex flex-col gap-4">
              {categories.map((cat, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="flex items-center justify-between text-[16px] text-black hover:text-[#DB4444] transition-colors"
                  >
                    <span className="font-medium">{cat.name}</span>
                    {cat.hasArrow && (
                      <svg
                        width="8"
                        height="14"
                        viewBox="0 0 8 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 1l6 6-6 6" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full pt-10 overflow-hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{
                clickable: true,
                bulletClass: "swiper-custom-bullet",
                bulletActiveClass: "swiper-custom-bullet-active",
              }}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              loop={true}
              className="w-full h-[344px] bg-black"
            >
              {slides.map((slide, i) => (
                <SwiperSlide key={i}>
                  <div className="w-full h-full text-white flex items-center justify-between px-[64px] pb-6 pt-4">
                    <div className="flex flex-col gap-5 max-w-[300px]">
                      <div className="flex items-center gap-4">
                        {appleIcon}
                        <span className="text-[16px] font-normal tracking-wide">
                          {sliderContent.subtitle}
                        </span>
                      </div>
                      <h2 className="text-[48px] font-semibold leading-[1.2] tracking-wider whitespace-pre-line mt-1">
                        {sliderContent.title}
                      </h2>
                      <div className="mt-4">
                        <a
                          href="#"
                          className="flex items-center gap-2 text-[16px] font-medium w-max hover:opacity-80 transition-opacity"
                        >
                          <span className="border-b-[1.5px] border-white pb-[2px]">
                            Shop Now
                          </span>
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </svg>
                        </a>
                      </div>
                    </div>
                    <div className="h-full flex items-center justify-end relative bottom-[-15px]">
                      <img
                        src={slide.image}
                        alt="iPhone"
                        className="h-[300px] w-auto object-contain"
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <style>{`
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

            .swiper-custom-bullet {
                width: 12px;
                height: 12px;
                display: inline-block;
                border-radius: 50%;
                background: #808080;
                margin: 0 6px !important;
                cursor: pointer;
                transition: all 0.3s ease;
                opacity: 1;
                }
                .swiper-custom-bullet-active {
                    background: #DB4444;
                    border: 2px solid white;
                    box-shadow: 0 0 0 2px #DB4444;
            }
            .swiper-pagination {
                bottom: 16px !important;
              position: absolute;
              width: 100%;
              text-align: center;
              z-index: 10;
              }
              `}</style>
          </div>
        </div>
      </div>

      <section className="w-full bg-white px-[150px] pt-[56px] pb-[70px]">
        <div className="flex items-center gap-[16px]">
          <div className="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]" />
          <span className="text-[16px] font-semibold leading-[20px] text-[#DB4444]">
            Today&apos;s
          </span>
        </div>

        <div className="mt-[24px] flex items-end justify-between">
          <div className="flex items-end gap-[87px]">
            <h2 className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black">
              Flash Sales
            </h2>

            <div className="flex items-end gap-[17px]">
              <div className="flex flex-col gap-[4px]">
                <span className="text-[12px] font-medium leading-[18px] text-black">
                  Days
                </span>
                <span className="text-[40px] font-bold leading-[30px] tracking-[0.04em] text-black">
                  {formatNumber(days)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-[2px] pb-[8px]">
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
              </div>

              <div className="flex flex-col gap-[4px]">
                <span className="text-[12px] font-medium leading-[18px] text-black">
                  Hours
                </span>
                <span className="text-[40px] font-bold leading-[30px] tracking-[0.04em] text-black">
                  {formatNumber(hours)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-[2px] pb-[8px]">
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
              </div>

              <div className="flex flex-col gap-[4px]">
                <span className="text-[12px] font-medium leading-[18px] text-black">
                  Minutes
                </span>
                <span className="text-[40px] font-bold leading-[30px] tracking-[0.04em] text-black">
                  {formatNumber(minutes)}
                </span>
              </div>

              <div className="flex flex-col items-center gap-[2px] pb-[8px]">
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
                <span className="h-[4px] w-[4px] rounded-full bg-[#E07575]" />
              </div>

              <div className="flex flex-col gap-[4px]">
                <span className="text-[12px] font-medium leading-[18px] text-black">
                  Seconds
                </span>
                <span className="text-[40px] font-bold leading-[30px] tracking-[0.04em] text-black">
                  {formatNumber(seconds)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[8px]">
            <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18L9 12L15 6"
                  stroke="black"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 18L15 12L9 6"
                  stroke="black"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-[40px] overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth snap-x snap-mandatory">
          <div className="flex min-w-max gap-[30px] pb-[8px]">
            {data?.data?.products?.map((product: any) => (
              <div key={product.id} className="w-[270px] shrink-0 snap-start">
                <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
                  {product.hasDiscount && (
                    <span className="absolute left-[12px] top-[12px] z-10 inline-flex h-[26px] items-center rounded-[4px] bg-[#DB4444] px-[12px] text-[12px] font-normal leading-[18px] text-white">
                      -
                      {Math.round(
                        ((product.price - product.discountPrice) /
                          product.price) *
                          100,
                      )}
                      %
                    </span>
                  )}

                  <div className="absolute right-[12px] top-[12px] z-10 flex flex-col gap-[8px]">
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill={
                          wishlist.find((p) => p.id === product.id)
                            ? "#DB4444"
                            : "none"
                        }
                      >
                        <path
                          d="M12.001 20.727L10.55 19.406C5.4 14.736 2 11.65 2 7.864C2 4.778 4.42 2.5 7.5 2.5C9.24 2.5 10.91 3.31 12.001 4.586C13.091 3.31 14.761 2.5 16.501 2.5C19.581 2.5 22.001 4.778 22.001 7.864C22.001 11.65 18.601 14.736 13.451 19.416L12.001 20.727Z"
                          stroke={
                            wishlist.find((p) => p.id === product.id)
                              ? "#DB4444"
                              : "#000000"
                          }
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <Link
                      to={`/info/${product.id}`}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M1 12C2.73 7.61 7.01 4.5 12 4.5C16.99 4.5 21.27 7.61 23 12C21.27 16.39 16.99 19.5 12 19.5C7.01 19.5 2.73 16.39 1 12Z"
                          stroke="#000000"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="#000000"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </Link>
                  </div>

                  <Link to={`/info/${product.id}`}>
                    <img
                      src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                      alt={product.productName}
                      className="h-[180px] w-auto max-w-[190px] object-contain"
                    />
                  </Link>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleCart(product);
                    }}
                    style={{
                      backgroundColor: cart.find(
                        (p: any) => p.id === product.id,
                      )
                        ? "#DB4444"
                        : "black",
                    }}
                    className="absolute bottom-0 left-0 z-10 flex h-[41px] w-full translate-y-full items-center justify-center rounded-b-[4px] bg-black text-[16px] font-medium leading-[24px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {cart.find((p: any) => p.id === product.id)
                      ? "Remove From Cart"
                      : "Add To Cart"}
                  </button>
                </div>

                <div className="pt-[16px]">
                  <h3 className="text-[16px] font-medium leading-[24px] text-black line-clamp-1">
                    {product.productName}
                  </h3>

                  <div className="mt-[8px] flex items-center gap-[12px]">
                    <span className="text-[16px] font-medium leading-[24px] text-[#DB4444]">
                      $
                      {product.hasDiscount
                        ? product.discountPrice
                        : product.price}
                    </span>
                    {product.hasDiscount && (
                      <span className="text-[16px] font-medium leading-[24px] text-black/50 line-through">
                        ${product.price}
                      </span>
                    )}
                  </div>

                  <div className="mt-[8px] flex items-center gap-[8px]">
                    <div className="flex items-center">
                      <Rating
                        name={`rating-s2-${product.id}`}
                        defaultValue={product.rating || 4}
                        precision={0.5}
                        size="small"
                        sx={{
                          color: "#FFAD33",
                          "& .MuiRating-iconEmpty": { color: "#BFBFBF" },
                          gap: "2px",
                        }}
                      />
                    </div>
                    <span className="text-[14px] font-semibold leading-[21px] text-black/50">
                      ({product.quantity})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[60px] flex justify-center">
          <Link to="/products">
            <button className="cursor-pointer h-[56px] rounded-[4px] bg-[#DB4444] px-[48px] text-[16px] font-medium leading-[24px] text-white">
              View All Products
            </button>
          </Link>
        </div>
      </section>

      <section className="w-full bg-white px-[150px] py-[70px]">
        <div className="h-px w-full bg-black/10" />

        <div className="pt-[69px]">
          <div className="flex items-center gap-[16px]">
            <div className="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]" />
            <span className="text-[16px] font-semibold leading-[20px] text-[#DB4444]">
              Categories
            </span>
          </div>

          <div className="mt-[20px] flex items-end justify-between">
            <h2 className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black">
              Browse By Category
            </h2>

            <div className="flex items-center gap-[8px]">
              <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 18L9 12L15 6"
                    stroke="black"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 18L15 12L9 6"
                    stroke="black"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-[60px] flex items-center gap-[30px]">
            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-black/30 bg-white">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <path
                  d="M22.1667 14H33.8333C35.122 14 36.1667 15.0447 36.1667 16.3333V39.6667C36.1667 40.9553 35.122 42 33.8333 42H22.1667C20.878 42 19.8333 40.9553 19.8333 39.6667V16.3333C19.8333 15.0447 20.878 14 22.1667 14Z"
                  stroke="black"
                  strokeWidth="1.6"
                />
                <path
                  d="M25.6665 18.6667H30.3332"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="37.3333" r="1.75" fill="black" />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-black">
                Phones
              </span>
            </div>

            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-black/30 bg-white">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <rect
                  x="14"
                  y="16"
                  width="28"
                  height="18.6667"
                  rx="1.5"
                  stroke="black"
                  strokeWidth="1.6"
                />
                <path
                  d="M23.3335 40.5H32.6668"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M28 34.6667V40.5"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-black">
                Computers
              </span>
            </div>

            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-black/30 bg-white">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <rect
                  x="20.5"
                  y="12.8333"
                  width="15"
                  height="30.3333"
                  rx="4"
                  stroke="black"
                  strokeWidth="1.6"
                />
                <path
                  d="M24 18.6667H32"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M28 24.5V31.5"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25.6665 29.1667H30.3332"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-black">
                SmartWatch
              </span>
            </div>

            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-[#DB4444] bg-[#DB4444]">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <path
                  d="M18.6665 22.1667H23.3332L25.6665 18.6667H30.3332L32.6665 22.1667H37.3332C38.6218 22.1667 39.6665 23.2113 39.6665 24.5V35C39.6665 36.2887 38.6218 37.3333 37.3332 37.3333H18.6665C17.3778 37.3333 16.3332 36.2887 16.3332 35V24.5C16.3332 23.2113 17.3778 22.1667 18.6665 22.1667Z"
                  stroke="white"
                  strokeWidth="1.8"
                />
                <circle
                  cx="28"
                  cy="29.1667"
                  r="5.25"
                  stroke="white"
                  strokeWidth="1.8"
                />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-white">
                Camera
              </span>
            </div>

            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-black/30 bg-white">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <path
                  d="M18.6665 29.1667V24.5C18.6665 19.3453 22.8451 15.1667 27.9998 15.1667C33.1545 15.1667 37.3332 19.3453 37.3332 24.5V29.1667"
                  stroke="black"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <rect
                  x="16.3333"
                  y="27.9999"
                  width="5.83333"
                  height="12.8333"
                  rx="2"
                  stroke="black"
                  strokeWidth="1.8"
                />
                <rect
                  x="33.8333"
                  y="27.9999"
                  width="5.83333"
                  height="12.8333"
                  rx="2"
                  stroke="black"
                  strokeWidth="1.8"
                />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-black">
                HeadPhones
              </span>
            </div>

            <div className="flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[4px] border border-black/30 bg-white">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                <rect
                  x="14"
                  y="22.1667"
                  width="28"
                  height="11.6667"
                  rx="2.5"
                  stroke="black"
                  strokeWidth="1.6"
                />
                <path
                  d="M21 28H21.0233"
                  stroke="black"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M35 28H35.0233"
                  stroke="black"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M28 24.5V31.5"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M25.6665 28H30.3332"
                  stroke="black"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-[16px] text-[16px] font-normal leading-[24px] text-black">
                Gaming
              </span>
            </div>
          </div>
        </div>

        <div className="mt-[70px] h-px w-full bg-black/10" />
      </section>

      <section className="w-full bg-white px-[150px] pt-[80px] pb-[70px]">
        <div className="flex items-center gap-[16px]">
          <div className="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]" />
          <span className="text-[16px] font-semibold leading-[20px] text-[#DB4444]">
            This Month
          </span>
        </div>

        <div className="mt-[24px] flex items-end justify-between">
          <h2 className="text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black">
            Best Selling Products
          </h2>

          <button className="flex h-[56px] w-[159px] items-center justify-center rounded-[4px] bg-[#DB4444] text-[16px] font-medium leading-[24px] text-white">
            View All
          </button>
        </div>

        <div className="mt-[40px] overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth snap-x snap-mandatory">
          <div className="flex min-w-max gap-[30px] pb-[8px]">
            {data?.data?.products?.map((product: any) => (
              <div key={product.id} className="w-[270px] shrink-0 snap-start">
                <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
                  {product.hasDiscount && (
                    <span className="absolute left-[12px] top-[12px] z-10 inline-flex h-[26px] items-center rounded-[4px] bg-[#DB4444] px-[12px] text-[12px] font-normal leading-[18px] text-white">
                      -
                      {Math.round(
                        ((product.price - product.discountPrice) /
                          product.price) *
                          100,
                      )}
                      %
                    </span>
                  )}

                  <div className="absolute right-[12px] top-[12px] z-10 flex flex-col gap-[8px]">
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill={
                          wishlist.find((p) => p.id === product.id)
                            ? "#DB4444"
                            : "none"
                        }
                      >
                        <path
                          d="M12.001 20.727L10.55 19.406C5.4 14.736 2 11.65 2 7.864C2 4.778 4.42 2.5 7.5 2.5C9.24 2.5 10.91 3.31 12.001 4.586C13.091 3.31 14.761 2.5 16.501 2.5C19.581 2.5 22.001 4.778 22.001 7.864C22.001 11.65 18.601 14.736 13.451 19.416L12.001 20.727Z"
                          stroke={
                            wishlist.find((p) => p.id === product.id)
                              ? "#DB4444"
                              : "#000000"
                          }
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <button className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M1 12C2.73 7.61 7.01 4.5 12 4.5C16.99 4.5 21.27 7.61 23 12C21.27 16.39 16.99 19.5 12 19.5C7.01 19.5 2.73 16.39 1 12Z"
                          stroke="#000000"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="#000000"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </button>
                  </div>

                  <img
                    src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                    alt={product.productName}
                    className="h-[180px] w-auto max-w-[190px] object-contain"
                  />

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleCart(product);
                    }}
                    style={{
                      backgroundColor: cart.find(
                        (p: any) => p.id === product.id,
                      )
                        ? "#DB4444"
                        : "black",
                    }}
                    className="absolute bottom-0 left-0 z-10 flex h-[41px] w-full translate-y-full items-center justify-center rounded-b-[4px] bg-black text-[16px] font-medium leading-[24px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {cart.find((p: any) => p.id === product.id)
                      ? "Remove From Cart"
                      : "Add To Cart"}
                  </button>
                </div>

                <div className="pt-[16px]">
                  <h3 className="text-[16px] font-medium leading-[24px] text-black line-clamp-1">
                    {product.productName}
                  </h3>

                  <div className="mt-[8px] flex items-center gap-[12px]">
                    <span className="text-[16px] font-medium leading-[24px] text-[#DB4444]">
                      $
                      {product.hasDiscount
                        ? product.discountPrice
                        : product.price}
                    </span>
                    {product.hasDiscount && (
                      <span className="text-[16px] font-medium leading-[24px] text-black/50 line-through">
                        ${product.price}
                      </span>
                    )}
                  </div>

                  <div className="mt-[8px] flex items-center gap-[8px]">
                    <div className="flex items-center">
                      <Rating
                        name={`rating-s4-${product.id}`}
                        defaultValue={product.rating || 4}
                        precision={0.5}
                        size="small"
                        sx={{
                          color: "#FFAD33",
                          "& .MuiRating-iconEmpty": { color: "#BFBFBF" },
                          gap: "2px",
                        }}
                      />
                    </div>
                    <span className="text-[14px] font-semibold leading-[21px] text-black/50">
                      ({product.quantity})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[150px] mb-[70px]">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            clickable: true,
            bulletClass: "swiper-speaker-bullet",
            bulletActiveClass: "swiper-speaker-bullet-active",
          }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop={true}
          className="w-full h-[430px] bg-black rounded-[1px] pt-[70px] py-[70px]"
        >
          {[img5, img5, img5].map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="w-full flex flex-row items-center justify-between px-[50px] relative py-[30px]">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D9D9D9] opacity-30 blur-[150px] rounded-full translate-x-[20%] -translate-y-[20%] pointer-events-none" />

                <div className="z-10 flex flex-col items-start px-[10px]">
                  <span className="text-[#00FF66] text-[16px] font-semibold leading-[20px]">
                    Categories
                  </span>
                  <h2 className="text-white text-[48px] font-semibold leading-[60px] tracking-wide mt-[32px]">
                    Enhance Your
                    <br />
                    Music Experience
                  </h2>

                  <div className="flex items-center gap-[24px] mt-[32px]">
                    <div className="w-[62px] h-[62px] bg-white rounded-full flex flex-col items-center justify-center">
                      <span className="text-[16px] font-bold leading-[20px] text-black">
                        23
                      </span>
                      <span className="text-[11px] font-normal leading-[14px] text-black">
                        Hours
                      </span>
                    </div>
                    <div className="w-[62px] h-[62px] bg-white rounded-full flex flex-col items-center justify-center">
                      <span className="text-[16px] font-bold leading-[20px] text-black">
                        05
                      </span>
                      <span className="text-[11px] font-normal leading-[14px] text-black">
                        Days
                      </span>
                    </div>
                    <div className="w-[62px] h-[62px] bg-white rounded-full flex flex-col items-center justify-center">
                      <span className="text-[16px] font-bold leading-[20px] text-black">
                        59
                      </span>
                      <span className="text-[11px] font-normal leading-[14px] text-black">
                        Minutes
                      </span>
                    </div>
                    <div className="w-[62px] h-[62px] bg-white rounded-full flex flex-col items-center justify-center">
                      <span className="text-[16px] font-bold leading-[20px] text-black">
                        35
                      </span>
                      <span className="text-[11px] font-normal leading-[14px] text-black">
                        Seconds
                      </span>
                    </div>
                  </div>

                  <button className="mt-[40px] bg-[#00FF66] hover:bg-green-500 transition-colors text-white h-[56px] px-[48px] rounded-[4px] text-[16px] font-medium leading-[24px]">
                    Buy Now!
                  </button>
                </div>

                <div className="z-10 flex items-center justify-center pr-[40px] relative">
                  <div className="absolute w-[400px] h-[400px] bg-white opacity-20 blur-[150px] rounded-full pointer-events-none" />
                  <img
                    src={slide}
                    alt={`Speaker Slide ${i + 1}`}
                    className="h-[330px] w-auto max-w-[500px] object-contain drop-shadow-[0_25px_35px_rgba(255,255,255,0.05)]"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}

          <style>{`
            .swiper-speaker-bullet {
              width: 12px;
              height: 12px;
              display: inline-block;
              border-radius: 50%;
              background: #FFFFFF;
              opacity: 0.5;
              margin: 0 6px !important;
              cursor: pointer;
              transition: all 0.3s ease;
            }
            .swiper-speaker-bullet-active {
              background: #00FF66;
              opacity: 1;
              box-shadow: 0 0 0 2px #00FF66, inset 0 0 0 2px white;
            }
          `}</style>
        </Swiper>
      </section>

      <section className="w-full bg-white px-[150px] pt-[80px] pb-[70px]">
        <div className="flex items-center gap-[16px]">
          <div className="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]" />
          <span className="text-[16px] font-semibold leading-[20px] text-[#DB4444]">
            Our Products
          </span>
        </div>

        <h2 className="mt-[24px] text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-black">
          Explore Our Products
        </h2>

        <div className="mt-[60px] grid grid-cols-4 gap-x-[30px] gap-y-[40px]">
          {data?.data?.products?.map((product: any) => (
            <div key={product.id} className="w-[270px]">
              <div className="group relative flex h-[250px] items-center justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
                <div className="absolute right-[12px] top-[12px] z-10 flex flex-col gap-[8px]">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={
                        wishlist.find((p) => p.id === product.id)
                          ? "#DB4444"
                          : "none"
                      }
                    >
                      <path
                        d="M12.001 20.727L10.55 19.406C5.4 14.736 2 11.65 2 7.864C2 4.778 4.42 2.5 7.5 2.5C9.24 2.5 10.91 3.31 12.001 4.586C13.091 3.31 14.761 2.5 16.501 2.5C19.581 2.5 22.001 4.778 22.001 7.864C22.001 11.65 18.601 14.736 13.451 19.416L12.001 20.727Z"
                        stroke={
                          wishlist.find((p) => p.id === product.id)
                            ? "#DB4444"
                            : "#000000"
                        }
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <button className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M1 12C2.73 7.61 7.01 4.5 12 4.5C16.99 4.5 21.27 7.61 23 12C21.27 16.39 16.99 19.5 12 19.5C7.01 19.5 2.73 16.39 1 12Z"
                        stroke="#000000"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="#000000"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </button>
                </div>

                {product.hasDiscount && (
                  <span className="absolute left-[12px] top-[12px] z-10 inline-flex h-[26px] items-center rounded-[4px] bg-[#DB4444] px-[12px] text-[12px] font-normal leading-[18px] text-white">
                    -
                    {Math.round(
                      ((product.price - product.discountPrice) /
                        product.price) *
                        100,
                    )}
                    %
                  </span>
                )}
                {!product.hasDiscount && product.isNew && (
                  <span className="absolute left-[12px] top-[12px] z-10 inline-flex h-[26px] items-center rounded-[4px] bg-[#00FF66] px-[12px] text-[12px] font-normal leading-[18px] text-white">
                    NEW
                  </span>
                )}
                <img
                  src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                  alt={product.productName}
                  className="h-[180px] w-auto max-w-[190px] object-contain"
                />

                <button className="absolute bottom-0 left-0 z-10 flex h-[41px] w-full translate-y-full items-center justify-center rounded-b-[4px] bg-black text-[16px] font-medium leading-[24px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Add To Cart
                </button>
              </div>

              <div className="pt-[16px]">
                <h3 className="text-[16px] font-medium leading-[24px] text-black line-clamp-1">
                  {product.productName}
                </h3>

                <div className="mt-[8px] flex items-center gap-[12px]">
                  <span className="text-[16px] font-medium leading-[24px] text-[#DB4444]">
                    $
                    {product.hasDiscount
                      ? product.discountPrice
                      : product.price}
                  </span>
                  {product.hasDiscount && (
                    <span className="text-[16px] font-medium leading-[24px] text-black/50 line-through">
                      ${product.price}
                    </span>
                  )}
                </div>

                <div className="mt-[8px] flex items-center gap-[8px]">
                  <div className="flex items-center">
                    <Rating
                      name={`rating-s6-${product.id}`}
                      defaultValue={product.rating || 3}
                      precision={0.5}
                      size="small"
                      sx={{
                        color: "#FFAD33",
                        "& .MuiRating-iconEmpty": { color: "#BFBFBF" },
                        gap: "2px",
                      }}
                    />
                  </div>

                  <span className="text-[14px] font-semibold leading-[21px] text-black/50">
                    ({product.quantity || 0})
                  </span>
                </div>

                {product.colors && product.colors.length > 0 && (
                  <div className="mt-[8px] flex items-center gap-[8px]">
                    {product.colors.map((color: any, idx: number) => (
                      <span
                        key={idx}
                        className={`flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded-full border-2 ${
                          idx === 0 ? "border-[#000000]" : "border-transparent"
                        }`}
                      >
                        <span
                          className="h-[12px] w-[12px] rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-[60px] flex justify-center">
          <button className="flex h-[56px] w-[234px] items-center justify-center rounded-[4px] bg-[#DB4444] text-[16px] font-medium leading-[24px] text-white">
            View All Products
          </button>
        </div>
      </section>

      <section className="w-full bg-white px-[150px] py-[80px]">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-10 w-5 rounded-[4px] bg-[#DB4444]" />
            <span className="text-base font-semibold text-[#DB4444]">
              Featured
            </span>
          </div>

          <h2 className="mb-10 text-[36px] font-semibold leading-none tracking-[0.04em] text-black">
            New Arrival
          </h2>

          <div className="grid grid-cols-[1.15fr_0.85fr] gap-[30px]">
            <div className="relative h-[600px] overflow-hidden rounded-[4px] bg-black">
              <img
                src={img6}
                alt="PlayStation 5"
                className="absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 object-contain"
              />

              <div className="absolute bottom-8 left-8 z-10 max-w-[250px] text-white">
                <h3 className="mb-4 text-[24px] font-semibold leading-[24px] tracking-[0.03em]">
                  PlayStation 5
                </h3>
                <p className="mb-4 text-sm font-normal leading-[21px] text-[#FAFAFA]">
                  Black and White version of the PS5 coming out on sale.
                </p>
                <a
                  href="#"
                  className="inline-block border-b border-white pb-[2px] text-base font-medium leading-6 text-white"
                >
                  Shop Now
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[30px]">
              <div className="relative col-span-2 h-[284px] overflow-hidden rounded-[4px] bg-black">
                <img
                  src={img7}
                  alt="Women’s Collections"
                  className="absolute right-0 bottom-0 h-full w-[58%] object-cover object-center"
                />

                <div className="absolute left-6 bottom-6 z-10 max-w-[255px] text-white">
                  <h3 className="mb-4 text-[24px] font-semibold leading-[24px] tracking-[0.03em]">
                    Women’s Collections
                  </h3>
                  <p className="mb-4 text-sm font-normal leading-[21px] text-[#FAFAFA]">
                    Featured woman collections that give you another vibe.
                  </p>
                  <a
                    href="#"
                    className="inline-block border-b border-white pb-[2px] text-base font-medium leading-6 text-white"
                  >
                    Shop Now
                  </a>
                </div>
              </div>

              <div className="relative h-[286px] overflow-hidden rounded-[4px] bg-black">
                <img
                  src={img8}
                  alt="Speakers"
                  className="absolute left-1/2 top-[26px] w-[82%] -translate-x-1/2 object-contain"
                />

                <div className="absolute left-6 bottom-6 z-10 text-white">
                  <h3 className="mb-2 text-[24px] font-semibold leading-[24px] tracking-[0.03em]">
                    Speakers
                  </h3>
                  <p className="mb-2 text-sm font-normal leading-[21px] text-[#FAFAFA]">
                    Amazon wireless speakers
                  </p>
                  <a
                    href="#"
                    className="inline-block border-b border-white pb-[2px] text-base font-medium leading-6 text-white"
                  >
                    Shop Now
                  </a>
                </div>
              </div>

              <div className="relative h-[286px] overflow-hidden rounded-[4px] bg-black">
                <img
                  src={img9}
                  alt="Perfume"
                  className="absolute right-[10px] top-[34px] w-[82%] object-contain"
                />

                <div className="absolute left-6 bottom-6 z-10 text-white">
                  <h3 className="mb-2 text-[24px] font-semibold leading-[24px] tracking-[0.03em]">
                    Perfume
                  </h3>
                  <p className="mb-2 text-sm font-normal uppercase leading-[21px] text-[#FAFAFA]">
                    GUCCI INTENSE OUD EDP
                  </p>
                  <a
                    href="#"
                    className="inline-block border-b border-white pb-[2px] text-base font-medium leading-6 text-white"
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-[70px]">
        <div className="mx-auto flex max-w-[974px] items-start justify-between px-[40px]">
          <div className="flex w-[240px] flex-col items-center text-center">
            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9d9d9]">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-black">
                <Truck
                  className="h-[22px] w-[22px] text-white"
                  strokeWidth={2.2}
                />
              </div>
            </div>
            <h3 className="mt-[22px] text-[20px] font-semibold uppercase leading-[28px] text-black">
              FREE AND FAST DELIVERY
            </h3>
            <p className="mt-2 text-[14px] font-normal leading-[21px] text-black/80">
              Free delivery for all orders over $140
            </p>
          </div>

          <div className="flex w-[240px] flex-col items-center text-center">
            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9d9d9]">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-black">
                <Headphones
                  className="h-[22px] w-[22px] text-white"
                  strokeWidth={2.2}
                />
              </div>
            </div>
            <h3 className="mt-[22px] text-[20px] font-semibold uppercase leading-[28px] text-black">
              24/7 CUSTOMER SERVICE
            </h3>
            <p className="mt-2 text-[14px] font-normal leading-[21px] text-black/80">
              Friendly 24/7 customer support
            </p>
          </div>

          <div className="flex w-[250px] flex-col items-center text-center">
            <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d9d9d9]">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-black">
                <ShieldCheck
                  className="h-[22px] w-[22px] text-white"
                  strokeWidth={2.2}
                />
              </div>
            </div>
            <h3 className="mt-[22px] text-[20px] font-semibold uppercase leading-[28px] text-black">
              MONEY BACK GUARANTEE
            </h3>
            <p className="mt-2 text-[14px] font-normal leading-[21px] text-black/80">
              We reurn money within 30 days
            </p>
          </div>
        </div>
      </section>

      <div className="flex fixed bottom-10 right-3 z-50 justify-end pr-[40px] pb-[40px] bg-transparent ">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#f5f5f5] hover:bg-[#e5e5e5] transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-6 w-6 text-black" strokeWidth={2} />
        </button>
      </div>
    </>
  );
};

export default Home;
