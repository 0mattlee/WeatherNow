import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import AirQualityCard from '../components/AirQualityCard';
import weatherService from '../services/weatherService';

const ForecastScreen = ({ navigation }) => {
  const [dailyForecast, setDailyForecast] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [sunrise, setSunrise] = useState(null);
  const [sunset, setSunset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'Clear':
        return 'weather-sunny';
      case 'Clouds':
        return 'weather-cloudy';
      case 'Rain':
        return 'weather-rainy';
      case 'Snow':
        return 'weather-snowy';
      case 'Thunderstorm':
        return 'weather-lightning-rainy';
      case 'Drizzle':
        return 'weather-rainy';
      case 'Mist':
      case 'Smoke':
      case 'Haze':
      case 'Dust':
      case 'Fog':
        return 'weather-fog';
      default:
        return 'weather-cloudy';
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão Negada', 'Precisamos da sua localização.');
        return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
    } catch (error) {
      console.error('Erro ao obter localização:', error);
      return null;
    }
  };

  const fetchForecastData = async (coords) => {
    try {
      const [forecastData, airQualityData] = await Promise.all([
        weatherService.getDailyForecast(coords.latitude, coords.longitude),
        weatherService.getAirQuality(coords.latitude, coords.longitude),
      ]);

      // Processar dados de 7 dias
      const dailyData = [];
      const seenDates = new Set();
      
      forecastData.list.forEach(item => {
        const date = new Date(item.dt * 1000).toDateString();
        if (!seenDates.has(date) && dailyData.length < 7) {
          seenDates.add(date);
          dailyData.push(item);
        }
      });

      setDailyForecast(dailyData);
      setAirQuality(airQualityData);

      // Pegar sunrise/sunset do primeiro dia
      if (dailyData.length > 0) {
        setSunrise(dailyData[0].sys.sunrise);
        setSunset(dailyData[0].sys.sunset);
      }
    } catch (error) {
      console.error('Erro ao buscar dados de previsão:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados de previsão.');
    }
  };

  const loadForecastData = async () => {
    setLoading(true);
    const coords = await getCurrentLocation();
    if (coords) {
      await fetchForecastData(coords);
    }
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadForecastData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadForecastData();
  }, []);

  if (loading) {
    return (
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.loadingContainer}
      >
        <View style={styles.loadingContent}>
          <MaterialCommunityIcons name="calendar-week" size={80} color="white" />
          <Text style={styles.loadingText}>Carregando previsão...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <MaterialCommunityIcons name="calendar-week" size={32} color="white" />
            <Text style={styles.headerTitle}>Previsão 7 Dias</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.forecastContainer}>
          {dailyForecast.map((day, index) => (
            <LinearGradient
              key={index}
              colors={['#667eea', '#764ba2']}
              style={styles.forecastCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.dayText}>{formatDate(day.dt)}</Text>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons
                  name={getWeatherIcon(day.weather[0].main)}
                  size={48}
                  color="white"
                />
              </View>
              <Text style={styles.temperatureText}>
                {Math.round(day.main.temp)}°
              </Text>
              <Text style={styles.descriptionText}>
                {day.weather[0].description}
              </Text>
              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Máx</Text>
                  <Text style={styles.detailText}>
                    {Math.round(day.main.temp_max)}°
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Mín</Text>
                  <Text style={styles.detailText}>
                    {Math.round(day.main.temp_min)}°
                  </Text>
                </View>
              </View>
            </LinearGradient>
          ))}
        </View>

        <AirQualityCard
          airQuality={airQuality}
          sunrise={sunrise}
          sunset={sunset}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9ff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: 'white',
    marginTop: 20,
    fontWeight: '500',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    elevation: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 12,
  },
  scrollView: {
    flex: 1,
  },
  forecastContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  forecastCard: {
    borderRadius: 25,
    padding: 25,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  dayText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  temperatureText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 20,
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default ForecastScreen; 