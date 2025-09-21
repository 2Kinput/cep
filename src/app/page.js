"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

import Topo from "@/components/topo/topo";

import { buscarCEP } from "../../services/dados_api";

export default function Home() {
  const [cep, setCep] = useState("");
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);

  const exibeResultado = async () => {
    // remove qualquer caracter não numérico e valida comprimento
    const cepDigits = cep.toString().replace(/\D/g, "");
    if (cepDigits.length !== 8) {
      alert("CEP inválido! O CEP deve conter 8 dígitos.");
      setCep("");
      setResultado(null);
      return;
    }

    try {
      setLoading(true);
      const response = await buscarCEP(cepDigits);
      // receberá { error: '...' } em caso de falha conforme service
      setResultado(response);
    } catch (err) {
      setResultado({ error: "Erro ao buscar CEP: " + err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <Topo />
      <main className={styles.main}>
        <section className={styles.sessao1}>
          <h1>Digite o Cep desejado</h1>

          <div className={styles.boxInput}>
            <input
              type="text"
              inputMode="numeric"
              pattern="\d*"
              placeholder="Ex: 01001000"
              required
              value={cep}
              onChange={(e) => setCep(e.target.value)}
            />
            <button onClick={exibeResultado} disabled={loading}>
              {loading ? "Buscando..." : "Buscar"}
            </button>
          </div>

          {resultado && !resultado.error ? (
            <div className={styles.resultado}>
              <h2>Resultado:</h2>
              <p>Estado: {resultado.state}</p>
              <p>Cidade: {resultado.city}</p>
              <p>Endereço: {resultado.street}</p>
            </div>
          ) : resultado && resultado.error ? (
            <div className={styles.resultado}>
              <h2>Erro</h2>
              <p>{resultado.error}</p>
            </div>
          ) : null}

        </section>
      </main>

    </div>
  );
}
