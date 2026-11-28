import { Barometer, type BarometerMeasurement } from 'expo-sensors';

import {
  useDeviceSensor,
  type SensorHookResult,
  type UseDeviceSensorOptions,
} from '@/hooks/use-device-sensor';

export type { BarometerMeasurement };

export function useBarometer(
  options?: UseDeviceSensorOptions
): SensorHookResult<BarometerMeasurement> {
  return useDeviceSensor(Barometer, options);
}
