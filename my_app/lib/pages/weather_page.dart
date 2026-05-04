import 'package:flutter/material.dart';

import '../services/weather_service.dart';
import '../utils/weather_description.dart';

class WeatherPage extends StatefulWidget {
  const WeatherPage({super.key, required this.onToggleTheme});

  final VoidCallback onToggleTheme;

  @override
  State<WeatherPage> createState() => _WeatherPageState();
}

class _WeatherPageState extends State<WeatherPage> {
  late Future<Map<String, dynamic>> futureWeather;

  @override
  void initState() {
    super.initState();
    futureWeather = WeatherService().fetchWeather();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Météo Lomé'),
        actions: [
          IconButton(
            icon: const Icon(Icons.brightness_6),
            onPressed: widget.onToggleTheme,
            tooltip: 'Changer de thème',
          ),
        ],
      ),
      body: FutureBuilder<Map<String, dynamic>>(
        future: futureWeather,
        builder: (context, snapshot) {
          if (snapshot.hasData) {
            final data = snapshot.data!;
            final current = _getCurrentWeather(data);
            final forecast = _getForecast(data);
            return Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Météo Actuelle',
                    style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 10),
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(16.0),
                      child: Column(
                        children: [
                          Text(
                            '${current['temperature']}°C',
                            style: const TextStyle(fontSize: 48),
                          ),
                          Text(current['description']),
                          Text('Humidité: ${current['humidity']}%'),
                          Text('Précipitation: ${current['precipitation']}%'),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 20),
                  const Text(
                    'Prévisions 7 jours',
                    style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 10),
                  Expanded(
                    child: ListView.builder(
                      itemCount: forecast.length,
                      itemBuilder: (context, index) {
                        final day = forecast[index];
                        return Card(
                          child: ListTile(
                            title: Text(day['date']),
                            subtitle: Text(day['description']),
                            trailing: Text('${day['minTemp']}° / ${day['maxTemp']}°'),
                          ),
                        );
                      },
                    ),
                  ),
                ],
              ),
            );
          } else if (snapshot.hasError) {
            return Center(child: Text('Erreur: ${snapshot.error}'));
          }
          return const Center(child: CircularProgressIndicator());
        },
      ),
    );
  }

  Map<String, dynamic> _getCurrentWeather(Map<String, dynamic> data) {
    final hourly = data['hourly'];
    final temperatures = hourly['temperature_2m'] as List;
    final humidities = hourly['relative_humidity_2m'] as List;
    final precipitations = hourly['precipitation_probability'] as List;
    final codes = hourly['weather_code'] as List;

    return {
      'temperature': temperatures[0],
      'humidity': humidities[0],
      'precipitation': precipitations[0],
      'description': getWeatherDescription(codes[0]),
    };
  }

  List<Map<String, dynamic>> _getForecast(Map<String, dynamic> data) {
    final daily = data['daily'];
    final dates = daily['time'] as List;
    final maxTemps = daily['temperature_2m_max'] as List;
    final minTemps = daily['temperature_2m_min'] as List;
    final codes = daily['weather_code'] as List;

    List<Map<String, dynamic>> forecast = [];
    for (int i = 0; i < dates.length; i++) {
      forecast.add({
        'date': dates[i],
        'maxTemp': maxTemps[i],
        'minTemp': minTemps[i],
        'description': getWeatherDescription(codes[i]),
      });
    }
    return forecast;
  }
}
