import React, { useState, useEffect } from "react";
import { apiAuth, getUserIdFromToken } from "../services/apiAuth";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const id = getUserIdFromToken();
      if (!id) {
        navigate("/loginin");
        return;
      }
      try {
        const res = await apiAuth.getUserProfile(id);
        setProfile(res);
        console.log(res);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProfile();
  }, [navigate]);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1170px] px-4 pb-[140px] pt-[80px]">
        <div className="mb-[76px] flex items-center gap-[12px] text-[14px] leading-[21px]">
          <span className="text-black/50">Home</span>
          <span className="text-black/50">/</span>
          <span className="text-black">My Account</span>
        </div>

        <div className="grid grid-cols-[220px_1fr] gap-[80px]">
          <div className="pt-[4px]">
            <div>
              <h3 className="mb-[16px] text-[16px] font-medium leading-[24px] text-black">
                Manage My Account
              </h3>

              <div className="ml-[35px] flex flex-col gap-[8px]">
                <a
                  href="#"
                  className="text-[16px] leading-[24px] text-[#DB4444]"
                >
                  My Profile
                </a>
                <a
                  href="#"
                  className="text-[16px] leading-[24px] text-black/50"
                >
                  Address Book
                </a>
                <a
                  href="#"
                  className="text-[16px] leading-[24px] text-black/50"
                >
                  My Payment Options
                </a>
              </div>
            </div>

            <div className="mt-[24px]">
              <h3 className="mb-[16px] text-[16px] font-medium leading-[24px] text-black">
                My Orders
              </h3>

              <div className="ml-[35px] flex flex-col gap-[8px]">
                <a
                  href="#"
                  className="text-[16px] leading-[24px] text-black/50"
                >
                  My Returns
                </a>
                <a
                  href="#"
                  className="text-[16px] leading-[24px] text-black/50"
                >
                  My Cancellations
                </a>
              </div>
            </div>

            <div className="mt-[24px]">
              <h3 className="text-[16px] font-medium leading-[24px] text-black">
                My WishList
              </h3>
            </div>
          </div>

          <div className="rounded-[4px] bg-white px-[80px] pb-[40px] pt-[40px] shadow-[0px_1px_13px_rgba(0,0,0,0.05)]">
            <h2 className="mb-[16px] text-[20px] font-medium leading-[28px] text-[#DB4444]">
              Profile
            </h2>

            <div className="grid grid-cols-2 gap-x-[50px] gap-y-[24px]">
              <div>
                <label className="mb-[8px] block text-[16px] leading-[24px] text-black/40">
                  First name
                </label>
                <input
                  type="text"
                  defaultValue={profile?.userName || ""}
                  className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                />
              </div>

              <div>
                <label className="mb-[8px] block text-[16px] leading-[24px] text-black/40">
                  Phone Number
                </label>
                <input
                  type="text"
                  defaultValue={profile?.phoneNumber || ""}
                  className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                />
              </div>

              <div>
                <label className="mb-[8px] block text-[16px] leading-[24px] text-black/40">
                  Email address
                </label>
                <input
                  type="email"
                  defaultValue={profile?.email || ""}
                  className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                />
              </div>

              <div>
                <label className="mb-[8px] block text-[16px] leading-[24px] text-black/40">
                  Street address
                </label>
                <input
                  type="text"
                  defaultValue={profile?.location || ""}
                  className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                />
              </div>
            </div>

            <div className="mt-[24px]">
              <h3 className="mb-[16px] text-[20px] font-medium leading-[28px] text-black">
                Password Changes
              </h3>

              <div className="space-y-[24px]">
                <div>
                  <input
                    type="password"
                    defaultValue={profile?.password || ""}
                    placeholder="Current Password"
                    className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-x-[50px]">
                  <input
                    type="password"
                    placeholder="New Password"
                    className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="h-[50px] w-full rounded-[4px] border border-[#D9D9D9] bg-white px-[16px] text-[16px] text-black outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-[24px] flex items-center justify-end gap-[32px]">
              <button className="text-[16px] font-normal leading-[24px] text-black">
                Cancel
              </button>

              <button className="flex h-[56px] min-w-[214px] items-center justify-center rounded-[4px] bg-[#DB4444] px-[48px] text-[16px] font-medium leading-[24px] text-white">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
