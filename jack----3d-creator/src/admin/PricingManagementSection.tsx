import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { PricingPackage } from '../types';
import { Plus, Trash2, Edit2, Save, X, Star } from 'lucide-react';

export const PricingManagementSection: React.FC = () => {
  const { config, addPricingPackage, updatePricingPackage, deletePricingPackage } = useSite();
  const { pricing = [], primaryColor } = config;

  const [editId, setEditId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<PricingPackage>>({});

  const [newData, setNewData] = useState<Partial<PricingPackage>>({
    name: '',
    startingPrice: 0,
    description: '',
    features: [],
  });

  const [newFeature, setNewFeature] = useState('');

  const handleAddNew = () => {
    if (newData.name?.trim()) {
      addPricingPackage({
        name: newData.name,
        startingPrice: newData.startingPrice || 0,
        description: newData.description || '',
        features: newData.features || [],
        isPopular: false,
      } as Omit<PricingPackage, 'id'>);
      setNewData({ name: '', startingPrice: 0, description: '', features: [] });
    }
  };

  const handleStartEdit = (pkg: PricingPackage) => {
    setEditId(pkg.id);
    setEditData({ ...pkg });
  };

  const handleSaveEdit = () => {
    if (editId && editData.name?.trim()) {
      updatePricingPackage(editId, editData);
      setEditId(null);
      setEditData({});
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setEditData({});
  };

  const addFeatureToEdit = (feature: string) => {
    if (feature.trim()) {
      setEditData((prev) => ({
        ...prev,
        features: [...(prev.features || []), feature],
      }));
    }
  };

  const removeFeatureFromEdit = (index: number) => {
    setEditData((prev) => ({
      ...prev,
      features: prev.features?.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold uppercase tracking-wider">Pricing Packages</h3>
          <span
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {pricing.length}
          </span>
        </div>

        {/* Existing Packages */}
        <div className="space-y-6 mb-8">
          {pricing.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-6 border rounded-xl ${
                editId === pkg.id
                  ? 'bg-[#141414] border-white/20'
                  : `bg-[#0F0F0F] border-white/10 hover:border-white/20`
              } transition-colors`}
            >
              {editId === pkg.id ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      value={editData.name || ''}
                      onChange={(e) => setEditData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Package name"
                      className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-2 text-white text-sm"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={editData.startingPrice || 0}
                        onChange={(e) =>
                          setEditData((prev) => ({ ...prev, startingPrice: parseInt(e.target.value) }))
                        }
                        placeholder="Price"
                        className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-2 text-white text-sm"
                      />
                      <label className="flex items-center gap-2 px-4 py-2 bg-[#0C0C0C] border border-white/10 rounded-lg cursor-pointer hover:bg-white/5">
                        <Star
                          className="w-4 h-4"
                          fill={editData.isPopular ? primaryColor : 'none'}
                          color={editData.isPopular ? primaryColor : '#D7E2EA'}
                        />
                        <input
                          type="checkbox"
                          checked={editData.isPopular || false}
                          onChange={(e) =>
                            setEditData((prev) => ({ ...prev, isPopular: e.target.checked }))
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={editData.description || ''}
                    onChange={(e) => setEditData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Description"
                    className="w-full bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-2 text-white text-sm mb-4"
                  />

                  <div className="mb-4">
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-2">Features</p>
                    <div className="space-y-2 mb-3">
                      {editData.features?.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 p-2 bg-[#080808] border border-white/5 rounded-lg"
                        >
                          <span className="text-sm">{feature}</span>
                          <button
                            onClick={() => removeFeatureFromEdit(idx)}
                            className="p-1 hover:bg-red-500/20 text-red-400 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add feature..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addFeatureToEdit((e.target as HTMLInputElement).value);
                            (e.target as HTMLInputElement).value = '';
                          }
                        }}
                        className="flex-1 bg-[#0C0C0C] border border-white/10 rounded-lg px-3 py-2 text-white text-sm"
                      />
                      <button
                        onClick={(e) => {
                          const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement;
                          addFeatureToEdit(input.value);
                          input.value = '';
                        }}
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold uppercase"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEdit}
                      className="flex-1 px-4 py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400 font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold">{pkg.name}</h4>
                        {pkg.isPopular && (
                          <span
                            className="px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                            style={{ backgroundColor: primaryColor }}
                          >
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-white/60">{pkg.description}</p>
                    </div>
                    <span className="text-2xl font-black">${pkg.startingPrice}</span>
                  </div>

                  <p className="text-xs text-white/50 mb-3">
                    {pkg.features?.length || 0} features included
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStartEdit(pkg)}
                      className="flex-1 px-4 py-2 rounded-lg hover:bg-white/10 text-white font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => deletePricingPackage(pkg.id)}
                      className="px-4 py-2 rounded-lg hover:bg-red-500/20 text-red-400 font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Add New Package */}
        <div className="p-6 bg-[#141414] border border-dashed border-white/20 rounded-xl">
          <p className="text-xs uppercase tracking-widest text-white/40 mb-4">Add New Package</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={newData.name || ''}
              onChange={(e) => setNewData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Package name"
              className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-3 text-white text-sm"
            />
            <input
              type="number"
              value={newData.startingPrice || 0}
              onChange={(e) => setNewData((prev) => ({ ...prev, startingPrice: parseInt(e.target.value) }))}
              placeholder="Starting price"
              className="bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-3 text-white text-sm"
            />
          </div>
          <input
            type="text"
            value={newData.description || ''}
            onChange={(e) => setNewData((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Description"
            className="w-full bg-[#0C0C0C] border border-white/10 rounded-lg px-4 py-3 text-white text-sm mb-4"
          />
          <button
            onClick={handleAddNew}
            className="w-full px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold uppercase text-xs tracking-wider transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Package
          </button>
        </div>
      </div>
    </div>
  );
};
