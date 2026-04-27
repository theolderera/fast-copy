import React from "react";
import { useCart } from "../services/storeCart";

const Checkout = () => {
  const { cart } = useCart();
  let subtotal = 0;
  cart.forEach((item: any) => {
    subtotal += (item.hasDiscount ? item.discountPrice : item.price) * (item.cartQuantity || 1);
  });

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1170px] px-4 pb-[140px] pt-[80px]">
        <div className="mb-[80px] flex items-center gap-[12px] text-[14px] leading-[21px]">
          <span className="text-black/50">Product</span>
          <span className="text-black/50">/</span>
          <span className="text-black/50">View Cart</span>
          <span className="text-black/50">/</span>
          <span className="text-black">CheckOut</span>
        </div>

        <div className="grid grid-cols-1 gap-[80px] lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="mb-[48px] text-[36px] font-medium leading-[44px] tracking-[0.04em] text-black">
              Billing Details
            </h1>

            <div className="max-w-[470px] rounded-[4px] bg-white px-[16px] py-[16px] shadow-[0_1px_13px_rgba(0,0,0,0.08)]">
              <div className="space-y-[16px]">
                <input
                  type="text"
                  placeholder="First name"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="text"
                  placeholder="Street address"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="text"
                  placeholder="Apartment, floor, etc. (optional)"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="text"
                  placeholder="Town/City"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="text"
                  placeholder="Phone number"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="h-[50px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
              </div>

              <label className="mt-[20px] flex items-center gap-[16px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[4px] bg-[#DB4444] text-[16px] font-semibold leading-none text-white">
                  ✓
                </span>
                <span className="text-[16px] leading-[24px] text-black">
                  Save this information for faster check-out next time
                </span>
              </label>
            </div>
          </div>

          <div className="pt-[26px]">
            <div className="max-w-[527px]">
              <div className="space-y-[24px]">
                {cart.map((product: any) => (
                  <div key={product.id} className="flex items-center justify-between gap-[16px]">
                    <div className="flex items-center gap-[16px]">
                      <div className="h-[42px] w-[42px] shrink-0">
                        <img
                          src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                          alt={product.productName}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="text-[16px] leading-[24px] text-black">
                        {product.productName}
                      </span>
                    </div>
                    <span className="text-[16px] leading-[24px] text-black">
                      ${product.hasDiscount ? product.discountPrice : product.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-[32px] space-y-[16px]">
                <div className="flex items-center justify-between border-b border-black/20 pb-[12px]">
                  <span className="text-[16px] leading-[24px] text-black">
                    Subtotal:
                  </span>
                  <span className="text-[16px] leading-[24px] text-black">
                    ${subtotal}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-black/20 pb-[12px]">
                  <span className="text-[16px] leading-[24px] text-black">
                    Shipping:
                  </span>
                  <span className="text-[16px] leading-[24px] text-black">
                    Free
                  </span>
                </div>

                <div className="flex items-center justify-between pt-[2px]">
                  <span className="text-[28px] font-medium leading-[32px] text-black">
                    Total:
                  </span>
                  <span className="text-[32px] font-semibold leading-[36px] text-black">
                    ${subtotal}
                  </span>
                </div>
              </div>

              <div className="mt-[32px] space-y-[18px]">
                <label className="flex items-center justify-between gap-[20px]">
                  <div className="flex items-center gap-[16px]">
                    <input
                      type="radio"
                      name="payment"
                      className="h-[24px] w-[24px] accent-black"
                    />
                    <span className="text-[16px] leading-[24px] text-black">
                      Bank
                    </span>
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#e2136e]">
                      bkash
                    </span>
                    <span className="text-[18px] font-extrabold italic text-[#1A1F71]">
                      VISA
                    </span>
                    <span className="text-[12px] font-bold text-[#ff5f00]">
                      Mastercard
                    </span>
                    <span className="text-[11px] font-bold text-[#f97316]">
                      নগদ
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-[16px]">
                  <input
                    type="radio"
                    name="payment"
                    defaultChecked
                    className="h-[24px] w-[24px] accent-black"
                  />
                  <span className="text-[16px] leading-[24px] text-black">
                    Cash on delivery
                  </span>
                </label>
              </div>

              <div className="mt-[32px] flex items-center gap-[16px] rounded-[4px] bg-white p-[14px] shadow-[0_1px_13px_rgba(0,0,0,0.08)]">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="h-[56px] w-full rounded-[4px] border border-black/15 bg-white px-[16px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/45"
                />
                <button className="flex h-[56px] min-w-[117px] items-center justify-center rounded-[4px] border border-[#DB4444]/60 bg-white px-[32px] text-[20px] font-medium leading-[28px] text-[#DB4444] transition hover:bg-[#DB4444] hover:text-white">
                  Apply
                </button>
              </div>

              <button className="mt-[32px] flex h-[56px] min-w-[190px] items-center justify-center rounded-[4px] bg-[#DB4444] px-[48px] text-[16px] font-medium leading-[24px] text-white transition hover:bg-[#c93c3c]">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
