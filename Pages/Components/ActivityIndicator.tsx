import React, { useState } from "react";
import { View, ActivityIndicator, Pressable, Text, StyleSheet ,Alert} from "react-native";

export default function SpinnerExample() {
  const [loading, setLoading] = useState(false);

  const handleAction = () => {
    setLoading(true);

    // Simulate async operation
    setTimeout(() => {
      setLoading(false);
      Alert.alert("Action completed!");
    }, 2000);
  };

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#4CAF50" />}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
