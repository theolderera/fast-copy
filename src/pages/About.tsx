import React from "react";
import img15 from "../assets/img15.svg";
import img16 from "../assets/img16.svg";
import img17 from "../assets/img17.svg";
import img18 from "../assets/img18.svg";

const About = () => {
  return (
    <>
      <div className="px-[150px] py-[30px]">
        <p>
          <span className="text-[gray]">Home / </span>About
        </p>
      </div>

      <section className="flex justify-between px-[150px] pb-[40px] items-center">
        <div className="w-[400px] flex flex-col gap-[15px]">
          <h1 className="text-[50px] font-bold">Our Story</h1>
          <p>
            Launced in 2015, Exclusive is South Asia’s premier online shopping
            makterplace with an active presense in Bangladesh. Supported by wide
            range of tailored marketing, data and service solutions, Exclusive
            has 10,500 sallers and 300 brands and serves 3 millioons customers
            across the region.{" "}
          </p>
          <p>
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>
        <img src={img15} alt="" />
      </section>

      <section className="bg-white px-[50px] py-[80px]">
        <div className="mx-auto grid max-w-[1170px] grid-cols-4 gap-[30px]">
          <div className="flex h-[230px] flex-col items-center justify-center rounded-[4px] border border-black/20 bg-white">
            <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                >
                  <path d="M4 8.5h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-10Z" />
                  <path d="M8 8.5V6.8A1.8 1.8 0 0 1 9.8 5h4.4A1.8 1.8 0 0 1 16 6.8v1.7" />
                  <path d="M4 11h16" />
                  <path d="M9 11v9" />
                  <path d="M15 11v9" />
                </svg>
              </div>
            </div>

            <h3 className="mt-[24px] text-[32px] font-bold leading-[30px] tracking-[0.04em] text-black">
              10.5k
            </h3>
            <p className="mt-[12px] text-center text-[16px] leading-[24px] text-black">
              Sallers active our site
            </p>
          </div>

          <div className="flex h-[230px] flex-col items-center justify-center rounded-[4px] bg-[#DB4444] shadow-[0px_2px_10px_rgba(0,0,0,0.12)]">
            <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#E67C7C]">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[28px] w-[28px] fill-none stroke-black [stroke-width:1.8]"
                >
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 7v10" />
                  <path d="M15 9.2c0-1.1-1.3-2-3-2s-3 .9-3 2 1.3 2 3 2 3 .9 3 2-1.3 2-3 2-3-.9-3-2" />
                </svg>
              </div>
            </div>

            <h3 className="mt-[24px] text-[32px] font-bold leading-[30px] tracking-[0.04em] text-white">
              33k
            </h3>
            <p className="mt-[12px] text-center text-[16px] leading-[24px] text-white">
              Moppthly Productuct Sale
            </p>
          </div>

          <div className="flex h-[230px] flex-col items-center justify-center rounded-[4px] border border-black/20 bg-white">
            <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                >
                  <rect x="7" y="8" width="10" height="12" rx="1.5" />
                  <path d="M9.5 8V6.5A2.5 2.5 0 0 1 12 4a2.5 2.5 0 0 1 2.5 2.5V8" />
                  <path d="M12 11v6" />
                </svg>
              </div>
            </div>

            <h3 className="mt-[24px] text-[32px] font-bold leading-[30px] tracking-[0.04em] text-black">
              45.5k
            </h3>
            <p className="mt-[12px] text-center text-[16px] leading-[24px] text-black">
              Customer active in our site
            </p>
          </div>

          <div className="flex h-[230px] flex-col items-center justify-center rounded-[4px] border border-black/20 bg-white">
            <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
              <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                >
                  <path d="M8 9.5h8l-.7 8.2A1.5 1.5 0 0 1 13.8 19h-3.6a1.5 1.5 0 0 1-1.5-1.3L8 9.5Z" />
                  <path d="M9.5 9.5V8A2.5 2.5 0 0 1 12 5.5 2.5 2.5 0 0 1 14.5 8v1.5" />
                  <path d="M12 11v5" />
                  <path d="M14.5 12.2c0-.8-1.1-1.4-2.5-1.4s-2.5.6-2.5 1.4 1.1 1.4 2.5 1.4 2.5.6 2.5 1.4-1.1 1.4-2.5 1.4-2.5-.6-2.5-1.4" />
                </svg>
              </div>
            </div>

            <h3 className="mt-[24px] text-[32px] font-bold leading-[30px] tracking-[0.04em] text-black">
              25k
            </h3>
            <p className="mt-[12px] text-center text-[16px] leading-[24px] text-black">
              Anual gross sale in our site
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-[150px] py-[80px]">
        <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
          <div className="w-full">
            <div className="flex h-[430px] items-end justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
              <img
                src={img16}
                alt="Tom Cruise"
                className="h-[390px] w-auto object-contain"
              />
            </div>

            <div className="pt-[32px]">
              <h3 className="text-[32px] font-medium leading-[30px] tracking-[0.04em] text-black">
                Tom Cruise
              </h3>
              <p className="mt-[8px] text-[16px] leading-[24px] text-black">
                Founder & Chairman
              </p>

              <div className="mt-[16px] flex items-center gap-[16px]">
                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.2 1.8-2.1-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.1c0 .3 0 .6.1.9A11.7 11.7 0 0 1 3.6 4.7a4.1 4.1 0 0 0 1.3 5.5c-.6 0-1.2-.2-1.8-.5 0 1.9 1.3 3.6 3.1 4-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.7 2.1 2.9 3.9 2.9A8.3 8.3 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.6 0 11.7-6.3 11.7-11.7v-.5c.8-.5 1.5-1.2 2-2Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      className="fill-current stroke-none"
                    />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-current"
                  >
                    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.03 2.03 0 1 0 5.3 7.06 2.03 2.03 0 0 0 5.25 3Zm14.19 9.86c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.09-3.38 1.86V8.5H8.37c.04.76 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.69.13-.94.27-.69.88-1.4 1.91-1.4 1.35 0 1.89 1.03 1.89 2.55V20h3.37v-7.14Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="flex h-[430px] items-end justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
              <img
                src={img17}
                alt="Emma Watson"
                className="h-[390px] w-auto object-contain"
              />
            </div>

            <div className="pt-[32px]">
              <h3 className="text-[32px] font-medium leading-[30px] tracking-[0.04em] text-black">
                Emma Watson
              </h3>
              <p className="mt-[8px] text-[16px] leading-[24px] text-black">
                Managing Director
              </p>

              <div className="mt-[16px] flex items-center gap-[16px]">
                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.2 1.8-2.1-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.1c0 .3 0 .6.1.9A11.7 11.7 0 0 1 3.6 4.7a4.1 4.1 0 0 0 1.3 5.5c-.6 0-1.2-.2-1.8-.5 0 1.9 1.3 3.6 3.1 4-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.7 2.1 2.9 3.9 2.9A8.3 8.3 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.6 0 11.7-6.3 11.7-11.7v-.5c.8-.5 1.5-1.2 2-2Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      className="fill-current stroke-none"
                    />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-current"
                  >
                    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.03 2.03 0 1 0 5.3 7.06 2.03 2.03 0 0 0 5.25 3Zm14.19 9.86c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.09-3.38 1.86V8.5H8.37c.04.76 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.69.13-.94.27-.69.88-1.4 1.91-1.4 1.35 0 1.89 1.03 1.89 2.55V20h3.37v-7.14Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="flex h-[430px] items-end justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
              <img
                src={img18}
                alt="Will Smith"
                className="h-[390px] w-auto object-contain"
              />
            </div>

            <div className="pt-[32px]">
              <h3 className="text-[32px] font-medium leading-[30px] tracking-[0.04em] text-black">
                Will Smith
              </h3>
              <p className="mt-[8px] text-[16px] leading-[24px] text-black">
                Product Designer
              </p>

              <div className="mt-[16px] flex items-center gap-[16px]">
                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.2 1.8-2.1-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 8.1c0 .3 0 .6.1.9A11.7 11.7 0 0 1 3.6 4.7a4.1 4.1 0 0 0 1.3 5.5c-.6 0-1.2-.2-1.8-.5 0 1.9 1.3 3.6 3.1 4-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.7 2.1 2.9 3.9 2.9A8.3 8.3 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.6 0 11.7-6.3 11.7-11.7v-.5c.8-.5 1.5-1.2 2-2Z" />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="1"
                      className="fill-current stroke-none"
                    />
                  </svg>
                </a>

                <a
                  href="#"
                  className="text-black transition hover:text-[#DB4444]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-current"
                  >
                    <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.03 2.03 0 1 0 5.3 7.06 2.03 2.03 0 0 0 5.25 3Zm14.19 9.86c0-3.46-1.85-5.07-4.32-5.07-1.99 0-2.88 1.09-3.38 1.86V8.5H8.37c.04.76 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.69.13-.94.27-.69.88-1.4 1.91-1.4 1.35 0 1.89 1.03 1.89 2.55V20h3.37v-7.14Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[40px] flex items-center justify-center gap-[12px]">
          <span className="h-[12px] w-[12px] rounded-full bg-black/30"></span>
          <span className="h-[12px] w-[12px] rounded-full bg-black/30"></span>
          <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full border border-[#DB4444]">
            <span className="h-[10px] w-[10px] rounded-full bg-[#DB4444]"></span>
          </span>
          <span className="h-[12px] w-[12px] rounded-full bg-black/30"></span>
          <span className="h-[12px] w-[12px] rounded-full bg-black/30"></span>
        </div>
      </section>

      <section className="bg-white px-[150px] pb-[140px] pt-[20px]">
        <div className="mx-auto max-w-[1170px]">
        

          <div className="grid grid-cols-3 gap-[88px]">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                  >
                    <path d="M3 8.5h11v6.5H3z" />
                    <path d="M14 10h3.2l3.3 3.4v1.6H14z" />
                    <circle cx="7.5" cy="17.5" r="1.7" />
                    <circle cx="17.5" cy="17.5" r="1.7" />
                    <path d="M5 12h3" />
                    <path d="M14 12h2.8" />
                  </svg>
                </div>
              </div>

              <h3 className="mt-[24px] text-[20px] font-semibold uppercase leading-[28px] text-black">
                Free and Fast Delivery
              </h3>
              <p className="mt-[8px] text-[14px] leading-[21px] text-black">
                Free delivery for all orders over $140
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                  >
                    <path d="M6.5 10.5V9a5.5 5.5 0 0 1 11 0v1.5" />
                    <rect x="5.5" y="10.5" width="4" height="7" rx="2" />
                    <rect x="14.5" y="10.5" width="4" height="7" rx="2" />
                    <path d="M9.5 17.5v.8A1.7 1.7 0 0 0 11.2 20h1.6a1.7 1.7 0 0 0 1.7-1.7v-.8" />
                  </svg>
                </div>
              </div>

              <h3 className="mt-[24px] text-[20px] font-semibold uppercase leading-[28px] text-black">
                24/7 Customer Service
              </h3>
              <p className="mt-[8px] text-[14px] leading-[21px] text-black">
                Friendly 24/7 customer support
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-[#C1C1C1]">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[28px] w-[28px] fill-none stroke-white [stroke-width:1.8]"
                  >
                    <path d="M12 3.8 18.5 6v5.2c0 4.2-2.6 7.1-6.5 8.9-3.9-1.8-6.5-4.7-6.5-8.9V6L12 3.8Z" />
                    <path d="m9.2 12 1.8 1.8 3.8-3.8" />
                  </svg>
                </div>
              </div>

              <h3 className="mt-[24px] text-[20px] font-semibold uppercase leading-[28px] text-black">
                Money Back Guarantee
              </h3>
              <p className="mt-[8px] text-[14px] leading-[21px] text-black">
                We reurn money within 30 days
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
