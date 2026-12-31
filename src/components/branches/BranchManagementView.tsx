import React from 'react';
import { SalonBranchDetailed } from '../../types/branch';
import { LUXURY_BRANCHES } from '../../data/branchesData';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { MapPin, Phone, Clock, Eye, Layers, ShieldCheck, ArrowRight } from 'lucide-react';

export interface BranchManagementViewProps {
  branches?: SalonBranchDetailed[];
  currentBranchId: string;
  onSelectBranch: (branch: SalonBranchDetailed) => void;
  onInspectBranch: (branch: SalonBranchDetailed) => void;
}

export const BranchManagementView: React.FC<BranchManagementViewProps> = ({
  branches = LUXURY_BRANCHES,
  currentBranchId,
  onSelectBranch,
  onInspectBranch,
}) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-serif font-bold text-xl text-stone-900">
            Enterprise Multi-Branch Operations
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Real-time monitoring across 5 luxury sanctuaries in Bengaluru
          </p>
        </div>
      </div>

      {/* Grid of Branch Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {branches.map((branch) => {
          const isActiveLocation = branch.id === currentBranchId;

          return (
            <div
              key={branch.id}
              className={`rounded-3xl border bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                isActiveLocation ? 'border-[#8C2D4A] ring-2 ring-[#8C2D4A]/10' : 'border-[#E8DFC8]'
              }`}
            >
              <div>
                {/* Photo & Badge */}
                <div className="relative h-40 overflow-hidden bg-stone-100">
                  <img
                    src={branch.bannerImage}
                    alt={branch.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent" />

                  <div className="absolute top-3 left-3">
                    {isActiveLocation ? (
                      <Badge variant="gold" size="xs" withDot>
                        Active Operational Branch
                      </Badge>
                    ) : (
                      <Badge variant="stone" size="xs">
                        Branch #{branch.code}
                      </Badge>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="font-serif font-bold text-base text-white truncate">
                      {branch.name}
                    </h4>
                    <p className="text-[11px] text-stone-300 truncate">{branch.locality}, Bengaluru</p>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 space-y-3 text-xs">
                  <div className="space-y-1.5 text-stone-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0" />
                      <span className="truncate">{branch.landmark}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span className="font-mono">{branch.contactNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span>{branch.workingHours.weekdays}</span>
                    </div>
                  </div>

                  {/* Key Stats Bar */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F3EDE2]">
                    <div className="p-2 rounded-xl bg-[#FAF7F2] text-center">
                      <span className="text-[9px] uppercase font-bold text-stone-400 block">
                        Styling Chairs
                      </span>
                      <strong className="font-serif text-sm font-bold text-stone-900">
                        {branch.totalStylingChairs} Stations
                      </strong>
                    </div>
                    <div className="p-2 rounded-xl bg-[#FAF7F2] text-center">
                      <span className="text-[9px] uppercase font-bold text-stone-400 block">
                        Private Suites
                      </span>
                      <strong className="font-serif text-sm font-bold text-[#8C2D4A]">
                        {branch.totalPrivateSuites} Suites
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-5 pt-0 flex items-center justify-between border-t border-[#F3EDE2] mt-2 pt-3">
                <button
                  onClick={() => onInspectBranch(branch)}
                  className="text-xs font-semibold text-stone-600 hover:text-[#8C2D4A] flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Facility</span>
                </button>

                {!isActiveLocation ? (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => onSelectBranch(branch)}
                  >
                    Switch to Branch
                  </Button>
                ) : (
                  <span className="text-[10px] font-bold text-emerald-700 uppercase">
                    Currently Selected
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
