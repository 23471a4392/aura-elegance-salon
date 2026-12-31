export interface SalonIotSensorReading {
  sensorId: string;
  sensorTag: string; // e.g. "IOT-WATER-WASH-01"
  metricName: string; // e.g. "Hair Basin Water Hardness"
  currentValue: number;
  unit: string; // e.g. "°dH", "PPM", "µg/m³", "°C"
  targetSafeRange: string;
  isNormal: boolean;
  facilityLocation: string; // e.g. "Main Wash Floor (6 Takara Basins)"
  lastReadingTimestamp: string;
}

export interface WaterDesalinationTelemetry {
  systemTag: string; // e.g. "RO-DESAL-500LPH"
  feedWaterTdsPpm: number; // 480 PPM
  permeatePureWaterTdsPpm: number; // 68 PPM
  rejectionRatePercent: number; // 85.8%
  softenerResinSaltPercent: number; // 74%
  uvSterilizerDoseJoules: number; // 42 mJ/cm²
  status: 'optimal_purity' | 'filter_backwash_required';
}

export const MASTER_IOT_SENSORS: SalonIotSensorReading[] = [
  {
    sensorId: 'iot-h2o-soft',
    sensorTag: 'IOT-WATER-SOFT-01',
    metricName: 'Hair Basin Water Hardness (Soft Water)',
    currentValue: 3.2,
    unit: '°dH',
    targetSafeRange: '2.0 - 4.5 °dH',
    isNormal: true,
    facilityLocation: 'Backwash Bay (6 Takara Belmont Basins)',
    lastReadingTimestamp: 'Just now',
  },
  {
    sensorId: 'iot-tds',
    sensorTag: 'IOT-RO-PURITY-02',
    metricName: 'Reverse Osmosis Drinking & Tea Purity',
    currentValue: 68,
    unit: 'PPM',
    targetSafeRange: '50 - 90 PPM',
    isNormal: true,
    facilityLocation: 'Sanctuary Barista Pantry & Spa Hydrotherapy',
    lastReadingTimestamp: 'Just now',
  },
  {
    sensorId: 'iot-air-hepa',
    sensorTag: 'IOT-AIR-PM25-03',
    metricName: 'HEPA H14 Particulate Level (PM 2.5)',
    currentValue: 4.8,
    unit: 'µg/m³',
    targetSafeRange: '< 10 µg/m³',
    isNormal: true,
    facilityLocation: 'Main Balayage & Chemical Peeling Floor',
    lastReadingTimestamp: 'Just now',
  },
  {
    sensorId: 'iot-autoclave-temp',
    sensorTag: 'IOT-STERIL-134C',
    metricName: 'Euronda Class B Vacuum Chamber Core Temp',
    currentValue: 134.2,
    unit: '°C',
    targetSafeRange: '134.0 - 135.5 °C',
    isNormal: true,
    facilityLocation: 'Hospital-Grade Sterilization Asepsis Lab',
    lastReadingTimestamp: 'Just now',
  },
];

export const SAMPLE_DESALINATION_DATA: WaterDesalinationTelemetry = {
  systemTag: 'RO-DESAL-500LPH (Indiranagar Flagship)',
  feedWaterTdsPpm: 480,
  permeatePureWaterTdsPpm: 68,
  rejectionRatePercent: 85.8,
  softenerResinSaltPercent: 74,
  uvSterilizerDoseJoules: 42,
  status: 'optimal_purity',
};
