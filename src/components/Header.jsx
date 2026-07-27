import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'FILMS', href: '/films' },
  { label: 'PHOTOGRAPHY', href: '/photography' },
  { label: 'ALBUMS', href: '/albums' },
  { label: 'PRICING', href: '/pricing' },
  // { label: 'COMMERCIAL', href: '/commercial' },
  { label: 'FAQS', href: '/faqs' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className={`${isHome ? 'absolute left-0 right-0 top-0 bg-[rgba(255,255,255,0.9)]' : 'sticky top-0 bg-white'} z-50 shadow-sm`}>
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-6 py-4 lg:px-20">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center justify-center">
          <img src="/logo.png" alt="MW Logo" className="h-12 w-auto object-contain" style={{ mixBlendMode: 'darken' }} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-[13px] font-bold uppercase tracking-widest text-[#333] transition hover:text-[#888]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          {/* Search Icon */}
          <button className="text-[#333] transition hover:text-[#888]">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>
          
          {/* Vertical Divider */}
          <div className="h-6 w-px bg-gray-300"></div>

          {/* Contact Button */}
          <a
            href="#contact"
            className="rounded-full bg-[#222] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#444]"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex flex-col gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-[#ececec] bg-white px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-[#333]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-4">
              <button className="text-[#333]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </button>
              <a
                href="#contact"
                className="inline-block rounded-full bg-[#222] px-6 py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
