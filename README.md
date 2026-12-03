<div align="center">

# Catrider

**Good food. Good mood.**

Cross-platform food ordering prototype

[![Android build](https://github.com/mrbanoth/catrider-mobile/actions/workflows/android-apk.yml/badge.svg)](https://github.com/mrbanoth/catrider-mobile/actions/workflows/android-apk.yml)
![Expo](https://img.shields.io/badge/Expo-57-111111)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Stage](https://img.shields.io/badge/Stage-Demo-FFD600)

[Download](#download-android-apk) · [Screens](#screen-gallery) · [Setup](#run-locally) · [Architecture](docs/ARCHITECTURE.md)

</div>

A bright yellow-and-coral, cross-platform food-delivery **demo** built with Expo Router, React Native and TypeScript. Inspired by the supplied Catrider login/welcome reference, extended into a clean modern customer ordering experience.

## Download Android APK

[![Download APK](https://img.shields.io/badge/Download-Android_APK-FFD600?style=for-the-badge&logo=android&logoColor=black)](https://github.com/mrbanoth/catrider-mobile/releases/latest/download/catrider-android-demo.apk)

**Availability:** The download button works after the first successful Android build publishes a GitHub Release. Check [Android build status](https://github.com/mrbanoth/catrider-mobile/actions/workflows/android-apk.yml) or [Releases](https://github.com/mrbanoth/catrider-mobile/releases). This is a demo APK, not a production app.

## Features
- Welcome screen and demo sign in (any valid email + 4-character password; **not** secure authentication)
- Food discovery, category filters and search
- Food details, favourites, quantity controls and working cart
- Checkout with **simulated** payment choices and order confirmation
- Demo order history, tracking visualization and profile
- Empty states, reusable UI components, iOS and Android routes

## Screen gallery

Actual device screenshots are pending the first successful build and smoke test. See the [full screenshot checklist](docs/SCREENSHOTS.md).

| Journey | Screens |
| --- | --- |
| Getting started | Welcome, login |
| Discovery | Home, search, food detail |
| Ordering | Cart, checkout, confirmation and tracking |
| Account | Orders, profile, favourites, addresses, notifications, help, settings |
| States | Empty cart, empty search, empty orders |

## Repository structure

```text
app/                  Expo Router screens
src/components/       Shared UI
src/context/          Demo application state
src/data/             Sample catalogue
src/theme/            Design tokens
docs/                 Architecture, testing, screenshots
.github/              Build workflow and contribution templates
```

See [architecture](docs/ARCHITECTURE.md), [manual testing](docs/TESTING.md) and [contributing](CONTRIBUTING.md).

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npx expo install --fix
npx expo start
```

Use Expo Go for a supported SDK, or run `npx expo run:android` after preparing native Android tooling. Run iOS simulator builds on macOS with Xcode. Images for the food menu are remote Unsplash URLs and require internet. This source has not been smoke-tested on physical devices yet.

## Android APK

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

The `preview` profile outputs an installable APK after the cloud build succeeds. `eas build --platform android --profile production` creates the store-oriented build.

## iOS

```bash
eas build --platform ios --profile production
```

An Apple Developer account and signing setup are needed for device/App Store distribution. Creating this repository does not create a signed APK or IPA automatically.

## Important demo limitations

No backend, actual ordering, secure auth, payment processing, GPS, delivery driver, or push service is connected. Cart and orders are held in app memory and reset when the app restarts. No money is charged and no food is delivered. Use Supabase or a dedicated API and production payment integration before launch. The mascot is represented with an emoji; a production-specific original illustrated mascot can replace it. This is a functional UI prototype, not a ready-to-launch marketplace.
