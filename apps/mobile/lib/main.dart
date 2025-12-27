import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AI Recipe Generator',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const MyHomePage(title: 'AI Recipe Generator'),
    );
  }
}

class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key, required this.title});

  // This widget is the home page of your application. It is stateful, meaning
  // that it has a State object (defined below) that contains fields that affect
  // how it looks.

  // This class is the configuration for the state. It holds the values (in this
  // case the title) provided by the parent (in this case the App widget) and
  // used by the build method of the State. Fields in a Widget subclass are
  // always marked "final".

  final String title;

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  final TextEditingController _ingredientsController = TextEditingController();
  String _ingredients = '';
  String _result = '';
  bool _isLoading = false;

  void _generateRecipe() async {
    if (_ingredients.trim().isEmpty) {
      setState(() => _result = 'Please enter some ingredients first.');
      return;
    }

    setState(() => _isLoading = true);

    try {
      String baseUrl;
      if (kIsWeb) {
        baseUrl = 'http://localhost:3000';
      } else {
        baseUrl = 'http://10.0.2.2:3000'; // Android emulator
      }

      final response = await http
          .post(
            Uri.parse('$baseUrl/api/generate-recipe'),
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
            body: jsonEncode({
              'ingredients': _ingredients.trim(),
              // Add preferences here later
            }),
          )
          .timeout(const Duration(seconds: 30));

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        if (data['success'] == true && data['recipe'] != null) {
          setState(() => _result = data['recipe']);
        } else {
          setState(
            () => _result =
                'Failed to generate recipe: ${data['error'] ?? 'Unknown error'}',
          );
        }
      } else {
        // Try to parse error from response
        try {
          final errorData = jsonDecode(response.body);
          setState(
            () => _result =
                'Error: ${errorData['error'] ?? 'HTTP ${response.statusCode}'}',
          );
        } catch (_) {
          setState(() => _result = 'Server error: HTTP ${response.statusCode}');
        }
      }

      setState(
        () => _result =
            'Request timed out. Please check your connection and try again.',
      );
    } on SocketException catch (_) {
      setState(
        () => _result = 'Network error. Please check your internet connection.',
      );
    } on FormatException catch (_) {
      setState(
        () => _result = 'Invalid response from server. Please try again.',
      );
    } catch (e) {
      setState(() => _result = 'An unexpected error occurred: ${e.toString()}');
    } finally {
      setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Theme.of(context).colorScheme.inversePrimary,
        title: Text(widget.title),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            const Text(
              'Enter ingredients (comma-separated):',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w500),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _ingredientsController,
              onChanged: (value) {
                setState(() {
                  _ingredients = value;
                });
              },
              maxLength: 1000,
              maxLines: 3,
              decoration: InputDecoration(
                border: const OutlineInputBorder(),
                hintText: 'e.g., chicken, rice, broccoli, garlic, salt, pepper',
                contentPadding: const EdgeInsets.symmetric(
                  horizontal: 12,
                  vertical: 8,
                ),
                helperText: '${_ingredients.length}/1000 characters',
                helperStyle: TextStyle(
                  color: _ingredients.length > 900
                      ? Colors.orange
                      : Colors.grey,
                ),
              ),
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _ingredients.isNotEmpty && !_isLoading
                    ? _generateRecipe
                    : null,
                child: Text(_isLoading ? 'Generating...' : 'Generate Recipe'),
              ),
            ),
            const SizedBox(height: 24),
            if (_result.isNotEmpty) ...[
              const Text(
                'Generated Recipe:',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 8),
              Expanded(
                child: SingleChildScrollView(
                  child: Text(_result, style: const TextStyle(fontSize: 14)),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  @override
  void dispose() {
    _ingredientsController.dispose();
    super.dispose();
  }
}
