import React from 'react'

export function PricingEditor({ packages = [], onChange }: any) {
  return (
    <div>
      <h3>Pricing editor (skeleton)</h3>
      <p>Edit package name, price, features and mark "Popular".</p>
      {packages.map((p: any, idx: number) => (
        <div key={p.id || idx} style={{ padding: 8, borderBottom: '1px solid #222' }}>
          <input defaultValue={p.name} onBlur={(e) => { const next = [...packages]; next[idx].name = e.target.value; onChange(next) }} />
          <input defaultValue={p.starting_at} onBlur={(e) => { const next = [...packages]; next[idx].starting_at = e.target.value; onChange(next) }} />
          <label>
            Popular
            <input type="checkbox" defaultChecked={p.popular} onChange={(e) => { const next = [...packages]; next[idx].popular = e.target.checked; onChange(next) }} />
          </label>
        </div>
      ))}
    </div>
  )
}
