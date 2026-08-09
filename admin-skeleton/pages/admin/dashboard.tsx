import React, { useEffect, useState } from 'react'

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      const res = await fetch('/api/admin/enquiries', { headers: { 'x-admin-token': process.env.NEXT_PUBLIC_ADMIN_SIGNUP_SECRET || '' } })
      if (res.ok) {
        const j = await res.json()
        setEnquiries(j.data || [])
      }
      setLoading(false)
    }
    load()
  }, [])

  return (
    <main style={{ padding: 24 }}>
      <h1>Admin Dashboard (Skeleton)</h1>
      <p>This dashboard is protected by a simple token in this skeleton. Replace with Supabase Auth server-side validation for production.</p>
      {loading && <div>Loading...</div>}
      <ul>
        {enquiries.map((q) => (
          <li key={q.id} style={{ padding: 8, borderBottom: '1px solid #222' }}>
            <strong>{q.name}</strong> — {q.email} — <em>{q.website_type}</em> — <small>{new Date(q.created_at).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </main>
  )
}
