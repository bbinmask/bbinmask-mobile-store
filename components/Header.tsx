"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Stagger mount so CSS transition fires on open */
  const openMenu = () => {
    setMenuOpen(true);
    setTimeout(() => setMenuMounted(true), 10);
  };
  const closeMenu = () => {
    setMenuMounted(false);
    setTimeout(() => setMenuOpen(false), 280);
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "iPhones", href: "/products?category=iphone" },
    { label: "Android", href: "/products?category=android" },
    { label: "Refurbished", href: "/products?category=refurbished" },
    { label: "Accessories", href: "/products?category=accessories" },
  ];

  return (
    <header
      className={`fixed z-50 w-full overflow-hidden transition-all bg-white duration-500 border ${
        scrolled
          ? "glass top-2 left-2 right-2 opacity-80 border-[#d2d2d7]/50 shadow-sm"
          : "left-0 top-0 right-0 border-transparent"
      } ${menuOpen ? "rounded-xl opacity-100" : "rounded-full"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            alt="Logo"
            className="rounded-full w-6 h-6 bg-transparent flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
            width={64}
            height={64}
            src="/logo.svg"
          />
          <span className="text-sm font-semibold  text-[#1d1d1f] tracking-tighter hidden sm:block">
            Mobile Store
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#1d1d1f] hover:text-black font-medium transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105"
          >
            <ShoppingBag size={14} />
            Shop Now
          </Link>
          <button
            onClick={menuOpen ? closeMenu : openMenu}
            className="md:hidden p-2 rounded-xl hover:bg-[#f5f5f7] transition-colors"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <span
                className={`absolute inset-0 flex items-center justify-center transition-all duration-200 ${
                  menuOpen ? "opacity-100 rotate-0" : "opacity-0 rotate-90"
                }`}
              >
                <X size={20} />
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center transition-all duration-200 ${
                  menuOpen ? "opacity-0 -rotate-90" : "opacity-100 rotate-0"
                }`}
              >
                <Menu size={20} />
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu — animated slide-down */}
      {menuOpen && (
        <div
          className={`md:hidden glass bg-white/90 border-t border-[#d2d2d7]/50 px-4 py-6 flex flex-col gap-1 overflow-hidden transition-all duration-280 ease-out ${
            menuMounted ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-base bg-white font-medium text-[#1d1d1f] py-3 px-2 border-b border-[#f0f0f0] last:border-0 rounded-xl hover:bg-[#f5f5f7] transition-colors"
              style={{ transitionDelay: menuMounted ? `${i * 40}ms` : "0ms" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={closeMenu}
            className="mt-3 w-full text-center py-3 bg-black text-white rounded-full font-medium text-sm hover:bg-gray-800 transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </header>
  );
}
