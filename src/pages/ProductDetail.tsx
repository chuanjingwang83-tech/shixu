import { Link, useParams } from 'react-router-dom'
import { brand, getProduct } from '../data/products'
import { ProductVisual } from '../components/ProductVisual'
import './ProductDetail.css'

export function ProductDetail() {
  const { id } = useParams()
  const product = id ? getProduct(id) : undefined

  if (!product) {
    return (
      <section className="section product-detail">
        <div className="container">
          <h1 className="section-title">未找到该商品</h1>
          <p className="section-lead">请返回系列页重新选择。</p>
          <Link to="/products" className="btn btn-ghost" style={{ marginTop: '1.5rem' }}>
            返回系列
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section product-detail">
      <div className="container">
        <Link to="/products" className="detail-back">
          ← 全部商品
        </Link>
        <div className="detail-grid">
          <ProductVisual tone={product.imageTone} className="detail-media" />
          <div className="detail-copy">
            <p className="section-label">{product.scenes.join(' · ')}</p>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-tagline">{product.tagline}</p>
            <p className="detail-price">{product.priceLabel}</p>
            <p className="detail-desc">{product.description}</p>
            <div className="cta-group">
              <Link to="/contact" className="btn btn-primary">
                询价购买
              </Link>
              <a href={brand.buyUrl} className="btn btn-ghost">
                外链购买
              </a>
            </div>
          </div>
        </div>

        <div className="detail-panels">
          <div>
            <h2>卖点</h2>
            <ul>
              {product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>规格</h2>
            <ul>
              {product.specs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
