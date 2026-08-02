import { Link } from 'react-router-dom'
import { brand } from '../data/products'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{brand.name}</p>
          <p className="footer-en">{brand.english}</p>
          <p className="footer-tag">{brand.tagline}</p>
        </div>
        <div className="footer-links">
          <Link to="/products">商品系列</Link>
          <Link to="/contact">询价购买</Link>
          <a href={brand.buyUrl}>外链购买</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} {brand.name}. 墙面有序，工具就位。</p>
      </div>
    </footer>
  )
}
