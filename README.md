# Enterprise Mobile

A production-oriented React Native mobile application built with Expo, Expo Router, and JavaScript/JSX.

This repository is structured to support collaborative development, testing, code review, CI/CD, and deployment for iOS and Android.

---

## 🚀 Technology Stack

### Mobile

- React Native
- Expo SDK 57
- Expo Router
- JavaScript / JSX

### Native Capabilities

- React Native Maps
- Expo Image Picker
- React Native Reanimated
- React Native Gesture Handler
- Expo Vector Icons

### Engineering

- Git
- GitHub
- GitHub Actions
- ESLint
- Prettier
- Automated testing
- EAS Build

---

## 📱 Supported Platforms

- iOS
- Android

---

## 🏗️ Architecture

The application follows a layered structure:

```text
app/
    Expo Router navigation

src/
    Application code

tests/
    Automated tests

docs/
    Engineering documentation

.github/
    Collaboration and CI/CD

Application architecture
                    Mobile Application
                           │
             ┌─────────────┴─────────────┐
             │                           │
        Navigation                  Application
             │                           │
           app/                         src/
             │                           │
      Expo Router              ┌─────────┼─────────┐
                              │         │         │
                         Features  Components Services
                              │         │         │
                              └─────────┼─────────┘
                                        │
                                      State
                                        │
                                      APIs

                                      Project Structure
enterprise-mobile/
│
├── app/                         # Expo Router routes
│
├── src/                         # Application source code
│   ├── components/              # Reusable UI components
│   ├── config/                  # Application configuration
│   ├── constants/               # Shared constants
│   ├── features/                # Business features
│   ├── hooks/                   # Custom React hooks
│   ├── services/                # APIs and external services
│   ├── store/                   # Application state
│   └── utils/                   # Utility functions
│
├── tests/
│   ├── unit/                    # Unit tests
│   └── integration/             # Integration tests
│
├── docs/
│   ├── architecture/            # Architecture documentation
│   ├── development/             # Development documentation
│   ├── testing/                 # Testing documentation
│   └── deployment/              # Deployment documentation
│
├── .github/
│   ├── workflows/               # CI/CD workflows
│   └── ISSUE_TEMPLATE/          # GitHub issue templates
│
├── assets/                      # Static assets
├── app.json                    # Expo configuration
├── package.json                # Dependencies and scripts
├── CONTRIBUTING.md              # Contribution guidelines
├── SECURITY.md                 # Security policy
└── README.md                   # Project documentation