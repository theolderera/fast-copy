import img1 from "../assets/img1.svg";
import img2 from "../assets/img2.svg";
import img3 from "../assets/img3.svg";
import img4 from "../assets/img4.svg";
import { Link, useNavigate } from "react-router-dom";
import { useWishlist } from "../services/storeWishlist";
import { useCart } from "../services/storeCart";
import { apiProduct } from "../services/apiProduct";
import { getUserIdFromToken } from "../services/apiAuth";
import { User } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const { wishlist } = useWishlist();
  const { cart } = useCart();
  const { getProduct } = apiProduct();
  const userId = getUserIdFromToken();
  return (
    <div className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-[150px] py-[10px] border-b border-[#d8d6d6] bg-white/70 backdrop-blur-md">
      <img src={img1} alt="" />
      <ul className="flex items-center gap-[20px]">
        <Link to="/">
          <li className="hover:border-b hover:border-[#ff0a0a] hover:text-[#ff0a0a]">Home</li>
        </Link>
        <Link to="/contact">
          <li className="hover:border-b hover:border-[#ff0a0a] hover:text-[#ff0a0a]">Contact</li>
        </Link>
        <Link to="/about">
          <li className="hover:border-b hover:border-[#ff0a0a] hover:text-[#ff0a0a]">About</li>
        </Link>
        <Link to="/signup">
          <li className="hover:border-b hover:border-[#ff0a0a] hover:text-[#ff0a0a]">Sign Up</li>
        </Link>
      </ul>
      <div className="flex items-center gap-[20px]">
        <div className="flex items-center w-[245px] justify-between bg-[#f3f3f3] rounded-[4px] py-[10px] px-[10px]">
          <input
            className="w-[90%] outline-none"
            placeholder="What are you looking for?"
            type="search"
            onChange={(e) => {
              const term = e.target.value.trim();
              if (window.location.pathname !== "/products") {
                navigate("/products", { state: { productName: term } });
                return;
              }

              getProduct(term ? { productName: term } : {});
            }}
          />
          <img src={img2} alt="" />
        </div>
        <div className="relative flex items-center justify-center cursor-pointer">
          <nav onClick={() => navigate("/wishlist")}>
            <img src={img3} alt="Wishlist" />
          </nav>

          {wishlist.length > 0 && (
            <span className="absolute -top-[5px] -right-[8px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#DB4444] px-1 text-[12px] font-medium text-white">
              {wishlist.length}
            </span>
          )}
        </div>
        <div className="relative flex items-center justify-center cursor-pointer">
          <nav onClick={() => navigate("/cart")}>
            <img src={img4} alt="Cart" />
          </nav>
          {cart.length > 0 && (
            <span className="absolute -top-[5px] -right-[8px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#DB4444] px-1 text-[12px] font-medium text-white">
              {cart.length}
            </span>
          )}
        </div>
        {userId ? (
          <div
            className="relative flex items-center justify-center cursor-pointer"
            onClick={() => navigate("/account")}
          >
            <User size={28} strokeWidth={1.5} />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/loginin")}
            className="h-[44px] rounded-[6px] border border-[#d8d6d6] bg-white px-[18px] text-[16px] font-medium leading-[24px] text-black hover:border-[#DB4444] hover:text-[#DB4444]"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;
