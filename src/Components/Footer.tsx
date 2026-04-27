import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1200px] mx-auto px-8 py-12 grid grid-cols-5 gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-[20px] font-bold italic">Exclusive</h2>
          <p className="text-[16px] font-medium">Subscribe</p>
          <p className="text-sm text-[#CCCCCC]">Get 10% off your first order</p>
          <div className="flex items-center border border-[#555555] rounded h-[40px] mt-1">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-sm text-[#999999] px-3 outline-none w-full placeholder:text-[#999999]"
            />
            <button className="px-3 text-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium">Support</h3>
          <p className="text-sm text-[#CCCCCC] leading-relaxed">
            111 Bijoy sarani, Dhaka,
            <br />
            DH 1515, Bangladesh.
          </p>
          <p className="text-sm text-[#CCCCCC]">exclusive@gmail.com</p>
          <p className="text-sm text-[#CCCCCC]">+88015-88888-9999</p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium">Account</h3>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            My Account
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Cart
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Wishlist
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Shop
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium">Quick Link</h3>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Terms Of Use
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            FAQ
          </a>
          <a href="#" className="text-sm text-[#CCCCCC] hover:text-white">
            Contact
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-[16px] font-medium">Social</h3>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white hover:text-[#CCCCCC]">
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#CCCCCC]">
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#CCCCCC]">
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="text-white hover:text-[#CCCCCC]">
              <svg
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#333333]">
        <p className="text-center text-sm text-[#555555] py-4">
          © Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
