import { useState } from "react";
import { CTAButton } from "./CTAButton";

const navLinks = [
  { label: "HOME", href: "#" },
  { label: "GAMES", href: "#", dropdown: ["Fish Table", "Arcade"] },
  { label: "PRODUCT", href: "#" },
  { label: "PLAY", href: "#", dropdown: ["Online", "Offline"] },
  { label: "STORES & DISTRIBUTION", href: "#" },
  { label: "CONTACT US", href: "#" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <header className="w-full flex flex-col bg-[#0b0e13] relative z-50">
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center px-6 py-2 text-xs text-[#797e86]">
        <p className="max-w-3xl">
          An online fish game store, our app provides you a platform where you can
          distribute and make money from the comfort of your home.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Youtube</a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full flex justify-between items-center px-6 py-4 relative">
        {/* Logo */}
        <div className="relative w-[200px] h-[70px]">
          <img
            src="/src/assets/logo.png"
            alt="Milky Way Logo"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 text-white text-sm font-medium">
          {navLinks.map((link) => (
            <div key={link.label} className="relative group">
              <a
                href={link.href}
                className="flex items-center gap-1 hover:text-yellow-300"
              >
                {link.label}
                {link.dropdown && (
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                )}
              </a>

              {link.dropdown && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-[#0b0e13] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  {link.dropdown.map((item) => (
                    <a key={item} href="#" className="block px-4 py-2 hover:bg-gray-800">
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <CTAButton label="JOIN THE MILKY WAY" variant="secondary" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white font-bold tracking-wide btn"
          onClick={() => setMobileOpen(true)}
        >
          <img src="/src/assets/menu-mobile.png" className="hamburger-icon"/>
        </button>

        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#fffa32]" />
      </div>

      {/* ================= MOBILE DIALOG ================= */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
          />

          {/* Dialog */}
          <div className="relative ml-auto w-full max-w-sm h-full bg-[#0b0e13] p-6 flex flex-col gap-6">
            {/* Header */}
            <div className="flex justify-between items-center btn">
              <span className="text-white font-bold">MENU</span>
              <button
                className="text-white text-xl bg-transparent"
                onClick={() => setMobileOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-4 text-white bg-transparent btn">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <button
                    className="w-full flex justify-between items-center py-2 text-left uppercase btn"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === link.label ? null : link.label
                      )
                    }
                  >
                    {link.label}
                    {link.dropdown && (
                      <span>{openDropdown === link.label ? "−" : "+"}</span>
                    )}
                  </button>

                  {/* Mobile Dropdown */}
                  {link.dropdown && openDropdown === link.label && (
                    <div className="ml-4 mt-2 flex flex-col gap-2 text-sm text-gray-300">
                      {link.dropdown.map((item) => (
                        <a key={item} href="#" className="hover:text-white">
                          {item}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA */}
            <div className="mt-auto">
              <CTAButton label="JOIN THE MILKY WAY" variant="secondary" full />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
