import React, { useState } from 'react'

const defaultForm = {
  name: '',
  email: '',
  company: '',
  phone: '',
  country_timezone: '',
  website_type: '',
  estimated_budget: '',
  target_launch_date: '',
  details: '',
  existing_website: '',
  preferred_contact_method: 'Email',
  consent: false,
}

export default function ContactPage() {
  const [form, setForm] = useState(defaultForm)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function handleChange(e: any) {
    const { name, value, type, checked } = e.target
    setForm((s) => ({ ...s, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e: any) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(null)

    // Basic validation
    if (!form.name || !form.email || !form.website_type || !form.consent) {
      setError('Please fill name, email, website type and accept consent.')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSuccess("Thanks — I’ll review your project and reply within 1–2 business days.")
        setForm(defaultForm)
      } else {
        const data = await res.json()
        setError(data?.error || 'Server error')
      }
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ padding: 24, maxWidth: 820, margin: '0 auto' }}>
      <h1>Start a Project — Get a Quote</h1>
      <p>Please fill out the form and I’ll get back within 1–2 business days.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Full name *
          <br />
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <br />
        <label>
          Email address *
          <br />
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </label>
        <br />
        <label>
          Company or brand
          <br />
          <input name="company" value={form.company} onChange={handleChange} />
        </label>
        <br />
        <label>
          WhatsApp or phone
          <br />
          <input name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <br />
        <label>
          Country / timezone
          <br />
          <input name="country_timezone" value={form.country_timezone} onChange={handleChange} placeholder="e.g. Kenya (GMT+3)" />
        </label>
        <br />
        <label>
          Website type *
          <br />
          <select name="website_type" value={form.website_type} onChange={handleChange}>
            <option value="">Select</option>
            <option>Personal portfolio</option>
            <option>Business/company website</option>
            <option>Dental/healthcare clinic website</option>
            <option>Restaurant/café website</option>
            <option>E-commerce store</option>
            <option>Booking/appointment website</option>
            <option>Real-estate website</option>
            <option>SaaS/web application</option>
            <option>Other/custom project</option>
          </select>
        </label>
        <br />
        <label>
          Estimated budget
          <br />
          <select name="estimated_budget" value={form.estimated_budget} onChange={handleChange}>
            <option value="">Select</option>
            <option>Under $300</option>
            <option>$300–$700</option>
            <option>$700–$1,500</option>
            <option>$1,500–$3,000</option>
            <option>$3,000+</option>
            <option>Not sure — I need guidance</option>
          </select>
        </label>
        <br />
        <label>
          Target launch date
          <br />
          <input name="target_launch_date" value={form.target_launch_date} onChange={handleChange} placeholder="YYYY-MM-DD or rough date" />
        </label>
        <br />
        <label>
          Project details / message
          <br />
          <textarea name="details" value={form.details} onChange={handleChange} rows={6} />
        </label>
        <br />
        <label>
          Existing website URL
          <br />
          <input name="existing_website" value={form.existing_website} onChange={handleChange} />
        </label>
        <br />
        <label>
          Preferred contact method
          <br />
          <select name="preferred_contact_method" value={form.preferred_contact_method} onChange={handleChange}>
            <option>Email</option>
            <option>WhatsApp</option>
            <option>Video call</option>
          </select>
        </label>
        <br />
        <label>
          <input name="consent" type="checkbox" checked={form.consent} onChange={handleChange} /> I agree to be contacted about this enquiry.
        </label>
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send enquiry'}
        </button>
      </form>

      {success && <div style={{ marginTop: 12, color: 'green' }}>{success}</div>}
      {error && <div style={{ marginTop: 12, color: 'red' }}>{error}</div>}
    </main>
  )
}
