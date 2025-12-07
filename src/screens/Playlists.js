import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Linking, StyleSheet, FlatList } from "react-native";
import api from "../services/api";

export default function Playlists() {
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    api.get("/playlists")
      .then(res => setPlaylists(res.data))
      .catch(err => console.log(err));
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => Linking.openURL(item.link)}>
      <Text style={styles.cardText}>{item.titulo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Playlists</Text>
      <FlatList
        data={playlists}
        keyExtractor={p => String(p.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#2196f3" },
  title: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12
  },
  cardText: { fontSize: 18, color: "#0A4EFF" }
});
