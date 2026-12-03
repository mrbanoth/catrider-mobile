# Architecture

Catrider is an Expo Router / React Native / TypeScript customer ordering prototype.

- app/: file-based routes and navigation layouts.
- src/components/: reusable presentation components.
- src/context/: in-memory demo state for cart, favourites, orders and sign-in.
- src/data/: sample food catalogue.
- src/theme/: shared visual tokens.
- .github/workflows/: Android build and release automation.
- eas.json: optional EAS build profiles.

The prototype does not have a server, durable storage, secure authentication, real payments or live tracking. Food imagery uses remote URLs. Android and iOS share the same source; device compatibility remains to be tested.
