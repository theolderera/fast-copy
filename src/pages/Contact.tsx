import React from "react";

const Contact = () => {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1170px] px-4 pb-[140px] pt-[80px]">
        <div className="mb-[80px] flex items-center gap-[12px] text-[14px] leading-[21px]">
          <span className="text-black/50">Home</span>
          <span className="text-black/50">/</span>
          <span className="text-black">Contact</span>
        </div>

        <div className="grid grid-cols-[340px_1fr] gap-[30px]">
          <div className="rounded-[4px] bg-white px-[35px] py-[40px] shadow-[0px_1px_13px_rgba(0,0,0,0.05)]">
            <div>
              <div className="mb-[24px] flex items-center gap-[16px]">
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#DB4444]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[20px] w-[20px] fill-none stroke-white [stroke-width:1.8]"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.46-1.28a2 2 0 0 1 2.11-.45c.84.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </div>
                <h3 className="text-[16px] font-medium leading-[24px] text-black">
                  Call To Us
                </h3>
              </div>

              <p className="mb-[16px] text-[14px] leading-[21px] text-black">
                We are available 24/7, 7 days a week.
              </p>

              <p className="text-[14px] leading-[21px] text-black">
                Phone: +8801611112222
              </p>
            </div>

            <div className="my-[32px] h-px w-full bg-black/20"></div>

            <div>
              <div className="mb-[24px] flex items-center gap-[16px]">
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#DB4444]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[20px] w-[20px] fill-none stroke-white [stroke-width:1.8]"
                  >
                    <path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" />
                    <path d="m22 7-10 7L2 7" />
                  </svg>
                </div>
                <h3 className="text-[16px] font-medium leading-[24px] text-black">
                  Write To US
                </h3>
              </div>

              <p className="mb-[16px] max-w-[250px] text-[14px] leading-[21px] text-black">
                Fill out our form and we will contact you within 24 hours.
              </p>

              <p className="mb-[8px] text-[14px] leading-[21px] text-black">
                Emails: customer@exclusive.com
              </p>

              <p className="text-[14px] leading-[21px] text-black">
                Emails: support@exclusive.com
              </p>
            </div>
          </div>

          <div className="rounded-[4px] bg-white px-[32px] py-[40px] shadow-[0px_1px_13px_rgba(0,0,0,0.05)]">
            <div className="grid grid-cols-3 gap-[16px]">
              <input
                type="text"
                placeholder="Name"
                className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/50"
              />
              <input
                type="email"
                placeholder="Email"
                className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/50"
              />
              <input
                type="text"
                placeholder="Phone"
                className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/50"
              />
            </div>

            <textarea
              placeholder="Your Massage"
              className="mt-[32px] h-[207px] w-full resize-none rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] py-[14px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/50"
            ></textarea>

            <div className="mt-[32px] flex justify-end">
              <button className="flex h-[56px] min-w-[215px] items-center justify-center rounded-[4px] bg-[#DB4444] px-[48px] text-[16px] font-medium leading-[24px] text-white">
                Send Massage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
