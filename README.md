# TVStreamApp — Aplicación Móvil de Streaming (React Native + Expo)

Aplicación móvil multiplataforma construida con **React Native** y **Expo 54** para explorar, buscar, marcar como favoritos y reproducir canales de televisión en streaming.

## Funcionalidades principales

- **Catálogo de Canales (`HomeScreen`):** Listado organizado de canales disponibles (`src/data/channels.js`).
- **Reproductor Integrado (`PlayerScreen`):** Reproducción de video mediante `expo-av`.
- **Buscador (`SearchScreen`):** Filtrado rápido de canales en tiempo real.
- **Favoritos Persistentes (`FavoritesScreen`):** Gestión de canales favoritos usando React Context y `AsyncStorage`.
- **Autenticación y Perfil (`LoginScreen`, `ProfileScreen`):** Manejo de sesión de usuario mediante `AuthContext` y navegación por pestañas (`@react-navigation/bottom-tabs` y `native-stack`).

## Stack tecnológico

- **Framework:** React Native `0.81.5` + React `19.1` + Expo `~54`
- **Navegación:** React Navigation (Bottom Tabs + Native Stack)
- **Multimedia & Almacenamiento:** `expo-av`, `@react-native-async-storage/async-storage`

## Instalación y ejecución local

```bash
git clone https://github.com/Oshiro20/TVStreamApp.git
cd TVStreamApp
npm install
npx expo start
```

Escanea el código QR con **Expo Go** (Android/iOS) o presiona `a` para Android, `i` para iOS o `w` para Web.

## Estado

🛠️ En desarrollo / Prototipo funcional.
