import { useEffect, useState } from "react";
import { Rating } from "@mui/material";
import { apiProduct } from "../services/apiProduct";
import { useCart } from "../services/storeCart";
import { useWishlist } from "../services/storeWishlist";
import { Link, useLocation } from "react-router-dom";

const Products = () => {
  const { data, getProduct, categories, getCategories, brands, getBrands } =
    apiProduct();
  const { cart, toggleCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const location = useLocation();
  const initialProductName = (location.state as any)?.productName ?? "";

  const [activeFilters, setActiveFilters] = useState<any>({
    productName: initialProductName || undefined,
    features: [],
    condition: 'any',
    ratings: [],
  });
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(999999);

  useEffect(() => {
    getCategories();
    getBrands();
  }, []);

  useEffect(() => {
    getProduct(activeFilters);
  }, [activeFilters]);

  const products =
    data?.data?.products ?? (data as any)?.products ?? [];


  return (
    <>
      <section className="px-[150px] py-[50px] flex justify-between items-start">
        <p>
          <span className="text-[gray]">Home / </span>Explore Our Products
        </p>
        <select
          className="border outline-none  py-[10px] px-[50px] rounded-sm border-[gray]"
          name=""
          id=""
        >
          <option value="">Populary</option>
        </select>
      </section>

      <section className="px-[150px] pb-[100px]">
        <div className="flex items-start justify-between gap-[30px]">
          <nav className="w-[357px] shrink-0">
            <div className="bg-white pt-[16px] pb-[10px]">
              <div className="h-px w-full bg-[#E1E4E8]" />

              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between pt-[16px]"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Category
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <ul className="mt-[24px] flex flex-col gap-[18px]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      const newFilters = { ...activeFilters };
                      delete newFilters.categoryId;
                      setActiveFilters(newFilters);
                    }}
                    className={`text-[16px] font-normal leading-[24px] ${!activeFilters.categoryId ? 'text-[#DB4444]' : 'text-[#5F6368]'}`}
                  >
                    All products
                  </button>
                </li>
                {categories.map((item: any) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveFilters({ ...activeFilters, categoryId: item.id })}
                      className={`text-[16px] font-normal leading-[24px] ${activeFilters.categoryId === item.id ? 'text-[#DB4444]' : 'text-[#5F6368]'}`}
                    >
                      {item.categoryName}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-[30px] h-px w-full bg-[#E1E4E8]" />
            </div>

            <div className="bg-white pt-[16px] pb-[10px]">
              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Brands
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <ul className="mt-[18px] flex flex-col gap-[14px]">
                {brands?.map((brand: any) => (
                  <li key={brand.id}>
                    <label
                      htmlFor={`brand-${brand.id}`}
                      className="flex cursor-pointer items-center gap-[13px]"
                    >
                      <input
                        id={`brand-${brand.id}`}
                        name="brands"
                        value={brand.id}
                        type="checkbox"
                        checked={activeFilters.brandId === brand.id}
                        onChange={(e) => {
                          const newFilters = { ...activeFilters };
                          if (e.target.checked) {
                            newFilters.brandId = brand.id;
                          } else {
                            delete newFilters.brandId;
                          }
                          setActiveFilters(newFilters);
                        }}
                        className="peer sr-only"
                      />
                      <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                        <svg
                          className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 10.5 8.5 14 15 7.5" />
                        </svg>
                      </span>
                      <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                        {brand.brandName}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="mt-[14px] inline-block text-[16px] font-normal leading-[24px] text-[#DB4444]"
              >
                See all
              </button>

              <div className="mt-[20px] h-px w-full bg-[#E1E4E8]" />
            </div>

            <div className="bg-white pt-[16px] pb-[10px]">
              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Features
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <ul className="mt-[18px] flex flex-col gap-[14px]">
                <li>
                  <label
                    htmlFor="feature-metallic"
                    className="flex cursor-pointer items-center gap-[13px]"
                  >
                    <input
                      id="feature-metallic"
                      name="features"
                      value="metallic"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                      <svg
                        className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 10.5 8.5 14 15 7.5" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Metallic
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="feature-plastic-cover"
                    className="flex cursor-pointer items-center gap-[13px]"
                  >
                    <input
                      id="feature-plastic-cover"
                      name="features"
                      value="plastic-cover"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                      <svg
                        className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 10.5 8.5 14 15 7.5" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Plastic cover
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="feature-8gb-ram"
                    className="flex cursor-pointer items-center gap-[13px]"
                  >
                    <input
                      id="feature-8gb-ram"
                      name="features"
                      value="8gb-ram"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                      <svg
                        className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 10.5 8.5 14 15 7.5" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      8GB Ram
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="feature-super-power"
                    className="flex cursor-pointer items-center gap-[13px]"
                  >
                    <input
                      id="feature-super-power"
                      name="features"
                      value="super-power"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                      <svg
                        className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 10.5 8.5 14 15 7.5" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Super power
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="feature-large-memory"
                    className="flex cursor-pointer items-center gap-[13px]"
                  >
                    <input
                      id="feature-large-memory"
                      name="features"
                      value="large-memory"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border-[2px] border-[#C9CED6] bg-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444]">
                      <svg
                        className="hidden h-[12px] w-[12px] text-white peer-checked:block"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 10.5 8.5 14 15 7.5" />
                      </svg>
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Large Memory
                    </span>
                  </label>
                </li>
              </ul>

              <button
                type="button"
                className="mt-[14px] inline-block text-[16px] font-normal leading-[24px] text-[#DB4444]"
              >
                See all
              </button>

              <div className="mt-[20px] h-px w-full bg-[#E1E4E8]" />
            </div>

            <div className="w-[357px] bg-white pt-[16px] pb-[10px]">
              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Price range
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <div className="mt-[18px]">
                <div className="relative mx-auto h-[22px] w-full">
                  <div className="absolute left-0 top-1/2 h-[4px] w-full -translate-y-1/2 rounded-full bg-[#ff2238]" />
                  <div className="absolute left-[27%] right-[33%] top-1/2 h-[4px] -translate-y-1/2 rounded-full bg-[#EF4444]" />

                  <input
                    type="range"
                    min="0"
                    max="999999"
                    value={minPrice}
                    onChange={(e) => {
                      const nextMin = Number(e.target.value);
                      const normalizedMin = Math.min(nextMin, maxPrice);
                      setMinPrice(normalizedMin);
                      // Trigger search immediately while adjusting price range.
                      setActiveFilters((prev: any) => ({
                        ...prev,
                        minPrice: normalizedMin,
                        maxPrice,
                      }));
                    }}
                    name="min-range"
                    className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent
              [&::-webkit-slider-runnable-track]:h-[4px]
              [&::-webkit-slider-runnable-track]:bg-transparent
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:mt-[-8px]
              [&::-webkit-slider-thumb]:h-[20px]
              [&::-webkit-slider-thumb]:w-[20px]
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:border-[1.5px]
              [&::-webkit-slider-thumb]:border-[#EF4444]
              [&::-webkit-slider-thumb]:bg-white"
                  />

                  <input
                    type="range"
                    min="0"
                    max="999999"
                    value={maxPrice}
                    onChange={(e) => {
                      const nextMax = Number(e.target.value);
                      const normalizedMax = Math.max(nextMax, minPrice);
                      setMaxPrice(normalizedMax);
                      // Trigger search immediately while adjusting price range.
                      setActiveFilters((prev: any) => ({
                        ...prev,
                        minPrice,
                        maxPrice: normalizedMax,
                      }));
                    }}
                    name="max-range"
                    className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent
              [&::-webkit-slider-runnable-track]:h-[4px]
              [&::-webkit-slider-runnable-track]:bg-transparent
              [&::-webkit-slider-thumb]:pointer-events-auto
              [&::-webkit-slider-thumb]:mt-[-8px]
              [&::-webkit-slider-thumb]:h-[20px]
              [&::-webkit-slider-thumb]:w-[20px]
              [&::-webkit-slider-thumb]:appearance-none
              [&::-webkit-slider-thumb]:rounded-full
              [&::-webkit-slider-thumb]:border-[1.5px]
              [&::-webkit-slider-thumb]:border-[#EF4444]
              [&::-webkit-slider-thumb]:bg-white"
                  />
                </div>

                <div className="mt-[18px] flex items-center gap-[8px]">
                  <div className="relative w-[114px]">
                    <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white px-[6px] text-[13px] leading-[16px] text-[#7A7A7A]">
                      Min
                    </span>
                    <input
                      type="number"
                      name="min-price"
                      value={minPrice}
                      onChange={(e) => {
                        const nextMin = Number(e.target.value);
                        const normalizedMin = Math.min(nextMin, maxPrice);
                        setMinPrice(normalizedMin);
                        setActiveFilters((prev: any) => ({
                          ...prev,
                          minPrice: normalizedMin,
                          maxPrice,
                        }));
                      }}
                      className="h-[56px] w-full rounded-[4px] border border-[#D1D5DB] bg-white px-[12px] text-[16px] font-normal leading-[24px] text-[#9CA3AF] outline-none"
                    />
                  </div>

                  <div className="relative w-[114px]">
                    <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white px-[6px] text-[13px] leading-[16px] text-[#7A7A7A]">
                      Max
                    </span>
                    <input
                      type="number"
                      name="max-price"
                      value={maxPrice}
                      onChange={(e) => {
                        const nextMax = Number(e.target.value);
                        const normalizedMax = Math.max(nextMax, minPrice);
                        setMaxPrice(normalizedMax);
                        setActiveFilters((prev: any) => ({
                          ...prev,
                          minPrice,
                          maxPrice: normalizedMax,
                        }));
                      }}
                      className="h-[56px] w-full rounded-[4px] border border-[#D1D5DB] bg-white px-[12px] text-[16px] font-normal leading-[24px] text-[#9CA3AF] outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const safeMin = Number.isFinite(minPrice) ? minPrice : 0;
                    const safeMax = Number.isFinite(maxPrice) ? maxPrice : 0;
                    const normalizedMin = Math.min(safeMin, safeMax);
                    const normalizedMax = Math.max(safeMin, safeMax);

                    setActiveFilters({
                      ...activeFilters,
                      minPrice: normalizedMin,
                      maxPrice: normalizedMax,
                    });
                  }}
                  className="mt-[18px] h-[44px] w-full rounded-[4px] border-[1.5px] border-[#EF4444] bg-white text-[16px] font-semibold leading-[24px] text-[#EF4444]"
                >
                  Apply
                </button>
              </div>

              <div className="mt-[16px] h-px w-full bg-[#E1E4E8]" />
            </div>

            <div className="w-[357px] bg-white pt-[16px] pb-[10px]">
              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Condition
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <ul className="mt-[18px] flex flex-col gap-[14px]">
                <li>
                  <label
                    htmlFor="condition-any"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="condition-any"
                      name="condition"
                      value="any"
                      type="radio"
                      checked={activeFilters.condition === "any"}
                      onChange={() => setActiveFilters({ ...activeFilters, condition: "any" })}
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-[2px] border-[#CFCFCF] bg-white peer-checked:border-[#EF4444]">
                      <span className="h-[10px] w-[10px] rounded-full bg-[#EF4444] opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Any
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="condition-refurbished"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="condition-refurbished"
                      name="condition"
                      value="refurbished"
                      type="radio"
                      checked={activeFilters.condition === "refurbished"}
                      onChange={() => setActiveFilters({ ...activeFilters, condition: "refurbished" })}
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-[2px] border-[#CFCFCF] bg-white peer-checked:border-[#EF4444]">
                      <span className="h-[10px] w-[10px] rounded-full bg-[#EF4444] opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Refurbished
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="condition-brand-new"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="condition-brand-new"
                      name="condition"
                      value="brand-new"
                      type="radio"
                      checked={activeFilters.condition === "brand-new"}
                      onChange={() => setActiveFilters({ ...activeFilters, condition: "brand-new" })}
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-[2px] border-[#CFCFCF] bg-white peer-checked:border-[#EF4444]">
                      <span className="h-[10px] w-[10px] rounded-full bg-[#EF4444] opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Brand new
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="condition-old-items"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="condition-old-items"
                      name="condition"
                      value="old-items"
                      type="radio"
                      checked={activeFilters.condition === "old-items"}
                      onChange={() => setActiveFilters({ ...activeFilters, condition: "old-items" })}
                      className="peer sr-only"
                    />
                    <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border-[2px] border-[#CFCFCF] bg-white peer-checked:border-[#EF4444]">
                      <span className="h-[10px] w-[10px] rounded-full bg-[#EF4444] opacity-0 peer-checked:opacity-100" />
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#333333]">
                      Old items
                    </span>
                  </label>
                </li>
              </ul>

              <div className="mt-[18px] h-px w-full bg-[#E1E4E8]" />
            </div>

            <div className="w-[357px] bg-white pt-[16px] pb-[10px]">
              <button
                type="button"
                aria-expanded="true"
                className="flex w-full items-center justify-between"
              >
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#2F2F2F]">
                  Ratings
                </h3>

                <svg
                  className="h-[14px] w-[14px] text-[#8B95A5]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 15 6-6 6 6" />
                </svg>
              </button>

              <ul className="mt-[18px] flex flex-col gap-[14px]">
                <li>
                  <label
                    htmlFor="rating-5"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="rating-5"
                      name="ratings"
                      value="5"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="h-[20px] w-[20px] rounded-[5px] border-[2px] border-[#C9CED6] bg-white" />
                    <span className="flex items-center gap-[1px]">
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="rating-4"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="rating-4"
                      name="ratings"
                      value="4"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="h-[20px] w-[20px] rounded-[5px] border-[2px] border-[#C9CED6] bg-white" />
                    <span className="flex items-center gap-[1px]">
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="rating-3"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="rating-3"
                      name="ratings"
                      value="3"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="h-[20px] w-[20px] rounded-[5px] border-[2px] border-[#C9CED6] bg-white" />
                    <span className="flex items-center gap-[1px]">
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                    </span>
                  </label>
                </li>

                <li>
                  <label
                    htmlFor="rating-2"
                    className="flex cursor-pointer items-center gap-[12px]"
                  >
                    <input
                      id="rating-2"
                      name="ratings"
                      value="2"
                      type="checkbox"
                      className="peer sr-only"
                    />
                    <span className="h-[20px] w-[20px] rounded-[5px] border-[2px] border-[#C9CED6] bg-white" />
                    <span className="flex items-center gap-[1px]">
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#FF9F1A]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                      <span className="text-[20px] leading-none text-[#C8CED8]">
                        ★
                      </span>
                    </span>
                  </label>
                </li>
              </ul>
            </div>
          </nav>

          <div className="flex-1">
            <div className="grid grid-cols-3 gap-x-[30px] gap-y-[36px]">
              {products.map((product: any) => (
                <div key={product.id} className="group">
                  <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-[4px] bg-[#F5F5F5]">
                    <Link to={`/info/${product.id}`}>
                      <img
                        src={`${import.meta.env.VITE_API_URL}/images/${product.image}`}
                        alt={product.productName}
                        className="h-[180px] w-auto object-contain"
                      />
                    </Link>

                    <div className="absolute right-[12px] top-[12px] flex flex-col gap-[8px]">
                      <button
                        type="button"
                        aria-label="Add to wishlist"
                        onClick={() => toggleWishlist(product)}
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black"
                      >
                        <svg
                          className="h-[18px] w-[18px]"
                          viewBox="0 0 24 24"
                          fill={
                            wishlist.find((p: any) => p.id === product.id)
                              ? "#DB4444"
                              : "none"
                          }
                          stroke={
                            wishlist.find((p: any) => p.id === product.id)
                              ? "#DB4444"
                              : "currentColor"
                          }
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m12 21-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18z" />
                        </svg>
                      </button>

                      <Link
                        to={`/info/${product.id}`}
                        aria-label="Quick view"
                        className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black"
                      >
                        <svg
                          className="h-[18px] w-[18px]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M2.06 12.32a1 1 0 0 1 0-.64C3.42 7.51 7.36 4.5 12 4.5s8.58 3.01 9.94 7.18a1 1 0 0 1 0 .64C20.58 16.49 16.64 19.5 12 19.5s-8.58-3.01-9.94-7.18Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </Link>
                    </div>

                    <button
                      type="button"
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
                      className="absolute bottom-0 left-0 h-[41px] w-full translate-y-full text-[16px] font-medium leading-[24px] text-white transition-all duration-300 group-hover:translate-y-0"
                    >
                      {cart.find((p: any) => p.id === product.id)
                        ? "Remove From Cart"
                        : "Add To Cart"}
                    </button>
                  </div>

                  <div className="pt-[16px]">
                    <h3 className="text-[16px] font-medium leading-[24px] text-black">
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
                        <span className="text-[16px] font-medium leading-[24px] text-[#808080] line-through">
                          ${product.price}
                        </span>
                      )}

                      <div className="flex items-center gap-[2px]">
                        <Rating
                          name={`rating-prod-${product.id}`}
                          defaultValue={product.rating || 3}
                          precision={0.5}
                          size="small"
                          sx={{
                            color: "#FFAD33",
                            "& .MuiRating-iconEmpty": { color: "#C1C1C1" },
                            gap: "2px",
                          }}
                        />
                      </div>

                      <span className="text-[14px] font-semibold leading-[21px] text-black/40">
                        ({product.quantity})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center mb-[50px]">
        <button className="cursor-pointer py-[15px] px-[40px] rounded-sm bg-[#ad0000] text-[white] hover:bg-[red]">
          More Products
        </button>
      </div>
    </>
  );
};

export default Products;
