import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming
} from 'react-native-reanimated';

const WeatherCard = ({ weather, location }) => {
  const cardScale = useSharedValue(0.8);
  const cardOpacity = useSharedValue(0);
  const iconScale = useSharedValue(0);
  const temperatureScale = useSharedValue(0);

  useEffect(() => {
    // Animação de entrada do card
    cardScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    cardOpacity.value = withTiming(1, { duration: 600 });

    // Animação do ícone
    setTimeout(() => {
      iconScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    }, 200);

    // Animação da temperatura
    setTimeout(() => {
      temperatureScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    }, 400);
  }, [weather]);

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    opacity: cardOpacity.value,
  }));

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const temperatureAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: temperatureScale.value }],
  }));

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
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
  };

  if (!weather) return null;

  return (
    <Animated.View style={cardAnimatedStyle}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <MaterialCommunityIcons name="map-marker" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.location}>{location}</Text>
          </View>
          <Text style={styles.date}>{formatDate(weather.dt)}</Text>
        </View>

        <View style={styles.mainInfo}>
          <Animated.View style={[styles.iconContainer, iconAnimatedStyle]}>
            <MaterialCommunityIcons
              name={getWeatherIcon(weather.weather[0].main)}
              size={100}
              color="white"
            />
          </Animated.View>
          <Animated.View style={[styles.temperatureContainer, temperatureAnimatedStyle]}>
            <Text style={styles.temperature}>{Math.round(weather.main.temp)}°</Text>
            <Text style={styles.description}>{weather.weather[0].description}</Text>
          </Animated.View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <View style={styles.detailIconContainer}>
              <MaterialCommunityIcons name="thermometer" size={20} color="white" />
            </View>
            <Text style={styles.detailLabel}>Máxima</Text>
            <Text style={styles.detailValue}>{Math.round(weather.main.temp_max)}°</Text>
          </View>
          <View style={styles.detailItem}>
            <View style={styles.detailIconContainer}>
              <MaterialCommunityIcons name="thermometer-low" size={20} color="white" />
            </View>
            <Text style={styles.detailLabel}>Mínima</Text>
            <Text style={styles.detailValue}>{Math.round(weather.main.temp_min)}°</Text>
          </View>
          <View style={styles.detailItem}>
            <View style={styles.detailIconContainer}>
              <MaterialCommunityIcons name="water-percent" size={20} color="white" />
            </View>
            <Text style={styles.detailLabel}>Umidade</Text>
            <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 25,
    padding: 25,
    margin: 16,
    elevation: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  location: {
    fontSize: 22,
    fontWeight: '600',
    color: 'white',
    marginLeft: 6,
    textAlign: 'center',
  },
  date: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '400',
  },
  mainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  temperatureContainer: {
    alignItems: 'center',
    flex: 1,
  },
  temperature: {
    fontSize: 56,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textTransform: 'capitalize',
    marginTop: 4,
    fontWeight: '500',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  detailValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WeatherCard; 