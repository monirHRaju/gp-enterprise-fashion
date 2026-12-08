"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
// import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { siteSettings } from "@/data/mock";
import SearchModal from "./SearchModal";
import { FiSearch, FiMenu, FiX, FiChevronDown } from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Quality Policy", href: "/quality-policy" },
  { label: "Products", href: "/products" },
  { label: "Our Buyer", href: "/buyers" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_CATEGORIES = [
  { label: "All Products", href: "/products" },
  { label: "Woven Labels", href: "/products?category=woven-labels" },
  { label: "Hang Tags", href: "/products?category=hang-tags" },
  { label: "Elastic & Tape", href: "/products?category=elastic-tape" },
  { label: "Buttons & Accessories", href: "/products?category=buttons" },
  { label: "Poly Bags", href: "/products?category=poly-bags" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-cream/85 backdrop-blur-md shadow-sm"
            : "bg-cream"
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
          <div className="h-16 md:h-20 flex items-center justify-between gap-6">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label={siteSettings.brand}
            >
              <span className="h-9 w-9 inline-flex items-center justify-center rounded-full bg-primary text-primary-content font-display font-bold text-lg group-hover:bg-brass transition-colors">
                G
              </span>
              <span className="font-display text-base md:text-lg font-semibold text-ink leading-tight">
                <span className="hidden sm:inline">
                  Grameen Enterprise
                </span>
                <span className="sm:hidden">Grameen Enterprise</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
  const isActive = active === item.label;
  const isProducts = item.label === "Products";

  if (isProducts) {
    return (
      <div
        key={item.label}
        className="relative"
        onMouseEnter={() => setProductsOpen(true)}
        onMouseLeave={() => setProductsOpen(false)}
      >
        <button
          onClick={() => setActive(item.label)}
          className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
            isActive ? "text-forest" : "text-ink/80 hover:text-forest"
          }`}
        >
          {item.label}
          <motion.span
            animate={{ rotate: productsOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <FiChevronDown className="h-3.5 w-3.5" />
          </motion.span>
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-brass rounded-full"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </button>

        <AnimatePresence>
          {productsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-base-200 py-2 z-50"
            >
              {/* little arrow pointer */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-base-200 rotate-45 rounded-sm" />

              {PRODUCT_CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={cat.href}
                    onClick={() => {
                      setActive("Products");
                      setProductsOpen(false);
                    }}
                    className={`block px-4 py-2 text-sm transition-colors hover:bg-base-100 hover:text-forest ${
                      i === 0
                        ? "font-semibold text-forest border-b border-base-200 mb-1 pb-3"
                        : "text-ink/80"
                    }`}
                  >
                    {cat.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // all other nav items stay exactly the same
  return (
    <Link
      key={item.label}
      href={item.href}
      onClick={() => setActive(item.label)}
      className={`relative px-4 py-2 text-sm font-medium transition-colors ${
        isActive ? "text-forest" : "text-ink/80 hover:text-forest"
      }`}
    >
      {item.label}
      {isActive && (
        <motion.span
          layoutId="nav-underline"
          className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-brass rounded-full"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
})}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-base-200 transition-colors text-ink"
              >
                <FiSearch className="h-5 w-5" />
              </button>
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-base-200 transition-colors text-ink"
              >
                <FiMenu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[90] bg-ink/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed left-0 top-0 bottom-0 z-[95] w-[80%] max-w-xs bg-cream shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-base-300">
                <span className="font-display text-lg font-semibold text-ink">
                  Menu
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-base-200"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-4">
                {NAV_ITEMS.map((item, i) => {
  const isActive = active === item.label;
  const isProducts = item.label === "Products";

  return (
    <motion.div
      key={item.label}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * i, duration: 0.3 }}
    >
      {isProducts ? (
        <div>
          <button
            onClick={() => setProductsOpen((p) => !p)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
              isActive
                ? "bg-primary text-primary-content"
                : "text-ink hover:bg-base-200"
            }`}
          >
            {item.label}
            <motion.span
              animate={{ rotate: productsOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiChevronDown className="h-4 w-4" />
            </motion.span>
          </button>

          <AnimatePresence>
            {productsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="ml-4 mt-1 mb-2 border-l-2 border-primary/30 pl-3 flex flex-col gap-1">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => {
                        setActive("Products");
                        setMobileOpen(false);
                        setProductsOpen(false);
                      }}
                      className="block px-3 py-2 rounded-lg text-sm text-ink/80 hover:bg-base-200 hover:text-forest transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        // your existing non-products mobile link stays unchanged
        <Link
          href={item.href}
          onClick={() => { setActive(item.label); setMobileOpen(false); }}
          className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
            isActive ? "bg-primary text-primary-content" : "text-ink hover:bg-base-200"
          }`}
        >
          {item.label}
        </Link>
      )}
    </motion.div>
  );
})}
              </nav>

              <div className="px-5 py-4 border-t border-base-300 text-sm text-muted">
                <div className="font-medium text-ink">{siteSettings.phone}</div>
                <div>{siteSettings.email}</div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
