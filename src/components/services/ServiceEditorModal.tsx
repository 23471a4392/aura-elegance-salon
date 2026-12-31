import React, { useState } from 'react';
import { ServiceItemDetailed, CoreServiceCategory } from '../../types/service';
import { SERVICE_CATEGORIES_METADATA } from '../../data/servicesData';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';

export interface ServiceEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  service?: ServiceItemDetailed | null;
  onSave: (savedService: ServiceItemDetailed) => void;
}

export const ServiceEditorModal: React.FC<ServiceEditorModalProps> = ({
  isOpen,
  onClose,
  service,
  onSave,
}) => {
  if (!isOpen) return null;

  const isEditing = !!service;

  const [name, setName] = useState(service?.name || '');
  const [code, setCode] = useState(service?.code || `SRV-${Date.now().toString().slice(-4)}`);
  const [category, setCategory] = useState<CoreServiceCategory>(service?.category || 'haircuts');
  const [basePrice, setBasePrice] = useState<number>(service?.basePriceINR || 1500);
  const [baseDuration, setBaseDuration] = useState<number>(service?.baseDurationMinutes || 45);
  const [shortDesc, setShortDesc] = useState(service?.shortDescription || '');
  const [longDesc, setLongDesc] = useState(service?.longDescription || '');
  const [targetGender, setTargetGender] = useState<'Female' | 'Male' | 'Unisex'>(service?.targetGender || 'Female');
  const [requiresPatchTest, setRequiresPatchTest] = useState<boolean>(service?.requiresPatchTest || false);
  const [imageUrl, setImageUrl] = useState(service?.imageUrl || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80');

  const categoryOptions = SERVICE_CATEGORIES_METADATA.map((c) => ({
    value: c.id,
    label: c.displayName,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedCategoryMeta = SERVICE_CATEGORIES_METADATA.find((c) => c.id === category);

    const saved: ServiceItemDetailed = {
      id: service?.id || `srv-${Date.now()}`,
      code,
      name,
      category,
      categoryDisplayName: selectedCategoryMeta ? selectedCategoryMeta.displayName : 'Beauty Treatment',
      shortDescription: shortDesc,
      longDescription: longDesc,
      basePriceINR: Number(basePrice),
      baseDurationMinutes: Number(baseDuration),
      hasVariants: service?.hasVariants || false,
      variants: service?.variants,
      targetGender,
      eligibleSpecializations: service?.eligibleSpecializations || ['Skin Specialist'],
      requiresPatchTest,
      patchTestHoursBefore: requiresPatchTest ? 24 : 0,
      contraindications: service?.contraindications || [],
      benefits: service?.benefits || ['Nourishes and revitalizes skin cells'],
      treatmentSteps: service?.treatmentSteps || [],
      consumableRecipe: service?.consumableRecipe || [],
      aftercareInstructions: service?.aftercareInstructions || ['Drink plenty of water and wear sunscreen.'],
      recommendedFrequencyDays: service?.recommendedFrequencyDays || 30,
      rating: service?.rating || 5.0,
      reviewCount: service?.reviewCount || 1,
      imageUrl,
      galleryImages: service?.galleryImages || [],
      isPopular: service?.isPopular || false,
      isSeasonalFeatured: service?.isSeasonalFeatured || false,
      isActive: true,
      sacCode: service?.sacCode || '999721',
      taxRatePercentage: 18,
    };

    onSave(saved);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={isEditing ? `Edit Service: ${service?.name}` : 'Create New Salon Treatment'}
      subtitle="Configure treatment specifications, pricing, durations and safety patch protocols"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Service Title"
            value={name}
            onChange={(e) => setName(e.target.value)}
            isRequired
            placeholder="e.g. 24K Gold Cellular Facial"
          />

          <Input
            label="Service Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            isRequired
            placeholder="SRV-FAC-09"
          />

          <Select
            label="Treatment Category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CoreServiceCategory)}
            options={categoryOptions}
            isRequired
          />

          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Price (₹ INR)"
              type="number"
              value={basePrice}
              onChange={(e) => setBasePrice(Number(e.target.value))}
              isRequired
            />
            <Input
              label="Duration (Mins)"
              type="number"
              value={baseDuration}
              onChange={(e) => setBaseDuration(Number(e.target.value))}
              isRequired
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Short Tagline
          </label>
          <input
            type="text"
            value={shortDesc}
            onChange={(e) => setShortDesc(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl py-2 px-3 outline-none"
            placeholder="One-line summary for cards..."
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
            Comprehensive Clinical Description
          </label>
          <textarea
            rows={3}
            value={longDesc}
            onChange={(e) => setLongDesc(e.target.value)}
            className="w-full text-xs text-stone-900 bg-white border border-[#E8DFC8] rounded-xl p-3 outline-none"
            placeholder="Full explanation of treatment methodology..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Target Audience
            </label>
            <div className="flex gap-4 pt-1">
              {(['Female', 'Male', 'Unisex'] as const).map((g) => (
                <label key={g} className="flex items-center gap-1.5 cursor-pointer text-stone-700">
                  <input
                    type="radio"
                    name="gender"
                    checked={targetGender === g}
                    onChange={() => setTargetGender(g)}
                    className="text-[#8C2D4A] focus:ring-[#8C2D4A]"
                  />
                  <span>{g}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <input
              type="checkbox"
              id="patchTest"
              checked={requiresPatchTest}
              onChange={(e) => setRequiresPatchTest(e.target.checked)}
              className="rounded border-stone-300 text-[#8C2D4A] focus:ring-[#8C2D4A] cursor-pointer"
            />
            <label htmlFor="patchTest" className="font-bold text-stone-800 cursor-pointer">
              Mandatory 24-hour clinical patch test required
            </label>
          </div>
        </div>

        <Input
          label="Hero Image URL (Unsplash or CDN)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://..."
        />

        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm">
            Save Treatment
          </Button>
        </div>
      </form>
    </Modal>
  );
};
