import axios from 'axios';

const API_KEY = '5b49cfaab9fc6f0895026c33e547c402';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherService = {
  // Buscar clima atual
  getCurrentWeather: async (lat, lon) => {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric',
          lang: 'pt_br'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar clima atual:', error);
      throw error;
    }
  },

  // Buscar previsão por hora
  getHourlyForecast: async (lat, lon) => {
    try {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric',
          lang: 'pt_br'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar previsão por hora:', error);
      throw error;
    }
  },

  // Buscar qualidade do ar
  getAirQuality: async (lat, lon) => {
    try {
      const response = await axios.get(`${BASE_URL}/air_pollution`, {
        params: {
          lat,
          lon,
          appid: API_KEY
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar qualidade do ar:', error);
      throw error;
    }
  },

  // Buscar previsão de 7 dias
  getDailyForecast: async (lat, lon) => {
    try {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: 'metric',
          lang: 'pt_br',
          cnt: 56 // 7 dias * 8 previsões por dia
        }
      });
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar previsão diária:', error);
      throw error;
    }
  }
};

export default weatherService; 