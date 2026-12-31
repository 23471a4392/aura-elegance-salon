import React, { useState } from 'react';
import { BridalMilestoneStep, SAMPLE_BRIDAL_TIMELINES } from '../../data/bridalData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  AlertCircle,
  Sparkles,
  Plus,
  User,
  HeartHandshake,
  FileCheck
} from 'lucide-react';

export interface BridalTimelineTrackerProps {
  initialMilestones?: BridalMilestoneStep[];
  brideName?: string;
  weddingDate?: string;
  onUpdateMilestones?: (milestones: BridalMilestoneStep[]) => void;
}

export const BridalTimelineTracker: React.FC<BridalTimelineTrackerProps> = ({
  initialMilestones = SAMPLE_BRIDAL_TIMELINES,
  brideName = 'Ananya Reddy',
  weddingDate = '2026-10-18',
  onUpdateMilestones,
}) => {
  const [milestones, setMilestones] = useState<BridalMilestoneStep[]>(initialMilestones);
  const [filter, setFilter] = useState<'all' | 'completed' | 'scheduled' | 'pending'>('all');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New milestone form state
  const [stageName, setStageName] = useState('');
  const [daysBefore, setDaysBefore] = useState('21');
  const [description, setDescription] = useState('');
  const [specialistRole, setSpecialistRole] = useState('Senior Aesthetician');

  const filteredMilestones = milestones.filter((m) => {
    if (filter === 'all') return true;
    return m.status === filter;
  });

  const completedCount = milestones.filter((m) => m.status === 'completed').length;
  const progressPercent = Math.round((completedCount / milestones.length) * 100) || 0;

  const handleToggleStatus = (id: string) => {
    const updated = milestones.map((m) => {
      if (m.id === id) {
        const nextStatus: BridalMilestoneStep['status'] =
          m.status === 'completed'
            ? 'scheduled'
            : m.status === 'scheduled'
            ? 'pending'
            : 'completed';
        return { ...m, status: nextStatus };
      }
      return m;
    });
    setMilestones(updated);
    onUpdateMilestones?.(updated);
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stageName.trim()) return;

    const newStep: BridalMilestoneStep = {
      id: `mile-${Date.now()}`,
      daysBeforeWedding: Number(daysBefore) || 0,
      stageName,
      description,
      recommendedServiceIds: [],
      recommendedServiceNames: [stageName],
      allocatedSpecialistRole: specialistRole,
      isMandatory: false,
      status: 'scheduled',
      scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    };

    const updated = [...milestones, newStep].sort((a, b) => b.daysBeforeWedding - a.daysBeforeWedding);
    setMilestones(updated);
    onUpdateMilestones?.(updated);
    setStageName('');
    setDescription('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Bridal Journey & Countdown Timeline
            </h3>
            <Badge variant="gold" size="xs">
              Atelier Couture
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Curated countdown plan for bride <strong>{brideName}</strong> • Wedding Muhurtham:{' '}
            <strong className="text-[#8C2D4A]">{weddingDate}</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="gold"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsAddOpen(!isAddOpen)}
          >
            Add Custom Ritual
          </Button>
        </div>
      </div>

      {/* Progress Bar & Milestone Statistics */}
      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="w-full md:w-2/3 space-y-2">
          <div className="flex justify-between font-semibold text-stone-800">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              Bridal Preparation Progress
            </span>
            <span className="font-mono text-[#8C2D4A] font-bold">{progressPercent}% Completed</span>
          </div>
          <div className="w-full bg-[#E8DFC8]/60 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#8C2D4A] to-[#D4AF37] h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-stone-500">
            <span>{completedCount} of {milestones.length} Milestones Achieved</span>
            <span>{milestones.length - completedCount} Rituals Pending Before D-Day</span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E8DFC8] shrink-0">
          {(['all', 'completed', 'scheduled', 'pending'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg font-bold capitalize transition-all cursor-pointer ${
                filter === tab
                  ? 'bg-[#8C2D4A] text-white'
                  : 'text-stone-600 hover:bg-[#FAF7F2]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Add Custom Ritual Inline Form */}
      {isAddOpen && (
        <form onSubmit={handleAddMilestone} className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between font-bold text-stone-900 border-b border-amber-200/50 pb-2">
            <span className="flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-[#8C2D4A]" />
              Add Tailored Bridal Milestone
            </span>
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="text-stone-400 hover:text-stone-700 font-bold"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Milestone Title *
              </label>
              <input
                type="text"
                required
                value={stageName}
                onChange={(e) => setStageName(e.target.value)}
                placeholder="e.g. 24K Gold Cellular Rejuvenation"
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Days Prior to Wedding (D-Minus) *
              </label>
              <input
                type="number"
                min="0"
                max="180"
                value={daysBefore}
                onChange={(e) => setDaysBefore(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Allocated Specialist Role
              </label>
              <select
                value={specialistRole}
                onChange={(e) => setSpecialistRole(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
              >
                <option value="Senior Aesthetician">Senior Aesthetician</option>
                <option value="Creative Hair Director">Creative Hair Director</option>
                <option value="Lead Laser Aesthetician">Lead Laser Aesthetician</option>
                <option value="Senior Bridal Couturier">Senior Bridal Couturier</option>
                <option value="Senior Nail Artist">Senior Nail Artist</option>
                <option value="Wellness & Spa Therapist">Wellness & Spa Therapist</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Clinical / Aesthetic Objectives & Ritual Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail specific skin prep, hair conditioning, or styling outcomes expected..."
              className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-stone-800 text-xs focus:ring-1 focus:ring-[#8C2D4A]"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Save Ritual to Timeline
            </Button>
          </div>
        </form>
      )}

      {/* Timeline List */}
      <div className="relative pl-6 border-l-2 border-[#E8DFC8] space-y-6">
        {filteredMilestones.map((m, idx) => {
          const isDone = m.status === 'completed';
          const isSched = m.status === 'scheduled';

          return (
            <div key={m.id} className="relative group">
              {/* Step Circle Indicator */}
              <button
                onClick={() => handleToggleStatus(m.id)}
                title="Click to toggle status"
                className={`absolute -left-[31px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : isSched
                    ? 'bg-amber-500 border-amber-500 text-white'
                    : 'bg-white border-stone-300 text-stone-400 hover:border-stone-500'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : isSched ? (
                  <Clock className="w-3.5 h-3.5" />
                ) : (
                  <Circle className="w-3.5 h-3.5" />
                )}
              </button>

              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] hover:border-[#8C2D4A]/40 transition-all space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold px-2 py-0.5 rounded bg-[#8C2D4A] text-white text-[10px]">
                      {m.daysBeforeWedding === 0 ? 'D-DAY' : `D - ${m.daysBeforeWedding} DAYS`}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-stone-900">
                      {m.stageName}
                    </h4>
                    {m.isMandatory && (
                      <Badge variant="danger" size="xs">
                        Essential Protocol
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleStatus(m.id)}
                      className="cursor-pointer"
                    >
                      <Badge
                        variant={isDone ? 'success' : isSched ? 'warning' : 'stone'}
                        size="xs"
                        withDot
                      >
                        {m.status.toUpperCase()}
                      </Badge>
                    </button>
                    {m.scheduledDate && (
                      <span className="text-[11px] text-stone-500 flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {m.scheduledDate}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-stone-600 leading-relaxed">
                  {m.description}
                </p>

                {/* Inclusions & Specialists */}
                <div className="pt-2 border-t border-[#E8DFC8]/60 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                  <div className="flex items-center gap-1 text-stone-500">
                    <User className="w-3.5 h-3.5 text-[#8C2D4A]" />
                    <span>Specialist: <strong>{m.allocatedSpecialistRole}</strong></span>
                  </div>

                  {m.recommendedServiceNames && m.recommendedServiceNames.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="text-stone-400">Treatments:</span>
                      {m.recommendedServiceNames.map((srv, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-white border border-[#E8DFC8] text-stone-700 font-medium">
                          {srv}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {m.notes && (
                  <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/60 text-[11px] text-amber-900 italic">
                    <strong>Concierge Note:</strong> "{m.notes}"
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
