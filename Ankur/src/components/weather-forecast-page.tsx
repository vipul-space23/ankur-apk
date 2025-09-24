import React from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, Eye, Umbrella } from 'lucide-react';
import { Language, Screen } from '../App';
import { AppHeader } from './app-header';

interface WeatherForecastPageProps {
  selectedLanguage: Language | null;
  onNavigate: (screen: Screen) => void;
  onLanguageChange: (language: Language) => void;
}

const weatherContent = {
  en: {
    title: "Weather Forecast",
    subtitle: "7-day agricultural forecast",
    currentWeather: "Current Weather",
    sevenDayForecast: "7-Day Forecast",
    temperature: "Temperature",
    humidity: "Humidity",
    windSpeed: "Wind Speed",
    visibility: "Visibility",
    rainChance: "Rain Chance",
    uvIndex: "UV Index",
    pressure: "Pressure",
    today: "Today",
    tomorrow: "Tomorrow",
    advice: "Agricultural Advice",
    advisoryTitle: "Farming Advisory",
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  },
  hi: {
    title: "मौसम पूर्वानुमान",
    subtitle: "7-दिन का कृषि पूर्वानुमान",
    currentWeather: "वर्तमान मौसम",
    sevenDayForecast: "7-दिन का पूर्वानुमान",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    windSpeed: "हवा की गति",
    visibility: "दृश्यता",
    rainChance: "बारिश की संभावना",
    uvIndex: "यूवी इंडेक्स",
    pressure: "दबाव",
    today: "आज",
    tomorrow: "कल",
    advice: "कृषि सलाह",
    advisoryTitle: "कृषि सलाहकार",
    days: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
    months: ["जन", "फर", "मार", "अप्र", "मई", "जून", "जुल", "अग", "सित", "अक्ट", "नव", "दिस"]
  }
};

// Mock weather data generator
const generateWeatherData = () => {
  const conditions = [
    { icon: Sun, name: 'Sunny', temp: [28, 35], rain: 5 },
    { icon: Cloud, name: 'Cloudy', temp: [24, 30], rain: 20 },
    { icon: CloudRain, name: 'Rainy', temp: [22, 28], rain: 85 }
  ];

  const sevenDayForecast = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const minTemp = condition.temp[0] + Math.floor(Math.random() * 3);
    const maxTemp = condition.temp[1] + Math.floor(Math.random() * 3);
    
    sevenDayForecast.push({
      date: date,
      day: date.getDay(),
      condition: condition.name,
      icon: condition.icon,
      minTemp,
      maxTemp,
      humidity: 60 + Math.floor(Math.random() * 30),
      windSpeed: 5 + Math.floor(Math.random() * 10),
      rainChance: condition.rain + Math.floor(Math.random() * 15) - 7
    });
  }
  
  return sevenDayForecast;
};

const getCurrentWeather = () => ({
  temperature: 32,
  humidity: 68,
  windSpeed: 12,
  visibility: 8.5,
  rainChance: 25,
  uvIndex: 7,
  pressure: 1013,
  condition: 'Partly Cloudy'
});

const getAgriculturalAdvice = (langCode: string) => {
  const advice = {
    en: [
      "Good weather for irrigation - water your crops in early morning",
      "High humidity expected - watch for fungal diseases",
      "Light winds favorable for spraying pesticides",
      "UV index is high - ensure adequate shade for livestock"
    ],
    hi: [
      "सिंचाई के लिए अच्छा मौसम - सुबह जल्दी फसलों को पानी दें",
      "उच्च आर्द्रता की उम्मीद - फंगल रोगों के लिए सावधान रहें",
      "कीटनाशक छिड़काव के लिए हल्की हवाएं अनुकूल हैं",
      "यूवी इंडेक्स उच्च है - पशुओं के लिए पर्याप्त छाया सुनिश्चित करें"
    ]
  };
  
  return advice[langCode as keyof typeof advice] || advice.en;
};

export function WeatherForecastPage({ selectedLanguage, onNavigate, onLanguageChange }: WeatherForecastPageProps) {
  const langCode = selectedLanguage?.code || 'en';
  const content = weatherContent[langCode as keyof typeof weatherContent] || weatherContent.en;
  
  const currentWeather = getCurrentWeather();
  const forecast = generateWeatherData();
  const agriculturalAdvice = getAgriculturalAdvice(langCode);

  const formatDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return content.today;
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return content.tomorrow;
    } else {
      return `${content.days[date.getDay()]} ${date.getDate()}`;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <AppHeader
        title={content.title}
        selectedLanguage={selectedLanguage}
        onLanguageChange={onLanguageChange}
        onBack={() => onNavigate('home')}
      />
      <div className="bg-blue-600 text-white px-6 pb-2">
        <p className="text-blue-100">{content.subtitle}</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto space-y-6">
        {/* Current Weather */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">{content.currentWeather}</h2>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Cloud className="w-16 h-16 text-blue-500" />
              <div>
                <div className="text-3xl font-bold text-gray-800">{currentWeather.temperature}°C</div>
                <div className="text-gray-600">{currentWeather.condition}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-blue-600 font-medium">{content.rainChance}</div>
              <div className="text-2xl font-bold text-blue-600">{currentWeather.rainChance}%</div>
            </div>
          </div>

          {/* Current Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Droplets className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">{content.humidity}</div>
                <div className="font-medium">{currentWeather.humidity}%</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Wind className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">{content.windSpeed}</div>
                <div className="font-medium">{currentWeather.windSpeed} km/h</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Eye className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">{content.visibility}</div>
                <div className="font-medium">{currentWeather.visibility} km</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Thermometer className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">{content.pressure}</div>
                <div className="font-medium">{currentWeather.pressure} hPa</div>
              </div>
            </div>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">{content.sevenDayForecast}</h2>
          
          <div className="space-y-3">
            {forecast.map((day, index) => {
              const IconComponent = day.icon;
              return (
                <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-12 text-sm font-medium text-gray-600">
                      {formatDate(day.date)}
                    </div>
                    <IconComponent className="w-6 h-6 text-blue-500" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{day.condition}</div>
                      <div className="text-sm text-gray-600 flex items-center space-x-4">
                        <span className="flex items-center">
                          <Droplets className="w-3 h-3 mr-1" />
                          {day.humidity}%
                        </span>
                        <span className="flex items-center">
                          <Umbrella className="w-3 h-3 mr-1" />
                          {Math.max(0, day.rainChance)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-800">{day.maxTemp}°</div>
                    <div className="text-sm text-gray-500">{day.minTemp}°</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Agricultural Advice */}
        <div className="bg-green-50 rounded-lg border border-green-200 p-6">
          <h2 className="text-xl font-bold text-green-800 mb-4 flex items-center">
            <Umbrella className="w-6 h-6 mr-2" />
            {content.advisoryTitle}
          </h2>
          
          <div className="space-y-3">
            {agriculturalAdvice.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-green-100">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}