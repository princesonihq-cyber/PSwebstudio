import React, { useState } from 'react'

export function HeroHeadingEditor({ value = '', onChange }: any) {
  const [desktopSize, setDesktopSize] = useState('clamp(2rem, 4vw, 3.5rem)')
  const [mobileSize, setMobileSize] = useState('clamp(1.4rem, 5vw, 2rem)')
  const [lineHeight, setLineHeight] = useState(1.05)
  const [letterSpacing, setLetterSpacing] = useState(0)
  const [align, setAlign] = useState<'left'|'center'>('left')

  const previewStyle: React.CSSProperties = {
    fontSize: 'clamp(1.4rem, 4vw, 3rem)',
    lineHeight,
    letterSpacing,
    textAlign: align,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'break-word'
  }

  return (
    <div>
      <label>Hero heading (supports new lines)</label>
      <br />
      <textarea style={{ width: '100%', minHeight: 120 }} value={value} onChange={(e) => onChange(e.target.value)} />

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <div>
          <label>Desktop font-size (CSS)</label>
          <input value={desktopSize} onChange={(e) => setDesktopSize(e.target.value)} />
        </div>
        <div>
          <label>Mobile font-size (CSS)</label>
          <input value={mobileSize} onChange={(e) => setMobileSize(e.target.value)} />
        </div>
        <div>
          <label>Line height</label>
          <input type="number" step="0.01" value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} />
        </div>
        <div>
          <label>Letter spacing (px)</label>
          <input type="number" step="0.1" value={letterSpacing} onChange={(e) => setLetterSpacing(Number(e.target.value))} />
        </div>
        <div>
          <label>Alignment</label>
          <select value={align} onChange={(e) => setAlign(e.target.value as any)}>
            <option value="left">Left</option>
            <option value="center">Center</option>
          </select>
        </div>
      </div>

      <h4 style={{ marginTop: 12 }}>Live preview</h4>
      <div style={{ padding: 16, background: '#060606', borderRadius: 8 }}>
        <div style={{ ...previewStyle }}>{value || 'Your hero heading will appear here. Use new lines to break.'}</div>
      </div>
    </div>
  )
}
