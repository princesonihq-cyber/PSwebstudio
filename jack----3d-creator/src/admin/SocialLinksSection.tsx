import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

export const SocialLinksSection: React.FC = () => {
  const { config, addSocialLink, updateSocialLink, deleteSocialLink } = useSite();
  const { socialLinks, primaryColor } = config;

  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const socialPlatforms = [
    'Instagram',
    'YouTube',
    'LinkedIn',
    'GitHub',
    'Behance',
    'Dribbble',
    'Twitter',
    'Email',
    'WhatsApp',
    'Other',
  ];

  const handleAddNew = () => {
    if (newName.trim() && newUrl.trim()) {
      addSocialLink({ name: newName, url: newUrl });
      setNewName('');
      setNewUrl('');
    }
  };

  const handleStartEdit = (link: any) => {
    setEditId(link.id);
    setEditName(link.name);
    setEditUrl(link.url);
  };

  const handleSaveEdit = () => {
    if (editId && editName.trim() && editUrl.trim()) {
      updateSocialLink(editId, { name: editName, url: editUrl });
      setEditId(null);
      setEditName('');
      setEditUrl('');
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setEditName('');
    setEditUrl('');
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold uppercase tracking-wider">Manage Social Links</h3>
          <span
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {socialLinks.length}
          </span>
        </div>

        {/* Existing Links */}
        <div className="space-y-4 mb-8">
          {socialLinks.map((link) => (
            <div
              key={link.id}
              className="flex items-center gap-4 p-4 bg-[#141414] border border-white/10 rounded-xl group hover:border-white/20 transition-colors"
            >
              {editId === link.id ? (
                <>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Platform name"
                    className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                  />
                  <input
                    type="url"
                    value={editUrl}
                    onChange={(e) => setEditUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                  />
                  <button
                    onClick={handleSaveEdit}
                    className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{link.name}</p>
                    <p className="text-xs text-white/50 truncate">{link.url}</p>
                  </div>
                  <button
                    onClick={() => handleStartEdit(link)}
                    className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteSocialLink(link.id)}
                    className="p-2 rounded-lg hover:bg-red-500/20 text-red-400/60 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Add New Link */}
        <div className="p-6 bg-[#141414] border border-dashed border-white/20 rounded-xl">
          <p className="text-xs uppercase tracking-widest text-white/40 mb-4">Add New Link</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-3 text-white text-sm appearance-none cursor-pointer"
            >
              <option value="">Select Platform</option>
              {socialPlatforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
            <input
              type="url"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://..."
              className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-white/30"
            />
            <button
              onClick={handleAddNew}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold uppercase text-xs tracking-wider transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
