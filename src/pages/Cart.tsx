import React from "react";
import { useCart } from "../services/storeCart";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, toggleCart, clearCart } = useCart();

  let subtotal = 0;
  cart.forEach((item: any) => {
    subtotal += item.hasDiscount ? item.discountPrice : item.price;
  });

  const handleCeckoutClick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signup");
    } else {
      navigate("/checkout");
    }
  };
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1170px] px-4 pb-[140px] pt-[80px]">
        <div className="mb-[80px] flex items-center gap-[12px] text-[14px] leading-[21px]">
          <span className="text-black/50">Home</span>
          <span className="text-black/50">/</span>
          <span className="text-black">Cart</span>
        </div>

        <div className="mb-[40px] grid grid-cols-[2.2fr_1.2fr_1.3fr_1.2fr_56px] items-center rounded-[4px] bg-white px-[40px] py-[24px] shadow-[0_1px_13px_rgba(0,0,0,0.05)]">
          <div className="text-[16px] font-normal leading-[24px] text-black">
            Product
          </div>
          <div className="text-[16px] font-normal leading-[24px] text-black">
            Price
          </div>
          <div className="text-[16px] font-normal leading-[24px] text-black">
            Quantity
          </div>
          <div className="text-[16px] font-normal leading-[24px] text-black">
            Subtotal
          </div>
          <div></div>
        </div>

        <div className="space-y-[24px]">
          {cart.map((product: any) => (
            <div
              key={product.id}
              className="grid grid-cols-[2.2fr_1.2fr_1.3fr_1.2fr_56px] items-center rounded-[4px] bg-white px-[40px] py-[24px] shadow-[0_1px_13px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-center gap-[20px]">
                <img
                  src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                  alt={product.productName}
                  className="h-[54px] w-[54px] shrink-0 object-contain"
                />
                <span className="text-[16px] leading-[24px] text-black line-clamp-1">
                  {product.productName}
                </span>
              </div>

              <div className="text-[16px] font-medium leading-[24px] text-black">
                ${product.hasDiscount ? product.discountPrice : product.price}
              </div>

              <div>
                <select className="h-[44px] w-[75px] appearance-auto rounded-[4px] border border-black/40 bg-white px-[12px] text-[16px] leading-[24px] text-black outline-none">
                  <option>01</option>
                </select>
              </div>

              <div className="text-[16px] font-medium leading-[24px] text-black">
                ${product.hasDiscount ? product.discountPrice : product.price}
              </div>

              <button
                onClick={() => toggleCart(product)}
                className="ml-auto flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#DB4444] text-[14px] font-semibold leading-none text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="mt-[32px] flex items-center justify-between">
          <button className="flex h-[56px] min-w-[218px] items-center justify-center rounded-[4px] border border-black/50 bg-white px-[48px] text-[16px] font-medium leading-[24px] text-black transition hover:bg-black hover:text-white">
            Return To Shop
          </button>

          <div className="flex items-center gap-[16px]">
            <button className="flex h-[56px] min-w-[195px] items-center justify-center rounded-[4px] border border-black/50 bg-white px-[48px] text-[16px] font-medium leading-[24px] text-black transition hover:bg-black hover:text-white">
              Update Cart
            </button>
            <button
              onClick={clearCart}
              className="flex h-[56px] min-w-[170px] items-center justify-center rounded-[4px] border border-[#DB4444] bg-white px-[48px] text-[16px] font-medium leading-[24px] text-[#DB4444] transition hover:bg-[#DB4444] hover:text-white"
            >
              Remove all
            </button>
          </div>
        </div>

        <div className="mt-[80px] flex items-start justify-between gap-[32px]">
          <div className="flex items-center gap-[16px]">
            <input
              type="text"
              placeholder="Coupon Code"
              className="h-[56px] w-[300px] rounded-[4px] border border-black/50 bg-white px-[24px] text-[16px] leading-[24px] text-black outline-none placeholder:text-black/50"
            />
            <button className="flex h-[56px] min-w-[211px] items-center justify-center rounded-[4px] border border-[#DB4444] bg-white px-[48px] text-[16px] font-medium leading-[24px] text-[#DB4444] transition hover:bg-[#DB4444] hover:text-white">
              Apply
            </button>
          </div>

          <div className="w-full max-w-[470px] rounded-[4px] border-[1.5px] border-black px-[24px] py-[32px]">
            <h3 className="text-[20px] font-medium leading-[28px] text-black">
              Cart Total
            </h3>

            <div className="mt-[24px] flex items-center justify-between border-b border-black/20 pb-[16px]">
              <span className="text-[16px] leading-[24px] text-black">
                Subtotal:
              </span>
              <span className="text-[16px] leading-[24px] text-black">
                ${subtotal}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-black/20 py-[16px]">
              <span className="text-[16px] leading-[24px] text-black">
                Shipping:
              </span>
              <span className="text-[16px] leading-[24px] text-black">
                Free
              </span>
            </div>

            <div className="flex items-center justify-between py-[16px]">
              <span className="text-[20px] font-medium leading-[28px] text-black">
                Total:
              </span>
              <span className="text-[28px] font-semibold leading-[32px] text-black">
                ${subtotal}
              </span>
            </div>

            <button
              onClick={handleCeckoutClick}
              className="mx-auto mt-[16px] flex h-[56px] w-[260px] items-center justify-center rounded-[4px] bg-[#DB4444] px-[48px] text-[16px] font-medium leading-[24px] text-white transition hover:bg-[#c93c3c]"
            >
              Procees to checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
