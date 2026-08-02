import { Link, NavLink } from 'react-router-dom'
import { brand } from '../data/products'
import './Nav.css'

const links = [
  { to: '/', label: '首页', end: true },
  { to: '/products', label: '商品系列', end: false },
  { to: '/contact', label: '询价购买', end: false },
]

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <Link to="/" className="nav-brand" aria-label={`${brand.name} 首页`}>
          <span className="nav-brand-zh">{brand.name}</span>
          <span className="nav-brand-en">{brand.english}</span>
        </Link>
        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'nav-link is-active' : 'nav-link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/contact" className="btn btn-primary nav-cta">
          询价
        </Link>
      </div>
    </header>
  )
}
