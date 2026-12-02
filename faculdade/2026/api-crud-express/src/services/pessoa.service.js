//1. primeiro lugar a mexer pq é o lugar que ficam os serviços da aplicação, onde ficam as funções que vão fazer a requisição para a API externa e retornar os dados para o controller



const axios = require('axios');
const api = require('../api');

module.exports = {

// esse vai ser o serviço em que vou buscar todas as pessoas, e ele vai ser chamado no controller, e o controller vai ser chamado na rota
  findAll: async () => {
    try {
      const response = await api.get('/pessoas'); 
      return response.data;
    } catch (error) {
      throw error;
    }
  },

// aqui é onde vai puxar pelo id
 findById: async (id) => {
    try {
      const response = await api.get(`/pessoas/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // a criação da pessoa
  create: async (novaPessoa) => {
    try {
      const response = await api.post('/pessoas', novaPessoa);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

    attPorId: async (id, pessoa) => {
    try {
      const response = await api.put(`/pessoas/${id}`, pessoa);
      return response.data;
    } catch (error) {
      throw error;
    }
  },


    apagaPeloId: async (id) => {
    try {
      const response = await api.delete(`/pessoas/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  } 

}