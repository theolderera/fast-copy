import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { sileo } from "sileo";

const Layout = () => {
  const location = useLocation();

  useEffect(() => {
    const pageName =
      location.pathname === "/"
        ? "Home"
        : location.pathname.substring(1).split("/")[0].charAt(0).toUpperCase() +
          location.pathname.split("/")[1].slice(1);

    if (location.pathname !== "/loginin" && location.pathname !== "/signup") {
      sileo.show({
        title: `Welcome to ${pageName}`,
        description: "Checking out the latest deals?",
        duration: 2000,
      });
    }
  }, [location]);

  return (
    <div>
      <header>
        <Header />
      </header>
      <main className="pt-[70px]">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
