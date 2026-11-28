import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export type SensorCardProps = {
  name: string;
  testID?: string;
  available: boolean | null;
  isActive: boolean;
  error: Error | null;
  /** Preformatted reading lines (e.g. "x: 0.12"). */
  values: string[];
  onToggle: () => void;
  showRaw?: boolean;
  rawJson?: string | null;
};

function availabilityLabel(available: boolean | null): string {
  if (available === null) {
    return 'Checking…';
  }
  return available ? 'Available' : 'Unavailable';
}

export function SensorCard({
  name,
  testID,
  available,
  isActive,
  error,
  values,
  onToggle,
  showRaw = false,
  rawJson = null,
}: SensorCardProps) {
  const canToggle = available === true && !error;

  return (
    <ThemedView style={styles.card} testID={testID ?? `sensor-card-${name}`}>
      <View style={styles.header}>
        <ThemedText type="subtitle" testID={`sensor-name-${name}`}>
          {name}
        </ThemedText>
        <ThemedText
          style={[
            styles.badge,
            available === true ? styles.badgeOk : available === false ? styles.badgeOff : null,
          ]}
          testID={`sensor-availability-${name}`}>
          {availabilityLabel(available)}
        </ThemedText>
      </View>

      {error ? (
        <ThemedText style={styles.error} testID={`sensor-error-${name}`}>
          {error.message}
        </ThemedText>
      ) : (
        <View style={styles.values} testID={`sensor-values-${name}`}>
          {values.length === 0 ? (
            <ThemedText style={styles.muted}>No data yet</ThemedText>
          ) : (
            values.map((line) => (
              <ThemedText key={line} style={styles.valueLine}>
                {line}
              </ThemedText>
            ))
          )}
        </View>
      )}

      {showRaw && rawJson ? (
        <ThemedText style={styles.raw} testID={`sensor-raw-${name}`}>
          {rawJson}
        </ThemedText>
      ) : null}

      <TouchableOpacity
        style={[styles.button, !canToggle && styles.buttonDisabled]}
        onPress={onToggle}
        disabled={!canToggle}
        testID={`sensor-toggle-${name}`}
        accessibilityRole="button"
        accessibilityLabel={`${isActive ? 'Stop' : 'Start'} ${name}`}>
        <ThemedText style={styles.buttonText}>{isActive ? 'Stop' : 'Start'}</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    fontSize: 12,
    opacity: 0.7,
  },
  badgeOk: {
    color: '#2e7d32',
    opacity: 1,
  },
  badgeOff: {
    color: '#c62828',
    opacity: 1,
  },
  values: {
    gap: 2,
  },
  valueLine: {
    fontSize: 14,
    fontVariant: ['tabular-nums'],
  },
  muted: {
    opacity: 0.5,
    fontSize: 14,
  },
  error: {
    color: '#c62828',
    fontSize: 14,
  },
  raw: {
    fontSize: 11,
    opacity: 0.6,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
