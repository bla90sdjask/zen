import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import api from "../services/api";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.get("/usuarios");
      const user = res.data.find(u => u.email === email && u.senha === senha);

      if (user) {
        navigation.navigate("Home", { userId: user.id });
      } else {
        alert("Email ou senha incorretos");
      }
    } catch (error) {
      alert("Erro ao conectar ao servidor");
    }
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.logoText}>ZEN</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#555"
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#555"
        secureTextEntry
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#E3F2FD"
  },

  logoText: {
    fontSize: 60,
    color: "#0A4EFF",
    fontWeight: "bold",
    marginBottom: 40,
  },

  input: {
    width: "80%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#90CAF9",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#BBDEFB",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    marginTop: 10
  },

  buttonText: { 
    color: "#0A4EFF", 
    fontSize: 16,
    fontWeight: "bold"
  },

  link: { 
    marginTop: 20, 
    color: "#0A4EFF",
    fontSize: 16 
  }
});
