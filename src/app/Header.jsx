"use client";
import Link from "next/link";
import { useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
      <div className="mx-auto px-4">
        <div className="flex items-center justify-between h-[5.3rem]">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 ml-2 md:ml-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 200"
              width={50}
              height={50}
              style={{ display: "block" }}
            >
              <defs>
                <linearGradient
                  id="hvGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="url(#hvGradient)"
                rx="20"
              />
              <path
                d="M60 60 L60 140 M100 60 L100 140 M60 100 L100 100"
                fill="none"
                stroke="#ffffff"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M115 60 L140 140 L165 60"
                fill="none"
                stroke="#ffffff"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xl md:text-[1.6rem] font-light bg-gradient-to-r from-blue-900 via-blue-600 to-amber-600 bg-clip-text text-transparent">
              Vihari PowerPlay
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              "Corporate",
              "Cricketer",
              "Contact",
              "Merch",
              "Partners",
            ].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-slate-600 hover:text-blue-700 font-medium transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 mr-2 rounded-md focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="w-6 h-6 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-white border-t py-4 px-4 shadow-lg">
          {[
            "Contact",
            "Merch",
            "Partners",
            "Corporate",
            "Cricketer",
            "Podcast",
            "Polls",
          ].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="block py-3 px-4 text-slate-600 hover:text-blue-700 font-medium transition-colors border-b border-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
