import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { HashLink } from "react-router-hash-link";
import { LuCircleUser, LuMenu, LuX } from "react-icons/lu";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/assets/heroImg/doctori.png";
import { NotificationBell } from "@/components/ui/NotificationBell";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { useTranslation } from "react-i18next";

export const Navbar = () => {
  const { t } = useTranslation("nav");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { logout, user, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getDashboardPath = () => {
    if (profile?.role === "doctor") return "/doctor";
    if (profile?.role === "admin") return "/admin";
    return "/dashboard";
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/" && location.hash === "";
    return location.pathname + location.hash === path;
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 w-full border-b border-slate-200 bg-white text-slate-900 shadow-xs transition-all duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:h-20 md:px-10">
        {/* 1. Logo */}
        <div className="shrink-0">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="DOCTORI"
              className="h-5 w-auto object-contain md:h-5"
            />
          </Link>
        </div>

        {/* 2. Desktop Links */}
        <div className="hidden items-center gap-7 text-sm font-semibold md:flex lg:text-base">
          <Link
            to="/"
            className={`transition-colors duration-200 ${
              isActive("/")
                ? "text-primary"
                : "text-seondary hover:text-primary"
            }`}
          >
            {t("home")}
          </Link>

          <HashLink
            smooth
            to="/#features"
            className={`transition-colors duration-200 ${
              isActive("/#features")
                ? "text-primary"
                : "text-seondary hover:text-primary"
            }`}
          >
            {t("features")}
          </HashLink>

          <HashLink
            smooth
            to="/#how-it-works"
            className={`transition-colors duration-200 ${
              isActive("/#how-it-works")
                ? "text-primary"
                : "text-seondary hover:text-primary"
            }`}
          >
            {t("howItWorks")}
          </HashLink>
          <Link
            
            to="/contactus"
            className={`transition-colors duration-200 ${
              isActive("/#contact-us")
                ? "text-primary"
                : "text-seondary hover:text-primary"
            }`}
          >
            {t("contactus")}
          </Link>
        </div>

        {/* 3. Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {user ? (
            <div className="flex items-center gap-2">
              <LanguageToggle />
              <NotificationBell />
              <Link
                to={getDashboardPath()}
                className="rounded-full p-2 text-heading transition-colors hover:bg-slate-100 hover:text-primary"
              >
                <LuCircleUser size={22} />
              </Link>
              <Button
                variant="danger"
                onClick={handleLogout}
                className="hidden px-4 py-2 text-xs font-bold sm:inline-flex md:text-sm"
              >
                {t("logout")}
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-4 md:flex">
              <LanguageToggle />
              <Link
                to="/login"
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-primary lg:text-base"
              >
                {t("login")}
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#009ca1]"
              >
                {t("signUp")}
              </Link>
            </div>
          )}

          {/* 4. Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </div>

      {/* 5. Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white px-6 py-5 shadow-lg md:hidden"
          >
            <div className="space-y-2">
              {[
                { label: t("home"), to: "/", isHash: false },
                { label: t("features"), to: "/#features", isHash: true },
                { label: t("howItWorks"), to: "/#how-it-works", isHash: true },
              ].map(({ label, to, isHash }) =>
                isHash ? (
                  <HashLink
                    key={label}
                    smooth
                    to={to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block border-b border-slate-100 py-2.5 text-sm font-semibold text-heading transition-colors hover:text-[#00b5ba]"
                  >
                    {label}
                  </HashLink>
                ) : (
                  <Link
                    key={label}
                    to={to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block border-b border-slate-100 py-2.5 text-sm font-semibold text-heading transition-colors hover:text-[#00b5ba]"
                  >
                    {label}
                  </Link>
                )
              )}
            </div>

            <div className="mt-4 space-y-2.5">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-md border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {t("login")}
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-md bg-[#00b5ba] py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#009ca1]"
                  >
                    {t("signUp")}
                  </Link>
                </>
              ) : (
                <Button
                  variant="danger"
                  onClick={handleLogout}
                  className="w-full py-2.5 text-sm font-medium"
                >
                  {t("logout")}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};