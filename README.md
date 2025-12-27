# AI Recipe Generator

An enterprise-grade AI-powered recipe generation application with web and mobile components.

## Architecture

- **Monorepo Structure**: Organized packages for shared code
- **Web App**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Mobile App**: Flutter with Dart, cross-platform support
- **AI Integration**: Groq (primary) and Gemini (fallback) APIs
- **Shared AI Package**: Reusable TypeScript AI client with enterprise features

## Features

### Core Functionality
- Generate recipes from ingredient lists
- User preference support (diet, spice level, meal type, cuisine)
- Intelligent AI fallback system
- Input validation and sanitization
- Comprehensive error handling

### Enterprise Features
- **Type Safety**: Full TypeScript coverage with strict types
- **Error Handling**: Graceful degradation, user-friendly messages
- **Performance**: Request timeouts, retries, caching
- **Security**: Input validation, rate limiting considerations
- **Monitoring**: Structured logging, performance metrics
- **Scalability**: Modular architecture, shared packages

## Tech Stack

### Frontend
- **Web**: Next.js 14, React 18, TypeScript
- **Mobile**: Flutter, Dart
- **Styling**: Tailwind CSS (web), Material Design (mobile)

### Backend
- **Framework**: Next.js API Routes
- **AI Services**: Groq API, Google Gemini API
- **Caching**: In-memory cache with TTL
- **Validation**: Server-side input validation

### Development
- **Language**: TypeScript, Dart
- **Package Management**: npm, pub
- **Linting**: ESLint, Flutter analyze
- **Testing**: Jest (planned), Flutter test (planned)

## Getting Started

### Prerequisites
- Node.js 18+
- Flutter SDK
- API keys for Groq and Gemini

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-recipe-app
   ```

2. **Install web dependencies**
   ```bash
   cd apps/web
   npm install
   ```

3. **Install mobile dependencies**
   ```bash
   cd ../mobile
   flutter pub get
   ```

4. **Configure environment variables**
   ```bash
   # apps/web/.env.local
   GROQ_API_KEY=your_groq_api_key
   GEMINI_API_KEY=your_gemini_api_key
   ```

5. **Run the applications**
   ```bash
   # Terminal 1: Web server
   cd apps/web && npm run dev

   # Terminal 2: Mobile app
   cd apps/mobile && flutter run
   ```

## API Documentation

### Generate Recipe
**Endpoint**: `POST /api/generate-recipe`

**Request Body**:
```json
{
  "ingredients": "chicken, rice, broccoli, garlic",
  "preferences": {
    "diet": "non-vegetarian",
    "spiceLevel": "medium",
    "mealType": "healthy",
    "cuisine": "italian",
    "servings": 4
  }
}
```

**Response**:
```json
{
  "success": true,
  "recipe": "**Chicken Risotto**\n\n**Description:** Creamy Italian rice dish...",
  "timestamp": "2025-12-16T10:30:00.000Z"
}
```

## Development Guidelines

### Code Quality
- Use TypeScript strict mode
- Implement comprehensive error handling
- Write self-documenting code with clear naming
- Add JSDoc comments for public APIs

### Error Handling
- Validate all inputs server-side
- Provide user-friendly error messages
- Log errors with context for debugging
- Implement graceful degradation

### Performance
- Cache AI responses to reduce API calls
- Implement request timeouts
- Use efficient data structures
- Monitor response times

### Security
- Validate and sanitize all inputs
- Use environment variables for secrets
- Implement rate limiting
- Avoid exposing sensitive information

## Testing

```bash
# Web tests (when implemented)
cd apps/web && npm test

# Mobile tests (when implemented)
cd apps/mobile && flutter test
```

## Deployment

### Web App
```bash
cd apps/web
npm run build
npm run start
```

### Mobile App
```bash
cd apps/mobile
flutter build apk  # Android
flutter build ios  # iOS
```

## Contributing

1. Follow the established code style
2. Add tests for new features
3. Update documentation
4. Ensure all checks pass

## License

[Add license information]