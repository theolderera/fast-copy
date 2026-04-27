import { axiosApi } from "../auth/token";

export const apiAuth = {
  register: async (userData: any) => {
    try {
      const response = await axiosApi.post("/Account/register", userData);
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  login: async (userData: any) => {
    try {
      const response = await axiosApi.post("/Account/login", userData);

      if (response.data.data) {
        localStorage.setItem("token", response.data.data);
      }
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  getUserProfile: async (id: number) => {
    try {
      const { data } = await axiosApi.get(
        `/UserProfile/get-user-profile-by-id?id=${id}`,
      );
      return data.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    window.location.href = "/loginin";
  },
};

export const getUserIdFromToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    const decoded = JSON.parse(jsonPayload);
    return (
      decoded.id ||
      decoded.sid ||
      decoded.sub ||
      decoded[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
      ]
    );
  } catch (e) {
    return null;
  }
};
