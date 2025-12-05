import React from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { iconMap } from '../data/navbarData'

const MobileMenu = ({
  open,
  onClose,
  navItems,
  showSolutions,
  onShowSolutions,
  onBack,
  sections,
}) => {
  return (
    <div className={`mobile-menu ${open ? 'open' : ''}`}>
      <div className="mobile-header">
        <span className="logo-mark">stripe</span>
        <button aria-label="Close menu" className="icon-btn" onClick={onClose}>
          <X size={22} />
        </button>
      </div>

      <div className="mobile-body">
        {!showSolutions ? (
          <ul className="mobile-list">
            {navItems.map((item) =>
              item.menu === 'Solutions' ? (
                <li key={item.menu}>
                  <button className="mobile-link" onClick={onShowSolutions}>
                    <span>{item.menu}</span>
                    <ChevronRight size={18} />
                  </button>
                </li>
              ) : (
                <li key={item.menu}>
                  <a className="mobile-link" href={item.url}>
                    {item.menu}
                  </a>
                </li>
              )
            )}
            <li>
              <a className="mobile-link subtle" href="/signin">
                Sign in
              </a>
            </li>
          </ul>
        ) : (
          <div className="mobile-solutions">
            <button className="back-btn" onClick={onBack}>
              <ChevronLeft size={18} />
              Back
            </button>
            <div className="mobile-sections">
              {sections.map((section) => (
                <div className="mobile-section" key={section.title}>
                  <p className="mega-title">{section.title}</p>
                  <ul className="mobile-grid">
                    {section.items.map((item) => {
                      const Icon = iconMap[item.icon]
                      return (
                        <li key={item.label}>
                          <a
                            href={item.url}
                            className="mega-link"
                            target={item.external ? '_blank' : '_self'}
                            rel={item.external ? 'noreferrer' : undefined}
                          >
                            <span className="mega-icon">{Icon ? <Icon size={18} /> : null}</span>
                            <span className="mega-label">{item.label}</span>
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mobile-cta">
              <button className="primary-btn">Start now</button>
              <button className="ghost-btn">Contact sales</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MobileMenu

