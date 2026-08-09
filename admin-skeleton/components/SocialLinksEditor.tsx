import React from 'react'

export function SocialLinksEditor({ links = [], onChange }: any) {
  return (
    <div>
      <h3>Social links (skeleton)</h3>
      <p>Add, edit and reorder social links. Choose icons for common platforms.</p>
      {links.map((l: any, idx: number) => (
        <div key={l.id || idx} style={{ padding: 8, borderBottom: '1px solid #222' }}>
          <input defaultValue={l.platform} onBlur={(e) => { const next = [...links]; next[idx].platform = e.target.value; onChange(next) }} />
          <input defaultValue={l.url} onBlur={(e) => { const next = [...links]; next[idx].url = e.target.value; onChange(next) }} />
          <label>
            Enabled <input type="checkbox" defaultChecked={l.enabled} onChange={(e) => { const next = [...links]; next[idx].enabled = e.target.checked; onChange(next) }} />
          </label>
        </div>
      ))}
    </div>
  )
}
