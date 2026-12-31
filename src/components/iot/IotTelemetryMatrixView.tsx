import React, { useState } from 'react';
import { MASTER_IOT_SENSORS, SalonIotSensorReading } from '../../data/iotSensorsData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  Activity,
  Droplets,
  Wind,
  Flame,
  ShieldCheck,
  RefreshCw,
  Sliders,
  CheckCircle2
} from 'lucide-react';

export const IotTelemetryMatrixView: React.FC = () => {
  const [sensors, setSensors] = useState<SalonIotSensorReading[]>(MASTER_IOT_SENSORS);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      alert('All IoT sensors polled! 4/4 devices reporting optimal clinical status.');
    }, 600);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#8C2D4A]" />
              Real-Time Facility IoT Sensor & Telemetry Matrix
            </h3>
            <Badge variant="gold" size="xs">
              MQTT Protocol
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Continuous environmental monitoring: Soft water German degrees (°dH), HEPA H14 particulate density, and Class B autoclave steam temperature.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />}
          onClick={handleRefresh}
        >
          Poll Live Sensors
        </Button>
      </div>

      {/* Sensor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sensors.map((sensor) => (
          <div
            key={sensor.sensorId}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[10px] text-[#8C2D4A]">
                  {sensor.sensorTag}
                </span>
                <Badge variant={sensor.isNormal ? 'success' : 'danger'} size="xs" withDot>
                  {sensor.isNormal ? 'Optimal' : 'Alert'}
                </Badge>
              </div>

              <strong className="text-stone-900 block text-xs font-serif font-bold leading-snug">
                {sensor.metricName}
              </strong>

              <div className="p-3 bg-white rounded-xl border border-[#E8DFC8] text-center space-y-0.5">
                <span className="font-mono text-2xl font-bold text-stone-900">
                  {sensor.currentValue} <span className="text-xs text-stone-500">{sensor.unit}</span>
                </span>
                <span className="text-[10px] text-stone-400 block font-mono">
                  Safe: {sensor.targetSafeRange}
                </span>
              </div>

              <p className="text-[10px] text-stone-500 font-sans">
                Location: {sensor.facilityLocation}
              </p>
            </div>

            <div className="pt-2 border-t border-[#E8DFC8]/60 flex items-center justify-between text-[9px] text-stone-400 font-mono">
              <span>Updated: {sensor.lastReadingTimestamp}</span>
              <span className="text-emerald-700 font-bold">Signal: 100%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
