# ISENT

<div align="center">
<img src="./assets/images/ISENT.png" alt="Logo ISENT." height="50">
</div>

**ISENT** is a React Native project that consists in re-inventing the digital platform (Environnement Numérique de Travail) of ISEN Méditerranée.

It is built over [ISEN-API](https://github.com/AYDEV-FR/ISEN-API)

## Screenshots

<p align="center">
  <img src="./docs/screenshots/home.png" alt="Home tab" width="100">
  <img src="./docs/screenshots/agenda.png" alt="Agenda tab" width="100">
  <img src="./docs/screenshots/agenda-details.png" alt="Agenda details" width="100">
  <img src="./docs/screenshots/grades.png" alt="Grades tab" width="100">
  <img src="./docs/screenshots/life.png" alt="Student life tab" width="100">
  <img src="./docs/screenshots/profile.png" alt="Profile tab" width="100">
</p>

## Requirements

- A running instance of [ISEN-API](https://github.com/AYDEV-FR/ISEN-API). The URL should be set in `./src/types/api.ts` (`API_ENDPOINT`) ex: `https://example.com/v1`

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

## Build

### iOS

```bash
npx expo prebuild --platform ios --clean
npx expo run:ios --device --configuration Release
```
