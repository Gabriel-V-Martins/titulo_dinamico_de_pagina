import React, { useState, useEffect } from "react";

function TituloDinamico() {
  const [texto, setTexto] = useState("");

  // Atualiza o título da aba do navegador sempre que o texto mudar
  useEffect(() => {
    document.title = texto === "" ? "Título Dinâmico" : texto;
  }, [texto]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Título Dinâmico da Página</h1>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite algo..."
        style={{ padding: "8px", width: "250px", fontSize: "16px" }}
      />
      <p>Você digitou: {texto}</p>
    </div>
  );
}

export default TituloDinamico;
