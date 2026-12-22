# 📺 TVStream - Aplicación de Streaming de TV

Una aplicación móvil de streaming de TV en vivo, similar a Xupertv, desarrollada con React Native y Expo.

## 🚀 Características

- ✅ **Login/Registro** de usuarios con persistencia de sesión
- ✅ **Canales en Vivo** con indicador de transmisión en tiempo real
- ✅ **Categorías**: Deportes, Películas, Noticias, Música, Infantil, Documentales
- ✅ **Reproductor de Video** integrado con controles nativos
- ✅ **Búsqueda** de canales por nombre, categoría o descripción
- ✅ **Favoritos** para guardar tus canales preferidos
- ✅ **Contenido Destacado** en la pantalla principal
- ✅ **Perfil de Usuario** con opciones de configuración
- ✅ **UI Moderna** con tema oscuro estilo Netflix

## 📱 Capturas de Pantalla

La aplicación incluye:
- **Pantalla de Login**: Autenticación de usuarios
- **Home**: Canales destacados y organizados por categorías
- **Buscador**: Búsqueda en tiempo real de canales
- **Favoritos**: Lista de canales guardados
- **Perfil**: Configuración de cuenta
- **Player**: Reproductor de video en vivo

## 🛠️ Tecnologías

- **React Native** con Expo
- **React Navigation** - Navegación entre pantallas
- **Expo AV** - Reproducción de video
- **AsyncStorage** - Persistencia de datos locales
- **Expo Vector Icons** - Iconografía

## 📦 Instalación

1. **Instalar dependencias**:
```bash
cd TVStreamApp
npm install
```

2. **Ejecutar la aplicación**:
```bash
# Android
npm run android

# iOS (solo en macOS)
npm run ios

# Web
npm run web
```

## 📂 Estructura del Proyecto

```
TVStreamApp/
├── src/
│   ├── context/          # Contextos de React (Auth, Favorites)
│   │   ├── AuthContext.js
│   │   └── FavoritesContext.js
│   ├── data/             # Datos de ejemplo
│   │   └── channels.js
│   ├── navigation/       # Configuración de navegación
│   │   └── AppNavigator.js
│   └── screens/          # Pantallas de la aplicación
│       ├── LoginScreen.js
│       ├── HomeScreen.js
│       ├── SearchScreen.js
│       ├── FavoritesScreen.js
│       ├── ProfileScreen.js
│       └── PlayerScreen.js
├── App.js                # Componente principal
└── package.json
```

## 🎨 Características de UI

- **Tema Oscuro**: Diseño moderno con colores oscuros
- **Color Principal**: Rojo (#E50914) estilo Netflix
- **Cards**: Tarjetas para cada canal con información
- **Badges**: Indicadores "EN VIVO" en tiempo real
- **Emojis**: Iconos visuales para canales y categorías
- **Animaciones**: Transiciones suaves entre pantallas

## 🔧 Funcionalidades

### Autenticación
- Registro de nuevos usuarios
- Login con email y contraseña
- Persistencia de sesión con AsyncStorage
- Logout seguro

### Canales
- 15 canales de ejemplo en 6 categorías
- Streams de video de demostración
- Información de viewers en tiempo real
- Indicador de transmisión en vivo

### Favoritos
- Agregar/quitar canales favoritos
- Persistencia en AsyncStorage
- Acceso rápido desde la pestaña Favoritos

### Búsqueda
- Filtrado en tiempo real
- Búsqueda por nombre, categoría y descripción
- Resultados instantáneos

## 🎯 Canales Incluidos

**Deportes**: ESPN, Fox Sports, TyC Sports  
**Películas**: HBO, Star Channel, Universal Cinema  
**Noticias**: CNN Español, TN, BBC Mundo  
**Música**: MTV Hits, HTV Música  
**Infantil**: Cartoon Network, Disney Channel  
**Documentales**: Discovery Channel, National Geographic  

## 🌐 Ejecutar en Dispositivo Físico

1. Instala **Expo Go** en tu dispositivo (iOS/Android)
2. Ejecuta `npm start` en el proyecto
3. Escanea el código QR con Expo Go

## 📝 Notas

- Los streams de video son de demostración (videos de ejemplo de Google)
- En producción, conectar con una API real de streaming
- La autenticación es simulada (sin backend real)
- Los favoritos se guardan localmente

## 🚀 Próximas Mejoras

- [ ] Integrar con API de streaming real
- [ ] Backend para autenticación
- [ ] Chat en vivo durante transmisiones
- [ ] Notificaciones de eventos en vivo
- [ ] Modo Picture-in-Picture
- [ ] Descarga de contenido offline
- [ ] Perfiles múltiples por cuenta
- [ ] Control parental

## 📄 Licencia

MIT

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando React Native y Expo
