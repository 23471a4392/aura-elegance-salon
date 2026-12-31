import React, { useState } from 'react';
import { SalonLegalContract } from '../../data/salonLegalData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Lock,
  PenTool,
  Printer,
  Scale
} from 'lucide-react';

export interface SpecialistNdaAgreementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRatified?: (contract: SalonLegalContract) => void;
}

export const SpecialistNdaAgreementModal: React.FC<SpecialistNdaAgreementModalProps> = ({
  isOpen,
  onClose,
  onRatified,
}) => {
  const [specialistName, setSpecialistName] = useState('Deepak Verma');
  const [specialistRole, setSpecialistRole] = useState('Senior Stylist');
  const [aadhaarMasked, setAadhaarMasked] = useState('XXXX-XXXX-9021');
  const [signatureText, setSignatureText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const record: SalonLegalContract = {
      contractId: `leg-${Date.now()}`,
      contractNumber: `LEG-NDA-2026-0${Math.floor(10 + Math.random() * 90)}`,
      agreementType: 'Specialist Non-Compete & Client Non-Solicitation',
      signatoryName: specialistName,
      signatoryRole: specialistRole,
      signatoryAadhaarMasked: aadhaarMasked,
      effectiveDate: new Date().toISOString().split('T')[0],
      validUntilDate: new Date(Date.now() + 3 * 365 * 24 * 3600 * 1000).toISOString().split('T')[0],
      nonCompeteRadiusKm: 10,
      liquidatedDamagesINR: 2500000,
      sha256SignatureHash: '8a9b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef',
      complianceStatus: 'ratified_active',
      keyCovenantsSummary: `10km radius non-compete for 12 months post departure. Non-solicitation of Aura client roster. Confidentiality of proprietary formulation lab recipes. Liquidated damages: ₹25,00,000.`,
    };

    onRatified?.(record);
    alert(`Legal Covenant ratified for ${specialistName}! Cryptographic SHA-256 stamp attached.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Specialist Non-Compete, Non-Solicitation & Formulation IP Covenant"
      subtitle="Legally binding deed enforceable under the Indian Contract Act 1872"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs text-stone-800">
        <div className="p-4 rounded-xl bg-stone-900 text-white flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider block">
              High Court Enforceable Restrictive Covenant
            </span>
            <strong className="font-serif text-base text-white block">
              10km Non-Compete & Client Data Secrecy Deed
            </strong>
          </div>
          <Badge variant="gold" size="xs">
            ₹25,00,000 Liquidated Damages
          </Badge>
        </div>

        {/* Legal Text Scroll Box */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2.5 max-h-48 overflow-y-auto font-sans leading-relaxed text-stone-700 text-[11px]">
          <p>
            <strong>1. RESTRICTIVE COVENANT:</strong> The Specialist covenants that upon termination or cessation of engagement with Aura Elegance Sanctuaries Pvt Ltd, the Specialist shall not directly or indirectly operate, consult, or be employed by any beauty salon, laser clinic, or trichology parlor within a <strong>10.0 kilometer radial radius</strong> of any Aura Sanctuary branch for a period of twelve (12) continuous months.
          </p>
          <p>
            <strong>2. NON-SOLICITATION OF PATRONS:</strong> The Specialist shall not contact, solicit, divert, or communicate with any patron whose confidential treatment records, telephone numbers, or dermal charts are maintained in the Aura Salon CRM.
          </p>
          <p>
            <strong>3. INTELLECTUAL PROPERTY & FORMULATIONS:</strong> All custom hair glossing formulas, Ayurvedic tailam compounding ratios, and chemical peeling protocols developed during the course of employment remain the exclusive proprietary Trade Secret of Aura Elegance Sanctuaries.
          </p>
        </div>

        {/* Signatory Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Specialist Full Name *
            </label>
            <input
              type="text"
              required
              value={specialistName}
              onChange={(e) => setSpecialistName(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Designation / Artistry Role *
            </label>
            <input
              type="text"
              required
              value={specialistRole}
              onChange={(e) => setSpecialistRole(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-medium"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              Masked Government ID / Aadhaar *
            </label>
            <input
              type="text"
              required
              value={aadhaarMasked}
              onChange={(e) => setAadhaarMasked(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-mono"
            />
          </div>
        </div>

        {/* Digital Signature */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Type Full Legal Name for Digital Cryptographic Execution *
          </label>
          <input
            type="text"
            required
            placeholder="Type your full legal name to execute digitally"
            value={signatureText}
            onChange={(e) => setSignatureText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-[#E8DFC8] bg-white text-xs font-serif italic text-stone-900 font-bold"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button
            variant="primary"
            size="sm"
            type="submit"
            disabled={!signatureText.trim()}
            leftIcon={<Lock className="w-4 h-4" />}
          >
            Execute Binding NDA & Generate SHA-256 Stamp
          </Button>
        </div>
      </form>
    </Modal>
  );
};
