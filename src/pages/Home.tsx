import { Link } from 'react-router-dom'
import { brand, products, scenes } from '../data/products'
import { ProductVisual } from '../components/ProductVisual'
import { useReveal } from '../hooks/useReveal'
import './Home.css'

export function Home() {
  const whyRef = useReveal<HTMLDivElement>()
  const featuredRef = useReveal<HTMLDivElement>()
  const scenesRef = useReveal<HTMLDivElement>()
  const featured = products.slice(0, 2)

  return (
    <>
      <section className="hero">
        <div className="hero-visual" aria-hidden="true">
          <ProductVisual tone="board" large className="hero-visual-inner" />
          <div className="hero-visual-shade" />
        </div>
        <div className="hero-content container">
          <p className="hero-brand hero-animate">
            <span className="hero-brand-zh">{brand.name}</span>
            <span className="hero-brand-en">{brand.english}</span>
          </p>
          <h1 className="hero-title hero-animate hero-animate-delay-1">
            {brand.tagline}
          </h1>
          <p className="hero-support hero-animate hero-animate-delay-2">
            {brand.support}
          </p>
          <div className="cta-group hero-animate hero-animate-delay-3">
            <Link to="/products" className="btn btn-primary">
              查看系列
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              询价购买
            </Link>
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="container">
          <div className="why-grid reveal" ref={whyRef}>
            <div>
              <p className="section-label">为什么挂壁</p>
              <h2 className="section-title">桌面腾空，工具归位</h2>
              <p className="section-lead">
                散落的工具拖慢每一个动作。拾序把收纳做到墙上：看得见、够得着、装得下。
              </p>
            </div>
            <ul className="why-points">
              <li>
                <strong>一目了然</strong>
                <span>孔板矩阵让每件工具露出轮廓，少翻找、少误拿。</span>
              </li>
              <li>
                <strong>承重可靠</strong>
                <span>重型钩与挂板经过工坊场景验证，电钻扳手稳稳挂住。</span>
              </li>
              <li>
                <strong>按需扩展</strong>
                <span>模块拼接与滑轨钩位，墙面可以跟着工具库一起长大。</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container reveal" ref={featuredRef}>
          <div className="featured-head">
            <p className="section-label">精选系列</p>
            <h2 className="section-title">从一块板开始</h2>
            <p className="section-lead">两款入门与进阶组合，覆盖大多数工坊与车库需求。</p>
          </div>
          <div className="featured-list">
            {featured.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="featured-item"
              >
                <ProductVisual tone={product.imageTone} />
                <div className="featured-item-copy">
                  <h3>{product.name}</h3>
                  <p>{product.tagline}</p>
                  <span>{product.priceLabel}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="featured-more">
            <Link to="/products" className="btn btn-ghost">
              浏览全部商品
            </Link>
          </div>
        </div>
      </section>

      <section className="section scenes" id="scenes">
        <div className="container reveal" ref={scenesRef}>
          <div className="scenes-head">
            <p className="section-label">使用场景</p>
            <h2 className="section-title">挂在真正用得到的地方</h2>
          </div>
          <div className="scenes-list">
            {scenes.map((scene) => (
              <article key={scene.id} className="scene-item">
                <h3>{scene.title}</h3>
                <p>{scene.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
