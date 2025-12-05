import React from 'react'
import { iconMap } from '../data/navbarData'
import { ExternalLink } from 'lucide-react'

const MegaMenu = ({ sections = [], visible }) => {
  return (
    <div className={`mega-menu ${visible ? 'visible' : ''}`}>
      <div className="mega-panel">
        {sections.map((section) => {
          const largeGrid = section.items.length > 4
          return (
          <div className={`mega-section ${largeGrid ? 'two-col' : ''}`} key={section.title}>
            <p className="mega-title">{section.title}</p>
            <ul className="mega-grid">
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
                      <span className="mega-label">
                        {item.label}
                        {item.external ? <ExternalLink size={14} /> : null}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )})}
      </div>
    </div>
  )
}

export default MegaMenu

