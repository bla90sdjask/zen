import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vinda ao ZEN</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Playlists")}>
        <Text style={styles.cardText}>Play no Humor</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>Planner Diário</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>Dicas de Produtividade</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#2196f3", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginVertical: 20 },
  card: {
    width: "90%",
    padding: 16,
    backgroundColor: "#c3e3fd",
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center"
  },
  cardText: { fontSize: 18, color: "#0A4EFF", fontWeight: "600" }
});
