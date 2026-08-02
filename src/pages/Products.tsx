import { products } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import './Products.css'

export function Products() {
  return (
    <section className="section products-page">
      <div className="container">
        <header className="products-head">
          <p className="section-label">商品系列</p>
          <h1 className="section-title">挂具全线</h1>
          <p className="section-lead">
            挂板、钩组、窄轨与入门套装，按场景组合，按墙面扩展。
          </p>
        </header>
        <div className="products-list">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
