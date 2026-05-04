import 'package:http/http.dart' as http;
import 'dart:convert';

class WeatherService {
  final String baseUrl = 'https://api.open-meteo.com/v1/forecast';

  Future<Map<String, dynamic>> fetchWeather() async {
    final response = await http.get(Uri.parse(
      '$baseUrl?latitude=6.1375&longitude=1.2123&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto',
    ));

    if (response.statusCode == 200) {
      return json.decode(response.body) as Map<String, dynamic>;
    } else {
      throw Exception('Échec du chargement des données météo');
    }
  }
}
