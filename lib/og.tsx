import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

export const ogSize = { width: 1200, height: 630 }

/** Shared Open Graph card used by the site, case studies and journal posts. */
export function renderOgImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0a0a0b',
          backgroundImage:
            'radial-gradient(circle at 85% 0%, rgba(61,220,151,0.16), transparent 45%), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
          color: '#ededef',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#ededef',
              color: '#0a0a0b',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            BB
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#a8a8b0' }}>{site.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#3ddc97' }}>
            {eyebrow}
          </div>
          <div style={{ display: 'flex', fontSize: title.length > 48 ? 60 : 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', fontSize: 28, color: '#a8a8b0', maxWidth: 960, lineHeight: 1.35 }}>{subtitle}</div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#8b8b94' }}>
          <div style={{ display: 'flex' }}>{site.roles.join('  ·  ')}</div>
          <div style={{ display: 'flex' }}>{new URL(site.url).host}</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
