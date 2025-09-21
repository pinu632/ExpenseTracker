// Separator.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Separator() {
  return (
    <View style={styles.container}>
      <View style={styles.line}></View>
      <Text style={styles.text}>or</Text>
      <View style={styles.line}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",     // horizontal layout
    alignItems: "center",     // vertical alignment
    marginVertical: 20,       // spacing around separator
  },
  line: {
    flex: 1,                  // line stretches to fill space
    height: 1,                // line thickness
    backgroundColor: "#ccc",  // line color
  },
  text: {
    marginHorizontal: 10,     // spacing around "or"
    color: "#555",            // text color
   
  },
});
