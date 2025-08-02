import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming,
  withRepeat,
  withSequence,
  interpolate,
  Easing
} from 'react-native-reanimated';
import WeatherCard from '../components/WeatherCard';
import ForecastList from '../components/ForecastList';
import weatherService from '../services/weatherService';

const HomeScreen = ({ navigation }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const headerScale = useSharedValue(0.9);
  const headerOpacity = useSharedValue(0);
  const iconRotation = useSharedValue(0);

  useEffect(() => {
    // Animação de entrada do header
    headerScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    headerOpacity.value = withTiming(1, { duration: 600 });

    // Animação contínua do ícone
    iconRotation.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: headerScale.value }],
    opacity: headerOpacity.value,
  }));

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { 
        rotate: `${interpolate(iconRotation.value, [0, 1], [-3, 3])}deg` 
      }
    ],
  }));

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permissão Negada',
          'Precisamos da sua localização para mostrar o clima atual.',
          [{ text: 'OK' }]
        );
        return false;
      }
      return true;
    } catch (error) {
      console.error('Erro ao solicitar permissão:', error);
      return false;
    }
  };

  const getCurrentLocation = async () => {
    try {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) return;

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
    } catch (error) {
      console.error('Erro ao obter localização:', error);
      Alert.alert('Erro', 'Não foi possível obter sua localização.');
      return null;
    }
  };

  const fetchWeatherData = async (coords) => {
    try {
      console.log('HomeScreen - Buscando dados para:', coords);
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(coords.latitude, coords.longitude),
        weatherService.getHourlyForecast(coords.latitude, coords.longitude),
      ]);

      console.log('HomeScreen - Weather data:', weatherData);
      console.log('HomeScreen - Forecast data:', forecastData);

      setWeather(weatherData);
      setForecast(forecastData);
      setLocation(weatherData.name);
    } catch (error) {
      console.error('Erro ao buscar dados do clima:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados do clima.');
    }
  };

  const loadWeatherData = async () => {
    setLoading(true);
    const coords = await getCurrentLocation();
    if (coords) {
      await fetchWeatherData(coords);
    }
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWeatherData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadWeatherData();
  }, []);

  if (loading) {
    return (
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.loadingContainer}
      >
        <View style={styles.loadingContent}>
          <MaterialCommunityIcons name="weather-cloudy" size={80} color="white" />
          <Text style={styles.loadingText}>Carregando dados do clima...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={headerAnimatedStyle}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <Animated.View style={iconAnimatedStyle}>
                <MaterialCommunityIcons name="weather-partly-cloudy" size={32} color="white" />
              </Animated.View>
              <Text style={styles.headerTitle}>WeatherNow</Text>
            </View>
            <TouchableOpacity
              style={styles.forecastButton}
              onPress={() => navigation.navigate('Forecast')}
            >
              <MaterialCommunityIcons name="calendar-week" size={20} color="white" />
              <Text style={styles.forecastButtonText}>7 Dias</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <WeatherCard weather={weather} location={location} />
        <ForecastList forecast={forecast} />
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
    justifyContent: 'space-between',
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
  forecastButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  forecastButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
});

export default HomeScreen; 