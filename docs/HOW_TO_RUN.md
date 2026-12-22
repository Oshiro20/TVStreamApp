# 🚀 Cómo ejecutar la aplicación TVStream

## Opción 1: En tu dispositivo móvil (Recomendado)

### Paso 1: Instala Expo Go
- **Android**: Descarga desde Google Play Store
- **iOS**: Descarga desde App Store

### Paso 2: Inicia el servidor
```bash
cd TVStreamApp
npm start
```

### Paso 3: Escanea el código QR
- Abre Expo Go en tu dispositivo
- Escanea el código QR que aparece en la terminal
- ¡La aplicación se cargará automáticamente!

---

## Opción 2: Emulador Android

### Paso 1: Instala Android Studio
Descarga desde: https://developer.android.com/studio

### Paso 2: Crea un dispositivo virtual
- Abre Android Studio
- Ve a Device Manager
- Crea un dispositivo con Android 10 o superior

### Paso 3: Ejecuta la app
```bash
cd TVStreamApp
npm run android
```

---

## Opción 3: Navegador Web

```bash
cd TVStreamApp
npm run web
```

Se abrirá automáticamente en tu navegador.

---

## 📱 Uso de la Aplicación

### 1. Registro/Inicio de Sesión
- Ingresa cualquier email y contraseña
- O crea una cuenta nueva
- Los datos se guardan localmente

### 2. Pantalla Principal
- **Destacados**: Contenido recomendado
- **Categorías**: Filtra por tipo de contenido
- **Canales**: Lista completa de canales

### 3. Buscar
- Escribe el nombre del canal
- Filtra por categoría
- Resultados en tiempo real

### 4. Favoritos
- Toca la estrella ☆ en cualquier canal
- Se guarda en tu lista de favoritos
- Acceso rápido desde la pestaña Favoritos

### 5. Ver un Canal
- Toca cualquier canal
- Se abre el reproductor de video
- Controles: Play, Pausa, Volumen, Pantalla completa

### 6. Perfil
- Información de tu cuenta
- Configuración
- Cerrar sesión

---

## 🎯 Características

✅ 15 canales en 6 categorías  
✅ Video en vivo con controles  
✅ Búsqueda en tiempo real  
✅ Sistema de favoritos  
✅ Sesión persistente  
✅ UI moderna y oscura  

---

## ⚠️ Notas Importantes

- Los videos son de demostración (samples de Google)
- Para producción, necesitas integrar una API real de streaming
- La autenticación es simulada (sin backend real)

---

## 🆘 Problemas Comunes

### Puerto en uso
Si el puerto 8081 está ocupado:
```bash
npx expo start --port 8082
```

### Error de dependencias
```bash
npm install
npm start
```

### Limpiar caché
```bash
npx expo start -c
```

---

## 📞 Soporte

Para más información, revisa el README.md
