import React, { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu as MenuIcon } from 'lucide-react'
import MegaMenu from './components/MegaMenu'
import MobileMenu from './components/MobileMenu'
import { navbarItems } from './data/navbarData'

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showSolutionsMobile, setShowSolutionsMobile] = useState(false)
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 960)
  const navRef = useRef(null)
  const solutionsData = navbarItems.find((item) => item.menu === 'Solutions')

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 960
      setIsMobile(mobile)
      if (!mobile) {
        setIsMobileMenuOpen(false)
        setShowSolutionsMobile(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (isMobile || !isSolutionsOpen) return
    const handleOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsSolutionsOpen(false)
      }
    }
    document.addEventListener('pointerdown', handleOutside)
    return () => document.removeEventListener('pointerdown', handleOutside)
  }, [isSolutionsOpen, isMobile])

  const toggleSolutionsDesktop = () => setIsSolutionsOpen((prev) => !prev)

  return (
    <div className="page">
      <nav className="navbar" ref={navRef}>
        <div className="nav-left">
          <div className="logo-mark">Logo</div>
          <ul className="nav-links">
            {navbarItems.map((item) =>
              item.menu === 'Solutions' ? (
                <li
                  key={item.menu}
                  className={`nav-item ${isSolutionsOpen ? 'active' : ''}`}
                  onMouseEnter={() => !isMobile && setIsSolutionsOpen(true)}
                  onMouseLeave={() => !isMobile && setIsSolutionsOpen(false)}
                >
                  <button
                    className="nav-button"
                    onClick={() => (isMobile ? setShowSolutionsMobile(true) : toggleSolutionsDesktop())}
                    aria-expanded={isSolutionsOpen}
                  >
                    <span>{item.menu}</span>
                    <ChevronDown className={`chevron ${isSolutionsOpen ? 'open' : ''}`} size={16} />
                  </button>
                  {!isMobile && (
                    <MegaMenu sections={solutionsData.sections} visible={isSolutionsOpen} />
                  )}
                </li>
              ) : (
                <li key={item.menu} className="nav-item">
                  <a className="nav-link" href={item.url}>
                    {item.menu}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="nav-right">
          <a className="nav-link subtle" href="/signin">
            Sign in
          </a>
          <button className="primary-btn">Contact sales</button>
          <button
            className="icon-btn mobile-toggle"
            aria-label="Open menu"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </nav>

      <header className="hero">
        <div className="chip">UI Recreation</div>
        <h1>Stripe-style Solutions mega menu</h1>
        <p>
          Hover over Solutions on desktop or tap the hamburger menu on mobile to explore the
          grouped sections, icons, and CTAs.
        </p>
        <div className="hero-actions">
          <button className="primary-btn large">Start now</button>
          <button className="ghost-btn large">View pricing</button>
        </div>
      </header>

      <MobileMenu
        open={isMobileMenuOpen}
        onClose={() => {
          setIsMobileMenuOpen(false)
          setShowSolutionsMobile(false)
        }}
        navItems={navbarItems}
        showSolutions={showSolutionsMobile}
        onShowSolutions={() => setShowSolutionsMobile(true)}
        onBack={() => setShowSolutionsMobile(false)}
        sections={solutionsData.sections}
      />
    </div>
  )
}

export default App

