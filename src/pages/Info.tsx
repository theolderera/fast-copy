import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiProduct } from "../services/apiProduct";
import { useCart } from "../services/storeCart";
import { useWishlist } from "../services/storeWishlist";
import { Rating } from "@mui/material";

import img10 from "../assets/img10.svg";
import img11 from "../assets/img11.svg";
import img12 from "../assets/img12.svg";
import img13 from "../assets/img13.svg";
import img14 from "../assets/img14.svg";

const ProductInfo = () => {
  const { id } = useParams();
  const { productInfo, getProductById, data, getProduct } = apiProduct();
  const { toggleCart, cart } = useCart();
  const { toggleWishlist, wishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    if (id) {
      getProductById(id);
    }
    getProduct();
  }, [id, getProductById, getProduct]);

  useEffect(() => {
    if (productInfo?.data?.images?.[0]?.images) {
      setActiveImage(productInfo.data.images[0].images);
    }
  }, [productInfo]);

  if (!productInfo || !productInfo.data) {
    return (
      <div className="flex h-screen items-center justify-center bg-white text-2xl font-bold">
        Loading...
      </div>
    );
  }

  const product = productInfo.data;
  const isInCart = cart.find((item: any) => item.id === product.id);
  const isInWishlist = wishlist.find((item: any) => item.id === product.id);

  const relatedProducts = data?.data?.products?.filter(
    (p: any) => p.id !== Number(id),
  );

  const getImgUrl = (imgName: string) =>
    `${import.meta.env.VITE_API_URL}/images/${imgName}`;

  return (
    <>
      <div className="bg-white">
        <div className="mx-auto max-w-[1170px] px-4 pb-[140px] pt-[80px]">
          <div className="mb-[54px] flex items-center gap-[12px] text-[14px] leading-[21px]">
            <span className="text-black/50">Account</span>
            <span className="text-black/50">/</span>
            <span className="text-black/50">
              {product.categoryName || "Gaming"}
            </span>
            <span className="text-black/50">/</span>
            <span className="text-black font-medium">
              {product.productName}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-[30px] xl:grid-cols-[170px_500px_1fr]">
            <div className="flex flex-row gap-[16px] xl:flex-col overflow-x-auto xl:overflow-visible no-scrollbar scroll-smooth">
              {product.images?.slice(0, 4).map((imgObj: any, index: number) => (
                <button
                  key={imgObj.id}
                  type="button"
                  onClick={() => setActiveImage(imgObj.images)}
                  className={`flex h-[138px] w-[170px] flex-shrink-0 items-center justify-center rounded-[4px] bg-[#F5F5F5] border-2 transition-all ${
                    activeImage === imgObj.images
                      ? "border-[#DB4444]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={getImgUrl(imgObj.images)}
                    className="h-[114px] w-[121px] object-contain"
                    alt=""
                  />
                </button>
              )) ||
                [img10, img11, img12, img13].map((placeholder, i) => (
                  <button
                    key={i}
                    type="button"
                    className="flex h-[138px] w-[170px] items-center justify-center rounded-[4px] bg-[#F5F5F5]"
                  >
                    <img
                      src={placeholder}
                      className="h-[114px] w-[121px] object-contain"
                      alt=""
                    />
                  </button>
                ))}
            </div>

            <div className="flex h-[600px] items-center justify-center rounded-[4px] bg-[#F5F5F5]">
              <img
                src={
                  activeImage
                    ? getImgUrl(activeImage)
                    : product.images?.[0]
                      ? getImgUrl(product.images[0].images)
                      : img14
                }
                className="h-[560px] w-auto max-w-full object-contain"
                alt={product.productName}
              />
            </div>

            <div className="pt-[3px]">
              <h1 className="text-[32px] font-semibold leading-[32px] tracking-[0.03em] text-black">
                {product.productName}
              </h1>

              <div className="mt-[16px] flex items-center gap-[16px]">
                <div className="flex items-center gap-[4px]">
                  <Rating
                    value={product.rating || 4.5}
                    readOnly
                    precision={0.5}
                    size="small"
                    sx={{ color: "#FFAD33" }}
                  />
                </div>

                <span className="text-[14px] leading-[21px] text-black/50">
                  (150 Reviews)
                </span>

                <span className="h-[16px] w-px bg-black/30"></span>

                <span
                  className={`text-[14px] leading-[21px] ${
                    product.quantity > 0 ? "text-[#00C853]" : "text-[#DB4444]"
                  }`}
                >
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="mt-[16px] text-[28px] font-normal leading-[30px] tracking-[0.03em] text-black">
                ${product.hasDiscount ? product.discountPrice : product.price}
              </div>

              <p className="mt-[24px] max-w-[373px] text-[14px] leading-[21px] text-black/60">
                {product.description ||
                  "No description available for this product."}
              </p>

              <div className="mt-[24px] h-px w-full bg-black/20"></div>

              <div className="mt-[24px] flex items-center gap-[24px]">
                <span className="text-[20px] font-normal leading-[20px] tracking-[0.03em] text-black">
                  Colours:
                </span>

                <div className="flex items-center gap-[8px]">
                  <button
                    type="button"
                    className="flex h-[20px] w-[20px] items-center justify-center rounded-full border border-black"
                    title={product.color || "Default"}
                  >
                    <span
                      className={`block h-[12px] w-[12px] rounded-full`}
                      style={{
                        backgroundColor:
                          product.color?.toLowerCase() || "#A0BCE0",
                      }}
                    ></span>
                  </button>
                  <button
                    type="button"
                    className="h-[20px] w-[20px] rounded-full bg-[#E07575]"
                  ></button>
                </div>
              </div>

              <div className="mt-[24px] flex items-center gap-[24px]">
                <span className="text-[20px] font-normal leading-[20px] tracking-[0.03em] text-black">
                  Size:
                </span>

                <div className="flex items-center gap-[16px]">
                  {["XS", "S", "M", "L", "XL"].map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`flex h-[32px] min-w-[32px] items-center justify-center rounded-[4px] border border-black/50 px-[8px] text-[14px] font-medium leading-[21px] ${
                        size === (product.size || "M")
                          ? "bg-[#DB4444] text-white border-none"
                          : "text-black hover:bg-black/5"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-[24px] flex items-center gap-[16px]">
                <div className="flex h-[44px] items-center">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex h-[44px] w-[40px] items-center justify-center rounded-l-[4px] border border-black/50 bg-white text-[24px] font-normal leading-none text-black hover:bg-black/5"
                  >
                    −
                  </button>

                  <div className="flex h-[44px] w-[80px] items-center justify-center border-y border-black/50 bg-white text-[20px] font-medium leading-[28px] text-black">
                    {quantity}
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex h-[44px] w-[41px] items-center justify-center rounded-r-[4px] bg-[#DB4444] text-[24px] font-normal leading-none text-white hover:bg-[#c33a3a]"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCart(product)}
                  className={`flex h-[44px] min-w-[165px] items-center justify-center rounded-[4px] px-[48px] text-[16px] font-medium leading-[24px] text-white transition-colors ${
                    isInCart ? "bg-black" : "bg-[#DB4444] hover:bg-[#c33a3a]"
                  }`}
                >
                  {isInCart ? "Remove From Cart" : "Buy Now"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`flex h-[44px] w-[44px] items-center justify-center rounded-[4px] border border-black/50 transition-colors ${
                    isInWishlist
                      ? "bg-[#DB4444] border-none text-white"
                      : "bg-white text-black hover:bg-black/5"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-[22px] w-[22px] ${
                      isInWishlist
                        ? "fill-white stroke-white"
                        : "fill-none stroke-black"
                    }`}
                    strokeWidth="1.8"
                  >
                    <path d="M12.1 20.3 4.9 13.4a4.8 4.8 0 0 1 6.8-6.8l.3.3.3-.3a4.8 4.8 0 1 1 6.8 6.8l-7.2 6.9Z" />
                  </svg>
                </button>
              </div>

              <div className="mt-[40px] overflow-hidden rounded-[4px] border border-black/50">
                <div className="flex items-start gap-[16px] px-[16px] py-[24px]">
                  <div className="pt-[2px]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[40px] w-[40px] fill-none stroke-black"
                      strokeWidth="1.6"
                    >
                      <path d="M3 7h11v8H3z" />
                      <path d="M14 10h3l4 4v1h-7" />
                      <circle cx="7.5" cy="18.5" r="1.8" />
                      <circle cx="17.5" cy="18.5" r="1.8" />
                      <path d="M14 12V7" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-medium leading-[24px] text-black">
                      Free Delivery
                    </h3>
                    <p className="mt-[4px] text-[12px] font-medium leading-[18px] text-black underline cursor-pointer">
                      Enter your postal code for Delivery Availability
                    </p>
                  </div>
                </div>

                <div className="h-px w-full bg-black/50"></div>

                <div className="flex items-start gap-[16px] px-[16px] py-[24px]">
                  <div className="pt-[2px]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[40px] w-[40px] fill-none stroke-black"
                      strokeWidth="1.6"
                    >
                      <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8" />
                      <path d="M21 3v5h-5" />
                      <path d="M21 12a9 9 0 0 1-15.36 6.36L3 16" />
                      <path d="M3 21v-5h5" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-[16px] font-medium leading-[24px] text-black">
                      Return Delivery
                    </h3>
                    <p className="mt-[4px] text-[12px] font-medium leading-[18px] text-black">
                      Free 30 Days Delivery Returns.{" "}
                      <span className="underline cursor-pointer">Details</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1170px] px-4 pb-[100px]">
        <div className="mb-[60px] flex items-center gap-[16px]">
          <span className="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]"></span>
          <h2 className="text-[20px] font-semibold leading-[26px] text-[#DB4444]">
            Related Item
          </h2>
        </div>

        <div className="flex gap-[30px] overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {relatedProducts?.map((item: any) => (
            <div
              key={item.id}
              className="group min-w-[270px] w-[270px] snap-start"
            >
              <div className="relative h-[250px] overflow-hidden rounded-[4px] bg-[#F5F5F5]">
                {item.hasDiscount && (
                  <span className="absolute left-[12px] top-[12px] z-10 flex h-[26px] min-w-[55px] items-center justify-center rounded-[4px] bg-[#DB4444] px-[12px] text-[12px] font-medium leading-none text-white">
                    -
                    {Math.round(
                      ((item.price - item.discountPrice) / item.price) * 100,
                    )}
                    %
                  </span>
                )}

                <div className="absolute right-[12px] top-[12px] z-10 flex flex-col gap-[8px]">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className={`flex h-[34px] w-[34px] items-center justify-center rounded-full shadow-[0_1px_8px_rgba(0,0,0,0.08)] transition-colors ${
                      wishlist.find((p: any) => p.id === item.id)
                        ? "bg-[#DB4444] text-white"
                        : "bg-white text-black"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px]"
                      fill={
                        wishlist.find((p: any) => p.id === item.id)
                          ? "currentColor"
                          : "none"
                      }
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12.1 20.3 4.9 13.4a4.8 4.8 0 0 1 6.8-6.8l.3.3.3-.3a4.8 4.8 0 1 1 6.8 6.8l-7.2 6.9Z" />
                    </svg>
                  </button>

                  <Link
                    to={`/info/${item.id}`}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black shadow-[0_1px_8px_rgba(0,0,0,0.08)] hover:scale-110 transition-transform"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px] fill-none stroke-current"
                      strokeWidth="1.8"
                    >
                      <path d="M1.5 12s3.8-6.5 10.5-6.5S22.5 12 22.5 12 18.7 18.5 12 18.5 1.5 12 1.5 12Z" />
                      <circle cx="12" cy="12" r="3.2" />
                    </svg>
                  </Link>
                </div>

                <div className="flex h-full items-center justify-center px-[24px] pb-[42px] pt-[24px]">
                  <img
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    src={`${import.meta.env.VITE_API_URL}/images/${item.image}`}
                    alt={item.productName}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => toggleCart(item)}
                  className="absolute bottom-0 left-0 flex h-[41px] w-full translate-y-full items-center justify-center gap-[8px] bg-black text-[16px] font-medium leading-[24px] text-white opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[20px] w-[20px] fill-none stroke-white"
                    strokeWidth="1.8"
                  >
                    <path d="M3 4h2l2.1 10.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 7H7.4" />
                    <circle
                      cx="10"
                      cy="19"
                      r="1.6"
                      className="fill-white stroke-none"
                    ></circle>
                    <circle
                      cx="18"
                      cy="19"
                      r="1.6"
                      className="fill-white stroke-none"
                    ></circle>
                  </svg>
                  <span>
                    {cart.find((p: any) => p.id === item.id)
                      ? "Remove From Cart"
                      : "Add To Cart"}
                  </span>
                </button>
              </div>

              <div className="pt-[16px]">
                <h3 className="text-[16px] font-medium leading-[24px] text-black group-hover:text-[#DB4444] transition-colors truncate">
                  {item.productName}
                </h3>

                <div className="mt-[8px] flex items-center gap-[12px]">
                  <span className="text-[16px] font-medium leading-[24px] text-[#DB4444]">
                    ${item.hasDiscount ? item.discountPrice : item.price}
                  </span>
                  {item.hasDiscount && (
                    <span className="text-[16px] font-medium leading-[24px] text-black/50 line-through">
                      ${item.price}
                    </span>
                  )}
                </div>

                <div className="mt-[8px] flex items-center gap-[8px]">
                  <div className="flex items-center gap-[4px] text-[#FFAD33]">
                    <Rating
                      value={item.rating || 4}
                      readOnly
                      size="small"
                      precision={0.5}
                    />
                  </div>
                  <span className="text-[14px] font-semibold leading-[21px] text-black/50">
                    (75)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
};

export default ProductInfo;
