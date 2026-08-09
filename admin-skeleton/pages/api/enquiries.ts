import { NextApiRequest, NextApiResponse } from 'next'
import { createServerSupabaseClient } from '../../lib/supabaseClient'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const body = req.body
  // Basic server-side validation
  if (!body?.name || !body?.email || !body?.website_type || body?.consent !== true) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  try {
    const supabase = createServerSupabaseClient()

    // Rate-limit: check recent submissions from this IP in last 10 minutes
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || ''

    const { data: recent } = await supabase
      .from('enquiries')
      .select('id')
      .eq('ip_address', ip)
      .gt('created_at', new Date(Date.now() - 10 * 60 * 1000).toISOString())
      .limit(5)

    if (recent && (recent as any).length >= 5) {
      return res.status(429).json({ error: 'Rate limit exceeded' })
    }

    const insert = {
      name: body.name,
      email: body.email,
      company: body.company || null,
      phone: body.phone || null,
      country_timezone: body.country_timezone || null,
      website_type: body.website_type,
      estimated_budget: body.estimated_budget || null,
      target_launch_date: body.target_launch_date || null,
      details: body.details || null,
      existing_website: body.existing_website || null,
      preferred_contact_method: body.preferred_contact_method || null,
      consent: body.consent === true,
      status: 'New',
      ip_address: ip as string,
    }

    const { error } = await supabase.from('enquiries').insert([insert])
    if (error) throw error

    return res.status(200).json({ ok: true })
  } catch (err: any) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}
