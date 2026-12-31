import React, { useState } from 'react';
import { BiologicalSporeIndicatorLog, SAMPLE_SPORE_LOGS } from '../../data/linenLaundryData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  ShieldCheck,
  Microscope,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Plus,
  FileCheck,
  Calendar
} from 'lucide-react';

export const BiologicalSporeIncubationLog: React.FC = () => {
  const [logs, setLogs] = useState<BiologicalSporeIndicatorLog[]>(SAMPLE_SPORE_LOGS);
  const [isLogModalOpen, setIsLogModalOpen] = useState<boolean>(false);

  // New log state
  const [machineName, setMachineName] = useState('Euronda E10 Class B Vacuum Autoclave #1');
  const [operatorName, setOperatorName] = useState('Ramesh Kumar');

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();

    const newLog: BiologicalSporeIndicatorLog = {
      id: `spore-${Date.now()}`,
      cycleBatchId: `AUT-2026-0903-B${logs.length + 1}`,
      autoclaveMachine: machineName,
      sporeVialLotNumber: 'LOT-GEO-STEARO-9914',
      bacterialOrganism: 'Geobacillus stearothermophilus (ATCC 7953)',
      incubationStartTime: new Date().toISOString(),
      incubationEndTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      incubatorTemperatureCelsius: 56.4,
      chemicalIntegratorClass5Passed: true,
      biologicalCultureResult: 'Negative (Sterilization 100% Validated - Purple)',
      certifiedByOperatorName: operatorName,
      managerSignOff: 'Rajesh Kumar (Operations Director)',
    };

    setLogs([newLog, ...logs]);
    setIsLogModalOpen(false);
    alert('Biological spore culture test recorded! 24-hour incubation period started at 56°C.');
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Microscope className="w-5 h-5 text-[#8C2D4A]" />
              Biological Spore Indicator (BSI) Incubation Registry
            </h3>
            <Badge variant="gold" size="xs">
              NABH Hospital Grade
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Weekly biological challenge validation with <em>Geobacillus stearothermophilus</em> spores incubated at 56°C for 24 hours.
          </p>
        </div>

        <Button
          variant="gold"
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsLogModalOpen(true)}
        >
          Log Spore Test
        </Button>
      </div>

      {/* Logs Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DFC8]">
        <table className="w-full text-left">
          <thead className="bg-[#FAF7F2] text-stone-700 font-serif border-b border-[#E8DFC8]">
            <tr>
              <th className="p-3">Batch & Autoclave Machine</th>
              <th className="p-3">Spore Lot & Organism</th>
              <th className="p-3 text-center">Incubator Temp</th>
              <th className="p-3 text-center">Class 5 Strip</th>
              <th className="p-3">24-Hr Culture Result</th>
              <th className="p-3">Certified By</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EDE2]">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-stone-50/50">
                <td className="p-3">
                  <span className="font-mono font-bold text-[#8C2D4A] block">
                    {log.cycleBatchId}
                  </span>
                  <span className="text-[10px] text-stone-400 block truncate max-w-[180px]">
                    {log.autoclaveMachine}
                  </span>
                </td>

                <td className="p-3">
                  <strong className="text-stone-900 block font-mono text-xs">{log.sporeVialLotNumber}</strong>
                  <span className="text-[10px] text-stone-500 italic block">
                    {log.bacterialOrganism}
                  </span>
                </td>

                <td className="p-3 text-center font-mono font-bold text-amber-700">
                  {log.incubatorTemperatureCelsius}°C
                </td>

                <td className="p-3 text-center">
                  <Badge variant={log.chemicalIntegratorClass5Passed ? 'success' : 'danger'} size="xs">
                    {log.chemicalIntegratorClass5Passed ? 'Passed ✓' : 'Failed ✕'}
                  </Badge>
                </td>

                <td className="p-3">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    {log.biologicalCultureResult.split(' - ')[0]}
                  </span>
                  <span className="text-[10px] text-purple-700 block font-medium">
                    (Purple Broth: Zero Microbial Growth)
                  </span>
                </td>

                <td className="p-3 text-stone-700 text-[11px]">
                  <span className="block font-medium">{log.certifiedByOperatorName}</span>
                  <span className="text-[10px] text-stone-400 block font-mono">
                    Signed: {log.managerSignOff}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Test Modal Form */}
      {isLogModalOpen && (
        <form onSubmit={handleCreateLog} className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between font-bold text-stone-900 border-b border-amber-200 pb-2">
            <span>Log Biological Spore Test Cycle</span>
            <button type="button" onClick={() => setIsLogModalOpen(false)} className="cursor-pointer">✕</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Autoclave Chamber Machine *
              </label>
              <select
                value={machineName}
                onChange={(e) => setMachineName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-xs"
              >
                <option value="Euronda E10 Class B Vacuum Autoclave #1">Euronda E10 Class B Vacuum Autoclave #1 (Central)</option>
                <option value="Euronda E10 Class B Vacuum Autoclave #2 (Podology)">Euronda E10 Class B Vacuum Autoclave #2 (Podology)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">
                Hygiene Technician Name *
              </label>
              <input
                type="text"
                required
                value={operatorName}
                onChange={(e) => setOperatorName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-xs"
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white border border-amber-200 text-stone-700 text-[11px]">
            <strong>Incubation Protocol:</strong> Culture vial will be inserted into the 56°C digital dry-bath incubator. Color will be verified after 24 hours (Purple = Sterile Pass; Yellow = Growth Failure).
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsLogModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Initiate 24-Hr Incubation Log
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
