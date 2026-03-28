"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, AppWindow, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
      // If we scroll back to top, seamlessly reset the menu state
      if (!scrolled) {
        setIsOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    if (isOpen) setIsOpen(false);
  };

  const logoElement = (
    <div className="relative w-6 h-6 flex items-center justify-center text-gray-200 opacity-90">
      <AppWindow className="w-5 h-5" strokeWidth={2} />
    </div>
  );

  const navLinksData = [
    { label: "Manifesto", href: "#1" },
    { label: "Careers", href: "#2" },
    { label: "Discover", href: "#3" },
  ];

  /* 
    Hover effects removed for mobile. 
    Added 'active:' pseudo-classes for immediate touch feedback instead.
  */

  const loginButtonElement = (
    <button className="px-5 py-2 text-xs sm:text-sm border-0 bg-[rgba(31,31,31,0.62)] text-gray-300 rounded-full active:bg-white/10 active:text-white transition-colors duration-200 w-full sm:w-auto font-medium">
      LogIn
    </button>
  );

  const signupButtonElement = (
    <div className="relative w-full sm:w-auto">
      <button className="px-5 py-2 text-xs sm:text-sm font-semibold text-black bg-gradient-to-br from-gray-100 to-gray-300 rounded-full active:scale-95 transition-transform duration-200 w-full sm:w-auto">
        Signup
      </button>
    </div>
  );

  const themeToggleElement = mounted ? (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 text-gray-300 active:text-white transition-colors duration-200 rounded-full bg-white/5 active:scale-95 flex items-center justify-center mx-auto sm:mx-0 w-full sm:w-auto"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  ) : (
    <div className="w-9 h-9" />
  );

  // Desktop links hide and hamburger shows when scrolled
  const showDesktopLinks = !isScrolled;

  const containerClasses = isScrolled
    ? `w-full rounded-none border-none px-4 sm:px-8 py-3 translate-y-0 ${
        isOpen
          ? "bg-[#1f1f1f]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent shadow-none backdrop-blur-none"
      }`
    : `w-[calc(100%-1.5rem)] sm:w-max border-none backdrop-blur-md bg-[#1f1f1f80] ${
        isOpen ? "rounded-[1.5rem]" : "rounded-full"
      } px-4 sm:px-6 py-3 translate-y-4 sm:translate-y-6 shadow-lg`;

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none">
      <header
        className={`pointer-events-auto flex flex-col transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] absolute ${containerClasses}`}
      >
        <div className="flex items-center justify-between w-full h-full">
          {/* Logo */}
          <div className="flex items-center z-20">{logoElement}</div>

          {/* Desktop Links & Auth (Smoothly collapses into the tripple lines on the right) */}
          <div
            className={`hidden sm:flex flex-1 items-center justify-end transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] origin-right ${
              showDesktopLinks 
                ? "opacity-100 scale-100 pointer-events-auto" 
                : "opacity-0 scale-90 pointer-events-none w-0 overflow-hidden"
            }`}
          >
            <div className="flex items-center sm:gap-x-12 pl-8 pr-2">
              <nav className="flex items-center space-x-8 text-sm whitespace-nowrap">
                {navLinksData.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="text-gray-300 active:text-white transition-colors text-sm font-medium"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-3 whitespace-nowrap">
                {themeToggleElement}
                {loginButtonElement}
                {signupButtonElement}
              </div>
            </div>
          </div>

          {/* Hamburger Menu Toggle (Mobile always, Desktop when scrolled) */}
          <button
            className={`flex items-center justify-center w-8 h-8 ml-auto text-gray-300 focus:outline-none active:scale-95 transition-transform z-20 ${!isScrolled ? "sm:hidden" : "sm:flex ml-4"
              }`}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Dropdown Menu Expansion - Works for mobile always, Desktop when scrolled */}
        <div
          className={`flex flex-col items-center w-full transition-all ease-in-out duration-300 overflow-hidden ${isOpen
            ? "max-h-[500px] opacity-100 pt-5 pb-5"
            : "max-h-0 opacity-0 pt-0 pb-0 pointer-events-none"
            }`}
        >
          <nav className="flex flex-col items-center space-y-4 text-base w-full mb-6 relative z-10">
            {navLinksData.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-gray-300 active:text-white transition-colors w-full text-center py-2"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-3 w-full relative z-10">
            {themeToggleElement}
            {loginButtonElement}
            {signupButtonElement}
          </div>
        </div>
      </header>
    </div>
  );
}
