import { useCallback, useState } from 'react';

export type SensorUnits = 'metric' | 'imperial';

export type SensorSettings = {
  samplingRate: number;
  units: SensorUnits;
  showRaw: boolean;
  visualAlerts: boolean;
};

export const DEFAULT_SENSOR_SETTINGS: SensorSettings = {
  samplingRate: 50,
  units: 'metric',
  showRaw: false,
  visualAlerts: false,
};

export const UNITS_OPTIONS: ReadonlyArray<{ label: string; value: SensorUnits }> = [
  { label: 'Metric', value: 'metric' },
  { label: 'Imperial', value: 'imperial' },
];

export type UseSensorSettingsResult = {
  settings: SensorSettings;
  updateSetting: <K extends keyof SensorSettings>(key: K, value: SensorSettings[K]) => void;
  resetSettings: () => void;
  /** Sampling interval in ms derived from samplingRate (Hz). */
  updateIntervalMs: number;
  unitsOptions: typeof UNITS_OPTIONS;
};

/**
 * Local sensor display/sampling preferences.
 * Shared by the settings screen and sensor dashboard.
 */
export function useSensorSettings(
  initial: Partial<SensorSettings> = {}
): UseSensorSettingsResult {
  const [settings, setSettings] = useState<SensorSettings>({
    ...DEFAULT_SENSOR_SETTINGS,
    ...initial,
  });

  const updateSetting = useCallback(
    <K extends keyof SensorSettings>(key: K, value: SensorSettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings({ ...DEFAULT_SENSOR_SETTINGS, ...initial });
  }, [initial]);

  const updateIntervalMs =
    settings.samplingRate > 0 ? Math.round(1000 / settings.samplingRate) : 100;

  return {
    settings,
    updateSetting,
    resetSettings,
    updateIntervalMs,
    unitsOptions: UNITS_OPTIONS,
  };
}
