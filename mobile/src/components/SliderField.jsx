// doc here : https://www.npmjs.com/package/@react-native-community/slider
import Slider from "@react-native-community/slider";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function SliderField({
  label,
  startValue,
  onValueChange,
  onSlidingComplete,
  min = 0,
  max = 100,
  step = 1,
  unit = "km",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {startValue} {unit}
        </Text>
      </View>

      <Slider
        style={styles.slider}
        value={startValue}
        onValueChange={onValueChange}
        onSlidingComplete={onSlidingComplete}
        minimumValue={min}
        maximumValue={max}
        step={step}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
      />

      <View style={styles.row}>
        <Text style={styles.limit}>
          {min} {unit}
        </Text>
        <Text style={styles.limit}>
          {max} {unit}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  label: { fontSize: 14, fontWeight: "600", color: colors.text },
  value: { fontSize: 14, fontWeight: "700", color: colors.primary },
  slider: { width: "100%", height: 40 },
  limit: { fontSize: 12, color: colors.placeholder },
});
