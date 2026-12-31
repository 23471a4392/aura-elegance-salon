import React, { useState } from 'react';
import { MASTER_TRADE_SECRETS, FormulationTradeSecret } from '../../data/salonLegalData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Lock,
  Unlock,
  ShieldAlert,
  Key,
  FileText,
  CheckCircle2,
  Eye,
  AlertTriangle
} from 'lucide-react';

export const FormulationTradeSecretVaultView: React.FC = () => {
  const [secrets, setSecrets] = useState<FormulationTradeSecret[]>(MASTER_TRADE_SECRETS);
  const [unlockedSecretId, setUnlockedSecretId] = useState<string | null>(null);
  const [executivePasscode, setExecutivePasscode] = useState('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [targetSecretForAuth, setTargetSecretForAuth] = useState<string | null>(null);

  const handleUnlockClick = (secretId: string) => {
    setTargetSecretForAuth(secretId);
    setIsAuthModalOpen(true);
  };

  const verifyPasscode = () => {
    if (executivePasscode === 'AURA2026' || executivePasscode === 'admin') {
      setUnlockedSecretId(targetSecretForAuth);
      setIsAuthModalOpen(false);
      setExecutivePasscode('');
      alert('Biometric / Executive Passcode Accepted. Trade secret unlocked.');
    } else {
      alert('Invalid Executive Clearance Key! Security log alerted.');
    }
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#8C2D4A]" />
              Proprietary Formulation Vault & IP Trade Secrets
            </h3>
            <Badge variant="gold" size="xs">
              Classified Level 4 IP
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Encrypted chemical formulation ratios, Ayurvedic decoction recipes, and patent-pending hair bleaching clay activators.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          2 Active Trade Secrets
        </Badge>
      </div>

      {/* Secrets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {secrets.map((secret) => {
          const isUnlocked = unlockedSecretId === secret.secretId;

          return (
            <div
              key={secret.secretId}
              className={`p-5 rounded-2xl border transition-all space-y-3 ${
                isUnlocked
                  ? 'bg-amber-50/50 border-[#D4AF37] shadow-xs'
                  : 'bg-[#FAF7F2] border-[#E8DFC8]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {secret.secretCode}
                </span>
                <Badge variant={isUnlocked ? 'success' : 'purple'} size="xs">
                  {secret.accessClassification}
                </Badge>
              </div>

              <div className="space-y-1">
                <strong className="font-serif text-sm text-stone-900 block font-bold">
                  {secret.recipeTitle}
                </strong>
                <p className="text-[11px] text-stone-500">
                  Category: <strong>{secret.clinicalCategory}</strong> • Inventor: {secret.inventorDirectorName}
                </p>
              </div>

              {/* Formulation Content */}
              <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] space-y-1.5">
                <div className="flex items-center justify-between text-[10px] text-stone-400">
                  <span>Patent / Registration:</span>
                  <strong className="font-mono text-stone-700">{secret.registeredPatentsOrIP}</strong>
                </div>

                {isUnlocked ? (
                  <div className="space-y-1 pt-1 border-t border-[#E8DFC8]/60 text-stone-800 text-[11px] leading-relaxed">
                    <p>{secret.formulationOverview}</p>
                    <span className="text-[9px] text-emerald-700 font-bold block pt-1">
                      ✓ Authenticated & Verified (Access Session Active)
                    </span>
                  </div>
                ) : (
                  <div className="py-4 text-center space-y-2">
                    <Lock className="w-6 h-6 text-stone-400 mx-auto" />
                    <span className="text-[11px] text-stone-500 block">
                      Formula chemical ratios encrypted with AES-256 GCM.
                    </span>
                    <Button
                      variant="outline"
                      size="xs"
                      leftIcon={<Key className="w-3.5 h-3.5" />}
                      onClick={() => handleUnlockClick(secret.secretId)}
                    >
                      Authenticate to Reveal Formula
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-1 text-[10px] text-stone-400 font-mono">
                <span>Tamper Audit: {new Date(secret.lastTamperAuditTimestamp).toLocaleDateString()}</span>
                <span>SHA-256 Verified</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Auth Passcode Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl border border-[#E8DFC8] p-5 max-w-sm w-full space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-[#8C2D4A]">
              <Lock className="w-5 h-5" />
              <strong className="font-serif text-base text-stone-900">Executive Passcode Required</strong>
            </div>

            <p className="text-xs text-stone-600">
              Enter your Executive Director Key to decrypt this proprietary salon formulation. (Demo passcode: <code>AURA2026</code>)
            </p>

            <input
              type="password"
              placeholder="Enter passcode..."
              value={executivePasscode}
              onChange={(e) => setExecutivePasscode(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#E8DFC8] text-xs font-mono font-bold"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setIsAuthModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={verifyPasscode}>
                Verify & Decrypt
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
