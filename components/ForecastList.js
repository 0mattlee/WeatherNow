import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming
} from 'react-native-reanimated';

const ForecastList = ({ forecast }) => {
  const titleScale = useSharedValue(0);
  const titleOpacity = useSharedValue(0);

  useEffect(() => {
    // Animação do título
    titleScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    titleOpacity.value = withTiming(1, { duration: 600 });
  }, [forecast]);

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: titleScale.value }],
    opacity: titleOpacity.value,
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

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Debug para verificar os dados
  console.log('ForecastList - forecast:', forecast);
  console.log('ForecastList - forecast.list:', forecast?.list);

  if (!forecast || !forecast.list) {
    console.log('ForecastList - Retornando null, dados não disponíveis');
    return null;
  }

  // Pegar apenas as próximas 24 horas (8 previsões de 3 em 3 horas)
  const hourlyForecast = forecast.list.slice(0, 8);
  console.log('ForecastList - hourlyForecast:', hourlyForecast.length);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.titleContainer, titleAnimatedStyle]}>
        <MaterialCommunityIcons name="clock-outline" size={24} color="#667eea" />
        <Text style={styles.title}>Previsão por Hora</Text>
      </Animated.View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {hourlyForecast.map((item, index) => (
          <LinearGradient
            key={index}
            colors={['#667eea', '#764ba2']}
            style={styles.forecastItem}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.time}>{formatTime(item.dt)}</Text>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name={getWeatherIcon(item.weather[0].main)}
                size={36}
                color="white"
              />
            </View>
            <Text style={styles.temperature}>{Math.round(item.main.temp)}°</Text>
            <Text style={styles.description}>{item.weather[0].description}</Text>
          </LinearGradient>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#667eea',
    marginLeft: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  forecastItem: {
    alignItems: 'center',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 8,
    minWidth: 100,
    elevation: 6,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  temperature: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  description: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    textTransform: 'capitalize',
    lineHeight: 14,
  },
});

export default ForecastList; 