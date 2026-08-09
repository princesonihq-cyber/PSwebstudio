import React from 'react'

export default function PricingPage({ packages = null }: any) {
  // For skeleton we show hard-coded suggested packages if API isn't wired.
  const suggested = packages || [
    { id: 'starter', name: 'Starter Landing Page', starting_at: '$299', features: ['One responsive landing page','Contact form','Basic SEO','One revision'] },
    { id: 'business', name: 'Business Website', starting_at: '$699', features: ['4–6 pages','Responsive design','Enquiry form','Basic SEO','Analytics'] },
    { id: 'booking', name: 'Booking / Service Website', starting_at: '$999', features: ['Booking flow','Service pages','Notifications','Content controls'] },
    { id: 'custom', name: 'Custom Website / Web App', starting_at: 'Request a Quote', features: ['Custom scope','Dashboards','Integrations','Advanced features'] },
  ]

  return (
    <main style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <h1>Pricing — Web development packages</h1>
      <p>Starting at prices are indicative; final pricing depends on project scope. For a custom quote, use the contact form.</p>
      <div style={{ display: 'grid', gap: 16 }}>
        {suggested.map((p: any) => (
          <article key={p.id} style={{ padding: 16, borderRadius: 8, background: '#0b0b0b', color: 'white' }}>
            <h2>{p.name}</h2>
            <strong>Starting at {p.starting_at}</strong>
            <ul>
              {p.features.map((f: string, i: number) => <li key={i}>{f}</li>)}
            </ul>
            <a href="/contact" style={{ color: '#fff', textDecoration: 'underline' }}>Get a custom quote</a>
          </article>
        ))}
      </div>

      <section style={{ marginTop: 24 }}>
        <h3>FAQ</h3>
        <h4>Timeline</h4>
        <p>Timelines vary by scope. Small landing pages ~1 week, business sites 2–4 weeks, complex web apps vary.</p>
        <h4>Revisions</h4>
        <p>Starter includes one revision, Business includes two revisions. Additional revisions billed separately.</p>
        <h4>Payment</h4>
        <p>50% deposit to start, remaining on completion or milestones for larger projects.</p>
      </section>
    </main>
  )
}
