import React, { useState } from 'react';
import {
  SANCTUARY_SOUNDSCAPES,
  SoundscapeAudioChannel
} from '../../data/ambienceData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Music,
  Wind,
  Sparkles,
  Droplets
} from 'lucide-react';

export const BinauralSoundscapeConsole: React.FC = () => {
  const [channels, setChannels] = useState<SoundscapeAudioChannel[]>(SANCTUARY_SOUNDSCAPES);
  const [hvacAromaPpm, setHvacAromaPpm] = useState<number>(18); // parts per million
  const [selectedAroma, setSelectedAroma] = useState('Kashmiri Lavender & Wild Chamomile Cloud');

  const togglePlay = (id: string) => {
    setChannels(
      channels.map((c) => (c.channelId === id ? { ...c, isPlaying: !c.isPlaying } : c))
    );
  };

  const updateVolume = (id: string, vol: number) => {
    setChannels(
      channels.map((c) => (c.channelId === id ? { ...c, currentVolumePercent: vol } : c))
    );
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Music className="w-5 h-5 text-[#8C2D4A]" />
              Multi-Zone Bio-Acoustic & Solfeggio Soundscape Console
            </h3>
            <Badge variant="gold" size="xs">
              Genelec Acoustic Matrix
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Zonal psychoacoustic frequencies (528Hz & 432Hz) and classical morning ragas mapped to treatment chambers.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          Lossless FLAC Stream
        </Badge>
      </div>

      {/* Audio Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {channels.map((ch) => (
          <div
            key={ch.channelId}
            className={`p-4 rounded-2xl border transition-all space-y-3 ${
              ch.isPlaying
                ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs'
                : 'bg-white border-[#E8DFC8]'
            }`}
          >
            <div className="flex items-center justify-between">
              <Badge variant={ch.isPlaying ? 'success' : 'stone'} size="xs" withDot>
                {ch.isPlaying ? 'Streaming Active' : 'Muted'}
              </Badge>
              {ch.frequencyHertz && (
                <span className="font-mono text-[10px] text-[#8C2D4A] font-bold">
                  {ch.frequencyHertz} Hz
                </span>
              )}
            </div>

            <div className="space-y-1">
              <strong className="font-serif text-sm text-stone-900 block font-bold">
                {ch.name}
              </strong>
              <span className="text-[10px] text-stone-400 block font-sans">
                Zone: {ch.targetZone}
              </span>
            </div>

            {/* Volume Control */}
            <div className="space-y-1 pt-2 border-t border-[#E8DFC8]/60">
              <div className="flex justify-between text-[10px] text-stone-500">
                <span>Output Volume</span>
                <span className="font-mono font-bold">{ch.currentVolumePercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={ch.currentVolumePercent}
                onChange={(e) => updateVolume(ch.channelId, Number(e.target.value))}
                className="w-full accent-[#8C2D4A] cursor-pointer"
              />
            </div>

            <Button
              variant={ch.isPlaying ? 'outline' : 'primary'}
              size="xs"
              className="w-full"
              leftIcon={ch.isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              onClick={() => togglePlay(ch.channelId)}
            >
              {ch.isPlaying ? 'Mute Channel' : 'Activate Stream'}
            </Button>
          </div>
        ))}
      </div>

      {/* HVAC Olfactory Aroma Diffuser Telemetry */}
      <div className="p-4 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-serif font-bold text-sm text-[#D4AF37]">
              HVAC Central Olfactory Micro-Mist Atomizer
            </span>
          </div>
          <p className="text-[11px] text-stone-300">
            Active Essential Oil Blend: <strong>{selectedAroma}</strong> (Cartridge 82% Full)
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="space-y-0.5 text-center">
            <span className="text-[9px] uppercase font-bold text-stone-400 block">Diffusion Density</span>
            <span className="font-mono font-bold text-[#D4AF37] text-sm">{hvacAromaPpm} PPM</span>
          </div>
          <input
            type="range"
            min="5"
            max="40"
            step="1"
            value={hvacAromaPpm}
            onChange={(e) => setHvacAromaPpm(Number(e.target.value))}
            className="w-28 accent-[#D4AF37] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
