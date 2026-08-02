import { useId } from 'react'
import type { Product } from '../data/products'
import './ProductVisual.css'

type Props = {
  tone: Product['imageTone']
  className?: string
  large?: boolean
}

/** Local SVG product visuals — swap for real photos via image path later. */
export function ProductVisual({ tone, className = '', large }: Props) {
  const uid = useId().replace(/:/g, '')
  const metalId = `metal-${uid}`
  const holesId = `holes-${uid}`

  return (
    <div
      className={`product-visual tone-${tone} ${large ? 'is-large' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 400" className="product-visual-svg">
        <defs>
          <linearGradient id={metalId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a342c" />
            <stop offset="50%" stopColor="#2a2620" />
            <stop offset="100%" stopColor="#1a1814" />
          </linearGradient>
          <pattern id={holesId} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="3.2" fill="#0e0d0b" opacity="0.85" />
            <circle cx="14" cy="14" r="1.4" fill="#4a4338" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill={`url(#${metalId})`} />
        {tone === 'board' || tone === 'kit' ? (
          <>
            <rect x="72" y="48" width="496" height="304" rx="4" fill="#24211c" stroke="#c9a57a" strokeOpacity="0.35" />
            <rect x="88" y="64" width="464" height="272" fill={`url(#${holesId})`} />
            {tone === 'kit' && (
              <>
                <path d="M160 120 v90" stroke="#c45a2c" strokeWidth="6" strokeLinecap="round" />
                <path d="M148 120 h24" stroke="#c45a2c" strokeWidth="8" strokeLinecap="round" />
                <path d="M240 110 v110" stroke="#a8845a" strokeWidth="5" strokeLinecap="round" />
                <path d="M228 110 h24" stroke="#a8845a" strokeWidth="7" strokeLinecap="round" />
                <path d="M320 130 v70" stroke="#6e675c" strokeWidth="4" strokeLinecap="round" />
                <circle cx="320" cy="128" r="10" fill="none" stroke="#6e675c" strokeWidth="4" />
              </>
            )}
          </>
        ) : null}
        {tone === 'hooks' ? (
          <>
            <rect x="80" y="70" width="480" height="36" rx="2" fill="#2a2620" />
            {[0, 1, 2, 3, 4].map((i) => {
              const x = 140 + i * 90
              return (
                <g key={i}>
                  <path
                    d={`M${x} 106 v95 c0 18 18 28 18 28`}
                    fill="none"
                    stroke={i % 2 === 0 ? '#c45a2c' : '#c9a57a'}
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <circle cx={x} cy="106" r="7" fill="#f2ebe0" opacity="0.35" />
                </g>
              )
            })}
          </>
        ) : null}
        {tone === 'rail' ? (
          <>
            <rect x="300" y="40" width="40" height="320" rx="4" fill="#2a2620" stroke="#c9a57a" strokeOpacity="0.4" />
            {[0, 1, 2, 3].map((i) => {
              const y = 90 + i * 70
              return (
                <g key={i}>
                  <rect x="292" y={y} width="56" height="12" rx="2" fill="#c45a2c" />
                  <path
                    d={`M348 ${y + 6} h70 v40`}
                    fill="none"
                    stroke="#a8845a"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>
              )
            })}
          </>
        ) : null}
      </svg>
    </div>
  )
}
