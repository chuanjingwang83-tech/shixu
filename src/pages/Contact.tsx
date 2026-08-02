import { brand } from '../data/products'
import './Contact.css'

export function Contact() {
  return (
    <section className="section contact-page">
      <div className="container contact-layout">
        <header className="contact-head">
          <p className="section-label">询价购买</p>
          <h1 className="section-title">把墙面交给拾序</h1>
          <p className="section-lead">
            告诉我们墙面尺寸与常用工具清单，获取组合建议与报价。也可直接通过外链下单。
          </p>
        </header>

        <div className="contact-channels">
          <article className="contact-channel">
            <h2>微信顾问</h2>
            <p>{brand.wechatHint}</p>
            <p className="contact-placeholder">微信号占位：shixu-tools</p>
          </article>
          <article className="contact-channel">
            <h2>外链商城</h2>
            <p>淘宝 / 微店等购买链接，替换 `brand.buyUrl` 即可上线。</p>
            <a href={brand.buyUrl} className="btn btn-primary">
              前往购买
            </a>
          </article>
          <article className="contact-channel">
            <h2>邮件询价</h2>
            <p>适合批量或项目采购，附上墙面照片与尺寸更快报价。</p>
            <a href="mailto:hello@shixu.example" className="btn btn-ghost">
              hello@shixu.example
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
