import { Magnetometer } from "expo-sensors";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [{ x, y, z }, setData] = useState({ x: 0, y: 0, z: 0 });
  const [subscription, setSubscription] = useState<any>(null);

  // Calculate compass heading (0-360 degrees, North = 0)
  const calculateHeading = (x: number, y: number) => {
    let heading = Math.atan2(y, x) * (180 / Math.PI);
    if (heading < 0) heading += 360;
    return heading.toFixed(0);
  };

  const heading = calculateHeading(x, y);

  const _subscribe = () => {
    const sub = Magnetometer.addListener((result) => {
      setData(result);
    });
    setSubscription(sub);
  };

  const _unsubscribe = () => {
    subscription?.remove();
    setSubscription(null);
  };

  useEffect(() => {
    _subscribe();
    return () => _unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 Magnetometer Sensor</Text>

      <View style={styles.dataContainer}>
        <Text style={styles.label}>X (East-West):</Text>
        <Text style={styles.value}>{x.toFixed(4)}</Text>

        <Text style={styles.label}>Y (North-South):</Text>
        <Text style={styles.value}>{y.toFixed(4)}</Text>

        <Text style={styles.label}>Z (Up-Down):</Text>
        <Text style={styles.value}>{z.toFixed(4)}</Text>
      </View>

      <Text style={styles.heading}>Compass Heading: {heading}°</Text>
      <Text style={styles.direction}>
        Direction: {getDirection(Number(heading))}
      </Text>

      <TouchableOpacity
        onPress={subscription ? _unsubscribe : _subscribe}
        style={[styles.button, subscription && styles.buttonActive]}
      >
        <Text style={styles.buttonText}>
          {subscription ? "⏹️ Stop Sensor" : "▶️ Start Sensor"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.info}>
        Move your phone around to see live changes!
      </Text>
    </View>
  );
}

function getDirection(heading: number) {
  if (heading >= 337.5 || heading < 22.5) return "North ↑";
  if (heading >= 22.5 && heading < 67.5) return "North-East ↗";
  if (heading >= 67.5 && heading < 112.5) return "East →";
  if (heading >= 112.5 && heading < 157.5) return "South-East ↘";
  if (heading >= 157.5 && heading < 202.5) return "South ↓";
  if (heading >= 202.5 && heading < 247.5) return "South-West ↙";
  if (heading >= 247.5 && heading < 292.5) return "West ←";
  return "North-West ↖";
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  },
  dataContainer: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: "100%",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  label: {
    fontSize: 18,
    color: "#666",
    marginTop: 10,
  },
  value: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#007AFF",
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 10,
  },
  direction: {
    fontSize: 24,
    color: "#333",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    width: "80%",
  },
  buttonActive: {
    backgroundColor: "#FF3B30",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    marginTop: 40,
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
});
