import React from 'react';
import { SalonBranchDetailed } from '../../types/branch';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Calendar,
  Layers,
} from 'lucide-react';

export interface BranchOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  branch: SalonBranchDetailed | null;
  onBookAtBranch?: (branch: SalonBranchDetailed) => void;
}

export const BranchOverviewModal: React.FC<BranchOverviewModalProps> = ({
  isOpen,
  onClose,
  branch,
  onBookAtBranch,
}) => {
  if (!isOpen || !branch) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="text-xs text-stone-500">
            Manager: <strong>{branch.branchManagerName}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            {onBookAtBranch && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onClose();
                  onBookAtBranch(branch);
                }}
              >
                Book at {branch.locality}
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-6 text-xs">
        {/* Banner and Headline */}
        <div className="relative h-56 rounded-2xl overflow-hidden bg-stone-100">
          <img
            src={branch.bannerImage}
            alt={branch.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

          <div className="absolute top-3 left-3">
            <Badge variant="gold" size="sm" withDot>
              {branch.safetyRating}
            </Badge>
          </div>

          <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
            <h3 className="font-serif font-bold text-2xl text-white">{branch.name}</h3>
            <p className="text-xs text-stone-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{branch.address}</span>
            </p>
          </div>
        </div>

        {/* Working Hours & Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Operational Hours
            </span>
            <div className="space-y-1.5 pt-1 text-stone-700">
              <div className="flex justify-between">
                <span className="font-semibold">Monday – Friday:</span>
                <span className="font-mono">{branch.workingHours.weekdays}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Saturday – Sunday:</span>
                <span className="font-mono">{branch.workingHours.weekends}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <span className="text-[10px] uppercase font-bold text-stone-400">
              Concierge Direct Desk
            </span>
            <div className="space-y-1.5 pt-1 text-stone-700">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8C2D4A]" />
                <span className="font-mono font-bold">{branch.contactNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-stone-400" />
                <span>{branch.conciergeEmail}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Facilities, Treatment Suites & Chambers */}
        {branch.suites && branch.suites.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#8C2D4A]" />
              Clinical Suites & Styling Chambers ({branch.suites.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {branch.suites.map((suite) => (
                <div
                  key={suite.id}
                  className="p-3.5 rounded-xl bg-white border border-[#E8DFC8] space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-stone-900 text-xs">{suite.name}</strong>
                    <Badge variant="stone" size="xs">
                      {suite.suiteType}
                    </Badge>
                  </div>
                  <div className="text-[11px] text-stone-500">
                    Capacity: <strong>{suite.capacity} Guest(s)</strong> • Clinical Grade A
                  </div>
                  {suite.equipmentInstalled?.length > 0 && (
                    <div className="space-y-0.5 pt-1 border-t border-stone-100">
                      <span className="text-[10px] uppercase font-bold text-stone-400 block">
                        Installed Equipment:
                      </span>
                      {suite.equipmentInstalled.map((eq, i) => (
                        <div key={i} className="text-[10px] text-stone-600 truncate">
                          • {eq}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Amenities Checklist */}
        <div className="space-y-2.5">
          <h4 className="font-serif font-bold text-sm text-stone-900">Sanctuary Amenities</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {branch.amenities.map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-2 text-stone-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
