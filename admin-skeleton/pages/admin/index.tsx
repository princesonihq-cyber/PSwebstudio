import React from 'react'

export default function AdminLogin() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Admin login (skeleton)</h1>
      <p>For production, hook this to Supabase Auth (email + password). This skeleton intentionally keeps the UI minimal.</p>
      <p>Visit the Supabase dashboard to create an admin user, then use the ADMIN_SIGNUP_SECRET or proper server-side checks to protect API routes.</p>
    </main>
  )
}
