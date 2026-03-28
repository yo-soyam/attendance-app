"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion"
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()

  // Continuous, fluid transitions based on scroll position
  const rawWidth = useTransform(scrollY, [0, 80], ["600px", "100%"])
  const rawPadding = useTransform(scrollY, [0, 80], ["1.25rem", "2.5rem"])
  const rawRadius = useTransform(scrollY, [0, 80], ["9999px", "0px"])
  const rawBgOpacity = useTransform(scrollY, [0, 80], [0.95, 0])
  
  // Use springs for that 'butter-smooth' premium feel
  const width = useSpring(rawWidth, { stiffness: 220, damping: 30, mass: 1 })
  const paddingLeft = useSpring(rawPadding, { stiffness: 220, damping: 30 })
  const paddingRight = useSpring(rawPadding, { stiffness: 220, damping: 30 })
  const borderRadius = useSpring(rawRadius, { stiffness: 220, damping: 30 })

  // Use a derived state for content visibility (threshold-based)
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 40)
      if (latest < 10) setIsOpen(false)
    })
    return () => unsubscribe()
  }, [scrollY])

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  const navLinks = ["Home", "Pricing", "Docs", "Projects"]

  const themeToggle = mounted ? (
    <motion.button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 text-gray-400 hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-100 transition-colors"
      whileTap={{ scale: 0.95 }}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </motion.button>
  ) : null

  return (
    <div className="fixed top-0 left-0 w-full z-[100] flex justify-center pointer-events-none pt-4 sm:pt-6 h-20">
      <motion.div
        style={{
          // Use the mapped, smoothed variants for the container shell
          width: isOpen ? "100%" : width,
          maxWidth: isOpen ? "100%" : (isScrolled ? "100%" : "95vw"),
          paddingLeft: isOpen ? "2.5rem" : paddingLeft,
          paddingRight: isOpen ? "2.5rem" : paddingRight,
          borderRadius: isOpen ? "0px" : borderRadius,
          backgroundColor: isOpen 
            ? (theme === "dark" ? "rgba(0, 0, 0, 0.95)" : "rgba(255, 255, 255, 0.98)")
            : (isScrolled ? "rgba(255, 255, 255, 0)" : (theme === "dark" ? "rgba(0, 0, 0, 0.85)" : "rgba(255, 255, 255, 0.95)")),
          boxShadow: (isScrolled && !isOpen) ? "none" : "0 10px 40px -10px rgba(0, 0, 0, 0.3)",
          backdropFilter: (isScrolled && !isOpen) ? "blur(0px)" : "blur(20px)",
        }}
        className="pointer-events-auto flex items-center h-14 relative z-[101] overflow-hidden"
      >
        {/* LEFT COLUMN: Logo Section - Tracked by layout for fluid sliding */}
        <div className="flex-1 flex justify-start items-center overflow-hidden pl-4">
          <motion.div layout className="flex items-center shrink-0">
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden rounded-lg mr-3">
              <img 
                src="/logo.png" 
                alt="Present Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <motion.span layout className="text-[17px] font-black tracking-tighter text-black dark:text-white pb-0.5 whitespace-nowrap">
              Present
            </motion.span>
          </motion.div>
        </div>

        {/* CENTER COLUMN: Links & Join Now Row 
            Perfectly centered layout using flex-none within balanced side columns
        */}
        <div className="flex-none flex justify-center items-center h-full">
          <motion.div 
            layout
            initial={false}
            animate={{ 
              opacity: (!isScrolled || isOpen) ? 1 : 0,
              width: (!isScrolled || isOpen) ? "auto" : 0,
              scale: (!isScrolled || isOpen) ? 1 : 0.9,
              pointerEvents: (!isScrolled || isOpen) ? "auto" : "none",
            }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            className="flex items-center h-full px-4"
          >
            <div className="flex items-center gap-x-8 h-full">
              <nav className="flex items-center gap-x-8">
                {navLinks.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-[13px] tracking-tight font-black text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    {item}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-x-4 shrink-0">
                {themeToggle}
                <a
                  href="#"
                  className="px-6 py-2 text-[13px] font-black text-white bg-black dark:bg-white dark:text-black rounded-full hover:scale-[1.02] transition-transform whitespace-nowrap shadow-md"
                >
                  Join Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Toggle Section - Balanced with Logo for perfect centering */}
        <div className="flex-1 flex justify-end items-center overflow-hidden pr-4">
          <motion.div layout className="flex items-center shrink-0">
            <AnimatePresence mode="wait">
              {!isOpen && isScrolled ? (
                <motion.div
                  key="menu-toggle"
                  initial={{ scale: 0, opacity: 0, x: 20 }}
                  animate={{ scale: 1, opacity: 1, x: 0 }}
                  exit={{ scale: 0, opacity: 0, x: 20 }}
                  className="flex items-center gap-x-4"
                >
                  <div className="hidden sm:block">{themeToggle}</div>
                  <button
                    onClick={toggleMenu}
                    className="p-2 text-gray-900 dark:text-gray-100 active:scale-95 transition-transform"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                </motion.div>
              ) : isOpen ? (
                <motion.button
                  key="close-toggle"
                  initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
                  onClick={closeMenu}
                  className="p-2 text-gray-900 dark:text-gray-100 active:scale-95 transition-transform"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              ) : (
                /* Symmetrical Invisible Clone to force Middle into absolute center */
                <div key="spacer" className="flex items-center invisible pointer-events-none select-none h-8">
                  <div className="w-8 h-8 mr-3" />
                  <span className="text-[17px] font-black tracking-tighter pb-0.5 whitespace-nowrap">
                    Present
                  </span>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export { Navbar1 }

