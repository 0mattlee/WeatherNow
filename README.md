# 🌤️ WeatherNow

Um aplicativo mobile moderno de previsão do tempo desenvolvido em React Native com Expo, inspirado em design com gradiente roxo e ícones coloridos.

## ✨ Funcionalidades

### 🧭 Tela de Boas-Vindas
- Logo com ícone de nuvem com chuva
- Texto "Weather Forecasts"
- Botão "Get Start" para navegar para a tela principal

### 📱 Tela Principal
- **Clima atual**: temperatura, ícone de condição, data e localização
- **Detalhes**: precipitação, temperatura máxima e mínima, umidade
- **Previsão por hora**: gráfico horizontal com próximas 24 horas
- **Pull-to-refresh**: atualiza dados deslizando para baixo

### 📅 Tela de Previsão Estendida
- **Previsão 7 dias**: com ícones e temperaturas
- **Qualidade do ar**: índice de poluição atmosférica
- **Horários do sol**: nascer e pôr do sol
- **Informações detalhadas**: máximas e mínimas diárias

## 🛠️ Tecnologias Utilizadas

- **React Native** com **Expo**
- **React Navigation** para navegação entre telas
- **Expo Location** para geolocalização
- **Axios** para requisições HTTP
- **OpenWeatherMap API** para dados meteorológicos
- **Expo Linear Gradient** para gradientes
- **React Native Vector Icons** para ícones
- **Moment.js** para formatação de datas

## 📦 Instalação

1. **Clone o repositório**:
```bash
git clone <url-do-repositorio>
cd WeatherNow
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Execute o projeto**:
```bash
# Para Android
npm run android

# Para iOS (apenas macOS)
npm run ios

# Para web
npm run web
```

## 🔧 Configuração da API

O app utiliza a **OpenWeatherMap API** com a chave: `5b49cfaab9fc6f0895026c33e547c402`

### Endpoints utilizados:
- **Clima atual**: `https://api.openweathermap.org/data/2.5/weather`
- **Previsão por hora**: `https://api.openweathermap.org/data/2.5/forecast`
- **Qualidade do ar**: `https://api.openweathermap.org/data/2.5/air_pollution`

## 📱 Permissões Necessárias

O app solicita permissão de **localização** para:
- Obter coordenadas GPS do usuário
- Buscar dados meteorológicos da localização atual
- Mostrar informações personalizadas por região

## 🎨 Design System

### Cores Principais:
- **Gradiente roxo**: `#667eea` → `#764ba2`
- **Texto branco**: `rgba(255, 255, 255, 0.9)`
- **Fundo**: `#f5f5f5`

### Componentes:
- **Cards com gradiente** e sombras
- **Ícones coloridos** do Material Community
- **Tipografia moderna** com pesos variados
- **Animações suaves** e transições

## 📂 Estrutura do Projeto

```
WeatherNow/
├── assets/                 # Imagens e recursos
├── components/             # Componentes reutilizáveis
│   ├── WeatherCard.js     # Card do clima atual
│   ├── ForecastList.js    # Lista de previsão por hora
│   └── AirQualityCard.js  # Informações de qualidade do ar
├── screens/               # Telas do aplicativo
│   ├── WelcomeScreen.js   # Tela de boas-vindas
│   ├── HomeScreen.js      # Tela principal
│   └── ForecastScreen.js  # Tela de previsão estendida
├── services/              # Serviços e APIs
│   └── weatherService.js  # Integração com OpenWeatherMap
├── App.js                 # Componente principal
├── app.json              # Configuração do Expo
└── README.md             # Documentação
```

## 🚀 Como Usar

1. **Primeira execução**: O app solicita permissão de localização
2. **Tela de boas-vindas**: Toque em "Get Start" para começar
3. **Tela principal**: Visualize clima atual e previsão por hora
4. **Previsão estendida**: Toque em "7 Dias" para ver previsão completa
5. **Atualizar dados**: Deslize para baixo para atualizar informações

## 🔍 Funcionalidades Técnicas

### Geolocalização
- Solicita permissão de localização
- Obtém coordenadas GPS precisas
- Fallback para localização padrão se necessário

### Cache e Performance
- Dados são buscados em tempo real
- Pull-to-refresh para atualizações
- Loading states para melhor UX

### Tratamento de Erros
- Alertas informativos para erros de rede
- Fallbacks para dados indisponíveis
- Mensagens em português

## 📱 Compatibilidade

- **Android**: 5.0+ (API 21+)
- **iOS**: 11.0+
- **Expo SDK**: 53.0.0

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Entre em contato através do email: [seu-email@exemplo.com]

---

**Desenvolvido com ❤️ usando React Native e Expo** 