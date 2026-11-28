import { Magnetometer, type MagnetometerMeasurement } from 'expo-sensors';

import {
  useDeviceSensor,
  type SensorHookResult,
  type UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

export type { MagnetometerMeasurement };

export function useMagnetometer(
  options?: UseDeviceSensorOptions
): SensorHookResult<MagnetometerMeasurement> {
  return useDeviceSensor(Magnetometer, options);
}
