import axios from "axios";

export async function buscarCEP(cep) {
    try {
        const endpoint = `https://brasilapi.com.br/api/cep/v1/${cep}`;
        const response = (await axios.get(endpoint, { timeout: 10000})).data;
        return response;
    } catch (error) {
        return { error: "CEP não encontrado: "+ error.message };
        
    }
   
}