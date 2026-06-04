"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "iPhones", href: "/products?category=iphone" },
    { label: "Android", href: "/products?category=android" },
    { label: "Refurbished", href: "/products?category=refurbished" },
    { label: "Accessories", href: "/products?category=accessories" },
  ];

  return (
    <header
      className={`fixed  border z-50 transition-all duration-500 ${
        scrolled
          ? "glass top-2 left-2 rounded-full right-2 border-[#d2d2d7]/50 shadow-sm"
          : "left-0 top-0 right-0 bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            alt="Logo"
            className="rounded-full w-8 h-8  bg-transparent flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300"
            width={1000}
            height={1000}
            src="/logo.png"
          />
          <span className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight hidden sm:block">
            iPhone Hub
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
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-[#f5f5f7] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-[#d2d2d7]/50 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-[#1d1d1f] py-2 border-b border-[#f0f0f0] last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => setMenuOpen(false)}
            className="mt-2 w-full text-center py-3 bg-black text-white rounded-full font-medium text-sm"
          >
            Browse All Products
          </Link>
        </div>
      )}
    </header>
  );
}
