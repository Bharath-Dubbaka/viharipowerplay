import React from "react";
import Link from "next/link";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandX,
  IconBrandYoutube,
} from "@tabler/icons-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4 pr-10">
            <Link href="/" className="flex items-center space-x-2">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 200 200"
                  width={40}
                  height={40}
               >
                  <rect width="100%" height="100%" fill="#1E3A8A" rx="20" />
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
               <span className="text-xl font-bold bg-gradient-to-r  from-blue-400 to-amber-400 bg-clip-text text-transparent">
                  Vihari PowerPlay
               </span>
            </Link>
            <p className="text-slate-400 text-sm">
               Highlighting resilience, classical cricket aesthetics, and on-ground relief operations.
            </p>
          </div>

          {/* Core Areas */}
          <div>
            <h3 className="font-semibold text-white mb-4">Focus Areas</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/partners" className="hover:text-amber-400 transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/cricketer" className="hover:text-amber-400 transition-colors">
                  The Journey
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="hover:text-amber-400 transition-colors">
                  Corporate Panels
                </Link>
              </li>
              {/* <li>
                <Link href="/foundation" className="hover:text-amber-400 transition-colors">
                  Relief Work
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/merch" className="hover:text-amber-400 transition-colors">
                  Merch Store
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="font-semibold text-white mb-4">Follow Us</h5>
            <div className="flex space-x-4">
              <Link href="https://x.com/Hanumavihari" target="_blank" rel="noopener noreferrer">
                <IconBrandX className="w-6 h-6 hover:text-amber-400 cursor-pointer transition-colors" />
              </Link>
              <Link href="https://www.facebook.com/HanumavihariOfficial" target="_blank" rel="noopener noreferrer">
                <IconBrandFacebook className="w-6 h-6 hover:text-amber-400 cursor-pointer transition-colors" />
              </Link>
              <Link href="https://www.instagram.com/hanumavihari/" target="_blank" rel="noopener noreferrer">
                <IconBrandInstagram className="w-6 h-6 hover:text-amber-400 cursor-pointer transition-colors" />
              </Link>
              <Link href="https://www.youtube.com/@HanumaViharisPowerPlay" target="_blank" rel="noopener noreferrer">
                <IconBrandYoutube className="w-6 h-6 hover:text-amber-400 cursor-pointer transition-colors" />
              </Link>
            </div>
          </div>
        </div>

        {/* Legal Row */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <p className="text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} Hanuma Vihari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;