import React, { useEffect } from "react";
import { useWishlist } from "../services/storeWishlist";
import { apiProduct } from "../services/apiProduct";
import { Rating } from "@mui/material";
import { useCart } from "../services/storeCart";

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { cart, toggleCart } = useCart();
  const { data, getProduct } = apiProduct();

  useEffect(() => {
    getProduct();
  }, [getProduct]);

  return (
    <>
      <div className="flex justify-between px-[150px] py-[30px]">
        <p>Wishlist ({wishlist.length})</p>
        <button className="py-[15px] px-[40px] border rounded-sm border-[gray]">
          Move All To Bag
        </button>
      </div>
      <section className="bg-white px-[150px] py-12">
        <div className="grid grid-cols-1 gap-x-[30px] gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {wishlist.map((product: any) => (
            <div key={product.id} className="group w-full">
              <div className="relative flex h-[350px] flex-col overflow-hidden rounded-[6px] bg-white">
                <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-[4px] bg-[#f5f5f5]">
                  {product.hasDiscount && (
                    <span className="absolute left-3 top-3 z-10 inline-flex h-[26px] min-w-[55px] items-center justify-center rounded-[4px] bg-[#db4444] px-[12px] text-[12px] font-medium leading-none text-white">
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
                    <span className="absolute left-3 top-3 z-10 inline-flex h-[26px] min-w-[55px] items-center justify-center rounded-[4px] bg-[#00FF66] px-[12px] text-[12px] font-medium leading-none text-white">
                      NEW
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => toggleWishlist(product)}
                    className="absolute right-3 top-3 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition duration-300 hover:scale-105"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[18px] w-[18px] fill-current"
                    >
                      <path d="M9 3h6l1 2h4v2h-1l-1 12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 7H4V5h4l1-2Zm-1.9 4 .9 11h8l.9-11H7.1ZM10 9h2v7h-2V9Zm4 0h2v7h-2V9Z" />
                    </svg>
                  </button>

                  <img
                    className="h-[180px] w-auto max-w-[190px] object-contain"
                    src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                    alt={product.productName}
                  />

                  <button
                    onClick={(e) => { e.preventDefault(); toggleCart(product); }}
                    style={{ backgroundColor: cart.find((p: any) => p.id === product.id) ? "#DB4444" : "black" }}
                    className="absolute bottom-0 left-0 flex h-[48px] w-full translate-y-full items-center justify-center gap-3 bg-black text-[16px] font-medium text-white opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-none stroke-white"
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
                    <span>{cart.find((p: any) => p.id === product.id) ? "Remove From Cart" : "Add To Cart"}</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col pt-4">
                  <h3 className="text-[16px] font-medium leading-6 text-black line-clamp-1">
                    {product.productName}
                  </h3>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-[16px] font-medium leading-6 text-[#db4444]">
                      $
                      {product.hasDiscount
                        ? product.discountPrice
                        : product.price}
                    </span>
                    {product.hasDiscount && (
                      <span className="text-[16px] font-medium leading-6 text-black/50 line-through">
                        ${product.price}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section class="bg-white px-[150px] py-[56px]">
        <div class="mx-auto w-full">
          <div class="mb-[60px] flex items-center justify-between">
            <div class="flex items-center gap-[16px]">
              <span class="h-[40px] w-[20px] rounded-[4px] bg-[#DB4444]"></span>
              <h2 class="text-[20px] font-medium leading-[26px] text-black">
                Just For You
              </h2>
            </div>

            <button
              type="button"
              class="flex h-[56px] min-w-[150px] items-center justify-center rounded-[4px] border border-black/30 bg-white px-[48px] text-[16px] font-medium leading-[24px] text-black transition "
            >
              See All
            </button>
          </div>

          <div className="mt-[40px] overflow-x-auto overflow-y-hidden no-scrollbar scroll-smooth snap-x snap-mandatory">
            <div className="flex min-w-max gap-[30px] pb-[8px]">
              {data?.data?.products?.map((product: any) => (
                <div
                  key={product.id}
                  className="w-[270px] shrink-0 snap-start"
                >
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
                    {!product.hasDiscount && product.isNew && (
                      <span className="absolute left-[12px] top-[12px] z-10 inline-flex h-[26px] items-center rounded-[4px] bg-[#00FF66] px-[12px] text-[12px] font-normal leading-[18px] text-white">
                        NEW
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
                            wishlist.find((p: any) => p.id === product.id)
                              ? "#DB4444"
                              : "none"
                          }
                        >
                          <path
                            d="M12.001 20.727L10.55 19.406C5.4 14.736 2 11.65 2 7.864C2 4.778 4.42 2.5 7.5 2.5C9.24 2.5 10.91 3.31 12.001 4.586C13.091 3.31 14.761 2.5 16.501 2.5C19.581 2.5 22.001 4.778 22.001 7.864C22.001 11.65 18.601 14.736 13.451 19.416L12.001 20.727Z"
                            stroke={
                              wishlist.find((p: any) => p.id === product.id)
                                ? "#DB4444"
                                : "#000000"
                            }
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <button className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-[18px] w-[18px] stroke-current fill-none"
                          strokeWidth="1.8"
                        >
                          <path d="M1.5 12s3.8-6.5 10.5-6.5S22.5 12 22.5 12 18.7 18.5 12 18.5 1.5 12 1.5 12Z" />
                          <circle cx="12" cy="12" r="3.2" />
                        </svg>
                      </button>
                    </div>

                    <img
                      src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                      alt={product.productName}
                      className="h-[180px] w-auto max-w-[190px] object-contain"
                    />

                    <button
                      onClick={(e) => { e.preventDefault(); toggleCart(product); }}
                      style={{ backgroundColor: cart.find((p: any) => p.id === product.id) ? "#DB4444" : "black" }}
                      className="absolute bottom-0 left-0 z-10 flex h-[41px] w-full translate-y-full items-center justify-center gap-3 rounded-b-[4px] bg-black text-[16px] font-medium leading-[24px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 fill-none stroke-white"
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
                      <span>{cart.find((p: any) => p.id === product.id) ? "Remove From Cart" : "Add To Cart"}</span>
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
                          name={`rating-w2-${product.id}`}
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
                        ({product.quantity || 65})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
};

export default Wishlist;
