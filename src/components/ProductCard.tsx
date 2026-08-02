import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { ProductVisual } from './ProductVisual'
import './ProductCard.css'

type Props = {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: Props) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="product-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <ProductVisual tone={product.imageTone} className="product-card-media" />
      <div className="product-card-body">
        <div className="product-card-meta">
          <h3>{product.name}</h3>
          <span>{product.priceLabel}</span>
        </div>
        <p>{product.tagline}</p>
        <ul className="product-card-scenes">
          {product.scenes.map((scene) => (
            <li key={scene}>{scene}</li>
          ))}
        </ul>
      </div>
    </Link>
  )
}
