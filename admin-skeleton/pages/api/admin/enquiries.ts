import { NextApiRequest, NextApiResponse } from 'next'
import { createServerSupabaseClient } from '../../../lib/supabaseClient'

// Simple admin-protected endpoint. For production, replace with Supabase Auth server-side checks.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const adminToken = process.env.ADMIN_SIGNUP_SECRET
  const authHeader = req.headers['x-admin-token']
  if (!adminToken || authHeader !== adminToken) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  if (req.method === 'GET') {
    try {
      const supabase = createServerSupabaseClient()
      const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false }).limit(100)
      if (error) throw error
      return res.status(200).json({ data })
    } catch (err: any) {
      console.error(err)
      return res.status(500).json({ error: 'Server error' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
