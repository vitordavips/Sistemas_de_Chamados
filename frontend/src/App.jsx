// frontend/src/App.jsx
// ---------------------------------------------------------------------------
// Componente principal do frontend React.
// Faz uma chamada GET para o endpoint /health do backend e exibe o status.
// ---------------------------------------------------------------------------

import { useState, useEffect } from "react";
import axios from "axios";

// URL base da API: usa variável de ambiente do Vite ou fallback para localhost
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function App() {
  // Estado para armazenar o status da API
  const [status, setStatus] = useState("carregando...");
  // Estado para armazenar mensagens de erro, se houver
  const [erro, setErro] = useState(null);

  // ---------------------------------------------------------------------------
  // Hook executado na montagem do componente.
  // Faz a requisição GET para /health e atualiza o estado.
  // ---------------------------------------------------------------------------
  useEffect(() => {
    axios
      .get(`${API_URL}/health`)
      .then((resposta) => {
        // Se a requisição for bem-sucedida, atualiza o status
        setStatus(resposta.data.status || "ok");
      })
      .catch((err) => {
        // Em caso de erro, armazena a mensagem e atualiza o status
        setErro(err.message);
        setStatus("erro");
      });
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Sistema de Chamados</h1>
      <h2>Status da API</h2>
      {/* Exibe o status retornado pelo backend */}
      <p>
        <strong>Status:</strong> {status}
      </p>
      {/* Exibe mensagem de erro, se existir */}
      {erro && (
        <p style={{ color: "red" }}>
          <strong>Erro:</strong> {erro}
        </p>
      )}
    </div>
  );
}

export default App;
