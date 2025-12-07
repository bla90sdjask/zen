import axios from "axios";

/*
  Ajuste baseURL conforme seu ambiente:
  - Durante desenvolvimento com expo em dispositivo físico: use http://SEU_IP:3000
  - Em Android emulator (AVD): use http://10.0.2.2:3000
  - Em iOS simulator: localhost funciona
*/

const api = axios.create({
  baseURL: "http://192.168.0.104:3000" // altere se necessário
});

export default api;
