import React from 'react';
import { ServiceItemDetailed } from '../../types/service';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR, formatDurationMinutes } from '../../utils/formatters';
import {
  Clock,
  Star,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Scissors,
  Check,
  Package,
} from 'lucide-react';

export interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceItemDetailed | null;
  onBookNow: (service: ServiceItemDetailed) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  isOpen,
  onClose,
  service,
  onBookNow,
}) => {
  if (!isOpen || !service) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400 block">Starting At</span>
            <strong className="font-serif text-xl font-bold text-stone-900">
              {formatINR(service.basePriceINR)}
            </strong>
            <span className="text-[10px] text-stone-400 ml-1">(+18% GST)</span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onBookNow(service);
              }}
            >
              Book Treatment
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-6 text-xs">
        {/* Hero Image & Headline */}
        <div className="relative h-60 rounded-2xl overflow-hidden bg-stone-100">
          <img
            src={service.imageUrl}
            alt={service.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />

          <div className="absolute top-4 left-4 flex gap-2">
            <Badge variant="stone" size="sm">
              {service.categoryDisplayName}
            </Badge>
            {service.isPopular && (
              <Badge variant="gold" size="sm" withDot>
                Signature Treatment
              </Badge>
            )}
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
            <h3 className="font-serif font-bold text-2xl text-white">{service.name}</h3>
            <div className="flex items-center gap-4 text-xs text-stone-200">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                {formatDurationMinutes(service.baseDurationMinutes)}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                {service.rating} ({service.reviewCount} reviews)
              </span>
              <span>SAC: <strong>{service.sacCode}</strong></span>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-2">
          <h4 className="font-serif font-bold text-sm text-stone-900">Clinical Overview & Philosophy</h4>
          <p className="text-stone-600 leading-relaxed text-xs">{service.longDescription}</p>
        </div>

        {/* Treatment Variants if any */}
        {service.hasVariants && service.variants && service.variants.length > 0 && (
          <div className="space-y-2.5">
            <h4 className="font-serif font-bold text-sm text-stone-900">Length & Variant Options</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {service.variants.map((v) => (
                <div
                  key={v.id}
                  className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-1"
                >
                  <strong className="block text-stone-900 font-bold">{v.name}</strong>
                  <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                    <span>{v.durationMinutes} mins</span>
                    <strong className="text-[#8C2D4A] font-bold">{formatINR(v.priceINR)}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Treatment Steps Timeline */}
        {service.treatmentSteps && service.treatmentSteps.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-stone-900">Treatment Procedure & Protocol</h4>
            <div className="space-y-2">
              {service.treatmentSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-3.5 rounded-xl bg-white border border-[#E8DFC8] flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FAF7F2] border border-[#E8DFC8] text-[#8C2D4A] font-bold text-xs flex items-center justify-center shrink-0">
                    {step.stepNumber}
                  </span>
                  <div className="space-y-0.5 flex-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-stone-900 text-xs">{step.title}</strong>
                      <span className="text-[10px] text-stone-400 font-mono">
                        {step.durationMinutes} mins
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {step.description}
                    </p>
                    {step.productsUsed && step.productsUsed.length > 0 && (
                      <div className="text-[10px] text-[#8C2D4A] font-medium pt-1">
                        Products: {step.productsUsed.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Benefits & Aftercare Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <h5 className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider">
              Proven Benefits
            </h5>
            <div className="space-y-1.5">
              {service.benefits?.map((b, i) => (
                <div key={i} className="flex items-start gap-2 text-stone-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2">
            <h5 className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider">
              Post-Care Instructions
            </h5>
            <div className="space-y-1.5">
              {service.aftercareInstructions?.map((ins, i) => (
                <div key={i} className="flex items-start gap-2 text-stone-700">
                  <Check className="w-3.5 h-3.5 text-[#8C2D4A] shrink-0 mt-0.5" />
                  <span>{ins}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contraindications Warning */}
        {service.contraindications && service.contraindications.length > 0 && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block mb-0.5">Clinical Contraindications:</strong>
              <span>{service.contraindications.join(' • ')}</span>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
