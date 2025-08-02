import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const AirQualityCard = ({ airQuality, sunrise, sunset }) => {
  const getAirQualityLevel = (aqi) => {
    switch (aqi) {
      case 1:
        return { level: 'Boa', color: '#4CAF50', description: 'Qualidade do ar satisfatória' };
      case 2:
        return { level: 'Moderada', color: '#FF9800', description: 'Algumas pessoas podem ser sensíveis' };
      case 3:
        return { level: 'Ruim', color: '#F44336', description: 'Algumas pessoas podem ter problemas' };
      case 4:
        return { level: 'Muito Ruim', color: '#9C27B0', description: 'Muitas pessoas podem ter problemas' };
      case 5:
        return { level: 'Perigosa', color: '#7B1FA2', description: 'Toda a população pode ser afetada' };
      default:
        return { level: 'Desconhecida', color: '#9E9E9E', description: 'Dados não disponíveis' };
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const qualityInfo = airQuality ? getAirQualityLevel(airQuality.list[0].main.aqi) : null;

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <MaterialCommunityIcons name="information-outline" size={24} color="#667eea" />
        <Text style={styles.title}>Informações Adicionais</Text>
      </View>
      
      {airQuality && (
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.airQualityCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.airQualityHeader}>
            <View style={styles.airQualityIconContainer}>
              <MaterialCommunityIcons name="air-filter" size={28} color="white" />
            </View>
            <Text style={styles.airQualityTitle}>Qualidade do Ar</Text>
          </View>
          <View style={styles.airQualityInfo}>
            <Text style={[styles.airQualityLevel, { color: qualityInfo.color }]}>
              {qualityInfo.level}
            </Text>
            <Text style={styles.airQualityDescription}>{qualityInfo.description}</Text>
          </View>
        </LinearGradient>
      )}

      {(sunrise || sunset) && (
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.sunInfo}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.sunHeader}>
            <MaterialCommunityIcons name="weather-sunny" size={24} color="white" />
            <Text style={styles.sunTitle}>Horários do Sol</Text>
          </View>
          <View style={styles.sunTimes}>
            {sunrise && (
              <View style={styles.sunTimeItem}>
                <View style={styles.sunIconContainer}>
                  <MaterialCommunityIcons name="weather-sunny" size={20} color="#FF9800" />
                </View>
                <Text style={styles.sunTimeLabel}>Nascer</Text>
                <Text style={styles.sunTimeText}>{formatTime(sunrise)}</Text>
              </View>
            )}
            {sunset && (
              <View style={styles.sunTimeItem}>
                <View style={styles.sunIconContainer}>
                  <MaterialCommunityIcons name="weather-night" size={20} color="#FF5722" />
                </View>
                <Text style={styles.sunTimeLabel}>Pôr</Text>
                <Text style={styles.sunTimeText}>{formatTime(sunset)}</Text>
              </View>
            )}
          </View>
        </LinearGradient>
      )}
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
  airQualityCard: {
    borderRadius: 25,
    padding: 25,
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  airQualityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  airQualityIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  airQualityTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  airQualityInfo: {
    alignItems: 'center',
  },
  airQualityLevel: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  airQualityDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 20,
  },
  sunInfo: {
    borderRadius: 25,
    padding: 25,
    marginHorizontal: 16,
    elevation: 8,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  sunHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sunTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 12,
  },
  sunTimes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sunTimeItem: {
    alignItems: 'center',
    flex: 1,
  },
  sunIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  sunTimeLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
    marginBottom: 4,
  },
  sunTimeText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default AirQualityCard; 