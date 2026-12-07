import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';


//Made by AI
export default function StepProgress({ step, total = 3 }) {
  return (
    <View style={styles.row}>
      <View style={styles.bars}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={[styles.bar, i < step && styles.barActive]} />
        ))}
      </View>
      <Text style={styles.label}>
        Étape {step}/{total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  bars: { flex: 1, flexDirection: 'row', gap: 8 },
  bar: { flex: 1, height: 5, borderRadius: 3, backgroundColor: colors.track },
  barActive: { backgroundColor: colors.primary },
  label: { marginLeft: 12, fontSize: 13, fontWeight: '600', color: colors.primary },
});