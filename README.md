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

## CI/CD Pipeline

This project uses GitHub Actions for automated testing, building, and deployment.

### Workflows

#### 🔄 **Full CI/CD Pipeline** (`.github/workflows/ci.yml`)
- **Trigger**: Push/PR to `master`/`main` branches
- **Jobs**:
  - **Packages**: Test and build shared packages
  - **Web**: Test and build Next.js web app
  - **Mobile**: Test and build Flutter mobile app
  - **Deploy**: Deploy web app to Vercel (on main branch push)

#### 🌐 **Web App CI** (`.github/workflows/web-ci.yml`)
- **Trigger**: Changes to `apps/web/`, `packages/`, or workflow file
- **Checks**:
  - Install dependencies
  - Run linting
  - Run tests
  - Build application
  - Upload build artifacts

#### 📱 **Mobile App CI** (`.github/workflows/mobile-ci.yml`)
- **Trigger**: Changes to `apps/mobile/` or workflow file
- **Checks**:
  - Install Flutter SDK
  - Run `flutter analyze`
  - Run `flutter test`
  - Build APK and AAB
  - Upload build artifacts

#### 📦 **Shared Packages CI** (`.github/workflows/packages-ci.yml`)
- **Trigger**: Changes to `packages/` or workflow file
- **Matrix Strategy**: Tests both `shared-ai` and `shared-utils`
- **Checks**:
  - Install dependencies
  - Run linting
  - Run tests
  - Build packages
  - Upload build artifacts

### Setting Up Deployment

#### Vercel Deployment (Web App)
1. **Create Vercel account** and install Vercel CLI
2. **Connect GitHub repository** to Vercel
3. **Add secrets to GitHub**:
   ```bash
   # In GitHub repository settings → Secrets and variables → Actions
   VERCEL_TOKEN=your_vercel_token
   VERCEL_ORG_ID=your_org_id
   VERCEL_PROJECT_ID=your_project_id
   ```
4. **Configure Vercel project**:
   - Root directory: `apps/web`
   - Build command: `npm run build`
   - Output directory: `.next`

#### Mobile App Deployment
- **Android**: Download APK/AAB from GitHub Actions artifacts
- **iOS**: Configure App Store Connect and use `flutter build ios`

### Local Development with CI Checks

```bash
# Run web app checks locally
cd apps/web
npm run lint
npm test
npm run build

# Run mobile app checks locally
cd apps/mobile
flutter analyze
flutter test
flutter build apk

# Run shared package checks locally
cd packages/shared-ai
npm run lint
npm test
npm run build
```

### Branch Protection

Consider setting up branch protection rules:
1. Go to repository **Settings** → **Branches**
2. Add rule for `master`/`main` branch
3. Require **status checks** to pass before merging
4. Require **pull request reviews**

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