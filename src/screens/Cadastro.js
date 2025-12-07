import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import api from "../services/api";

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = async () => {
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      await api.post("/usuarios", { nome, email, senha });
      alert("Conta criada com sucesso!");
      navigation.navigate("Login");
    } catch (error) {
      alert("Erro ao salvar usuário");
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logoText}>CRIAR CONTA</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        placeholderTextColor="#555"
        onChangeText={setNome}
      />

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

      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Voltar</Text>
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
    fontSize: 32,
    color: "#0A4EFF",
    fontWeight: "bold",
    marginBottom: 30,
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
