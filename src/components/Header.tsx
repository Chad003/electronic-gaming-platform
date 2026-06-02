"use client";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

export const Header = () => {
  // Library Declaration
  const ROUTER = useRouter();
  const CURRENT_ROUTE = usePathname();

  // States Declaration
  const [IS_LOGGED_IN, setIsLoggedIn] = useState(false);

  // Template Variables
  const HIDE_AUTH_BUTTONS_ROUTES = ["/login", "/register"];
  const SHOULD_HIDE_AUTH_BUTTONS =
    HIDE_AUTH_BUTTONS_ROUTES.includes(CURRENT_ROUTE);

  // UX Functions
  function handleLoginButton() {
    ROUTER.push("/login");
  }

  function handleLogoClick() {
    ROUTER.push("/");
  }

  function handleLogoutButton() {
    setIsLoggedIn(false);
  }

  return (
    <header className="gradient-bg shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/pakbetlogo.webp"
            onClick={handleLogoClick}
            className="w-12 h-12 bg-[#eac95d] rounded-xl flex items-center justify-center text-green-900 font-bold text-2xl"
          />
          <div>
            <h1 className="text-2xl font-bold">PakBet</h1>
            <p className="text-sm text-green-100">Taste the Thrill</p>
          </div>
        </div>

        {!SHOULD_HIDE_AUTH_BUTTONS &&
          (!IS_LOGGED_IN ? (
            <button
              onClick={handleLoginButton}
              className="bg-[#eac95d] text-[#1b5629] font-semibold px-3 py-1 rounded-lg transition"
            >
              Login
            </button>
          ) : (
            <button
              onClick={handleLogoutButton}
              className="bg-red-500 text-white font-semibold px-4 py-2 rounded-lg transition"
            >
              LOGOUT
            </button>
          ))}
      </div>
    </header>
  );
};
