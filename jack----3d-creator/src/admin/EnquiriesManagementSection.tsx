import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, Phone, Globe, Calendar, User, DollarSign, MessageSquare } from 'lucide-react';

interface Enquiry {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  company?: string;
  phone?: string;
  country?: string;
  website_type: string[];
  budget: string;
  launch_date?: string;
  project_description: string;
  existing_website?: string;
  preferred_contact: string;
  status: 'new' | 'contacted' | 'qualified' | 'won' | 'closed';
}

export const EnquiriesManagementSection: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    fetchEnquiries();
    const interval = setInterval(fetchEnquiries, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchEnquiries = async () => {
    try {
      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setEnquiries(data || []);
    } catch (err) {
      console.error('Failed to fetch enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('enquiries')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: newStatus as any } : e))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;

    try {
      const { error } = await supabase.from('enquiries').delete().eq('id', id);

      if (error) throw error;
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setSelectedId(null);
    } catch (err) {
      console.error('Failed to delete enquiry:', err);
    }
  };

  const filtered =
    filterStatus === 'all'
      ? enquiries
      : enquiries.filter((e) => e.status === filterStatus);

  const selected = enquiries.find((e) => e.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold uppercase tracking-wider">Project Enquiries</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-white/60">Total:</span>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#B600A8]">
            {enquiries.length}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'new', 'contacted', 'qualified', 'won', 'closed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg uppercase text-xs font-semibold tracking-wider transition-all ${
              filterStatus === status
                ? 'bg-[#B600A8] text-white'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All' : status}
            {status !== 'all' && (
              <span className="ml-2 text-[10px]">
                ({enquiries.filter((e) => e.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-white/50">Loading enquiries...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-white/50">No enquiries found</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List */}
          <div className="lg:col-span-1 space-y-3 max-h-[600px] overflow-y-auto">
            {filtered.map((enquiry) => (
              <button
                key={enquiry.id}
                onClick={() => setSelectedId(enquiry.id)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedId === enquiry.id
                    ? 'bg-[#B600A8]/20 border-[#B600A8]'
                    : 'bg-[#141414] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-semibold text-sm">{enquiry.full_name}</p>
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      enquiry.status === 'new'
                        ? 'bg-blue-500/20 text-blue-300'
                        : enquiry.status === 'contacted'
                        ? 'bg-yellow-500/20 text-yellow-300'
                        : enquiry.status === 'qualified'
                        ? 'bg-purple-500/20 text-purple-300'
                        : enquiry.status === 'won'
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-gray-500/20 text-gray-300'
                    }`}
                  >
                    {enquiry.status}
                  </span>
                </div>
                <p className="text-xs text-white/60 truncate mb-1">{enquiry.email}</p>
                <p className="text-xs text-white/40">
                  {new Date(enquiry.created_at).toLocaleDateString()}
                </p>
              </button>
            ))}
          </div>

          {/* Detail */}
          {selected && (
            <div className="lg:col-span-2 p-6 bg-[#141414] border border-white/10 rounded-xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h4 className="text-xl font-bold mb-2">{selected.full_name}</h4>
                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={`mailto:${selected.email}`}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs text-white/80 hover:text-white transition-colors"
                    >
                      <Mail className="w-3 h-3" />
                      Email
                    </a>
                    {selected.phone && (
                      <a
                        href={`tel:${selected.phone}`}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs text-white/80 hover:text-white transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        Call
                      </a>
                    )}
                  </div>
                </div>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-2 text-white text-sm appearance-none cursor-pointer"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="won">Won</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="space-y-4 mb-6">
                {selected.company && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Company</p>
                    <p className="text-sm">{selected.company}</p>
                  </div>
                )}

                {selected.country && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Country</p>
                    <p className="text-sm">{selected.country}</p>
                  </div>
                )}

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Website Type</p>
                  <div className="flex gap-2 flex-wrap">
                    {selected.website_type.map((type) => (
                      <span key={type} className="px-2 py-1 bg-white/10 rounded text-xs">
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Budget</p>
                  <p className="text-sm">{selected.budget}</p>
                </div>

                {selected.launch_date && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Target Launch Date</p>
                    <p className="text-sm">
                      {new Date(selected.launch_date).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {selected.existing_website && (
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Existing Website</p>
                    <a
                      href={selected.existing_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#B600A8] hover:text-[#B600A8]/80 truncate flex items-center gap-2"
                    >
                      <Globe className="w-3 h-3" />
                      {selected.existing_website}
                    </a>
                  </div>
                )}

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Preferred Contact</p>
                  <p className="text-sm capitalize">{selected.preferred_contact}</p>
                </div>
              </div>

              <div className="bg-[#0C0C0C] p-4 rounded-lg mb-6">
                <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Project Description</p>
                <p className="text-sm whitespace-pre-wrap break-words text-white/80">
                  {selected.project_description}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() =>
                    window.open(`mailto:${selected.email}?subject=Re: Your Project Enquiry`)
                  }
                  className="flex-1 px-4 py-2 rounded-lg bg-[#B600A8]/20 hover:bg-[#B600A8]/30 text-[#B600A8] font-semibold uppercase text-xs tracking-wider transition-colors"
                >
                  Reply
                </button>
                <button
                  onClick={() => deleteEnquiry(selected.id)}
                  className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold uppercase text-xs tracking-wider transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
