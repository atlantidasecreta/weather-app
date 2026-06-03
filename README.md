# Weather App ☀️🌧️

Una aplicación web moderna para consultar el clima en tiempo real utilizando la API de OpenWeatherMap.

## Características 🏯

- ✅ **Clima Actual**: Muestra temperatura, condición del clima, sensación térmica, humedad, presión, etc.
- ✅ **Pronóstico de 5 días**: Visualiza el pronóstico extendido
- ✅ **Búsqueda por Ciudad**: Busca el clima de cualquier ciudad del mundo
- ✅ **Ubicación Automática**: Detecta tu ubicación automáticamente al cargar la página
- ✅ **Diseño Responsive**: Se adapta a cualquier dispositivo (móvil, tablet, escritorio)
- ✅ **Interfaz Moderna**: Diseño atractivo con gradientes y animaciones

## Requisitos Previos 📋

- Un navegador web moderno
- Conexión a internet
- Una clave API de OpenWeatherMap (gratuita)

## Instalación 🚀

### 1. Clonar el repositorio
```bash
git clone https://github.com/atlantidasecreta/weather-app.git
cd weather-app
```

### 2. Obtener clave API de OpenWeatherMap

1. Ve a [openweathermap.org](https://openweathermap.org/api)
2. Regístrate o inicia sesión
3. Dirígete a la sección de API Keys en tu perfil
4. Copia tu clave API gratuita

### 3. Configurar la clave API

Abre el archivo `script.js` y reemplaza:
```javascript
const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
```

Con tu clave API:
```javascript
const API_KEY = 'tu_clave_api_aqui';
```

### 4. Abrir la aplicación

Simplemente abre el archivo `index.html` en tu navegador o sirve los archivos con un servidor local:

```bash
# Usando Python 3
python -m http.server 8000

# Usando Node.js (con http-server)
npx http-server
```

Luego abre `http://localhost:8000` en tu navegador.

## Uso 💻

### Búsqueda por Ciudad
1. Escribe el nombre de una ciudad en el cuadro de búsqueda
2. Presiona Enter o haz clic en el botón "Buscar"
3. Los datos del clima aparecerán al instante

### Usar Ubicación Automática
1. Haz clic en el botón "📍 Mi Ubicación"
2. Autoriza el acceso a tu ubicación cuando el navegador lo solicite
3. El clima de tu ubicación se mostrará automáticamente

### Ver Pronóstico
- Desplázate hacia abajo para ver el pronóstico de los próximos 5 días
- Cada tarjeta muestra la fecha, temperatura máxima/mínima y descripción del clima

## Estructura del Proyecto 📁

```
weather-app/
├── index.html       # Estructura HTML
├── styles.css       # Estilos CSS
├── script.js        # Lógica JavaScript
└── README.md        # Este archivo
```

## Tecnologías Utilizadas 🛠️

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos, Flexbox, Grid
- **JavaScript (Vanilla)**: Lógica de la aplicación
- **OpenWeatherMap API**: Datos del clima en tiempo real
- **Geolocation API**: Ubicación automática del usuario
- **Fetch API**: Peticiones HTTP

## Endpoints de API Utilizados 🌍

### Clima Actual
```
GET /weather?q={city}&appid={API_KEY}&units=metric&lang=es
GET /weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric&lang=es
```

### Pronóstico de 5 días
```
GET /forecast?lat={lat}&lon={lon}&appid={API_KEY}&units=metric&lang=es
```

## Notas Importantes ⚠️

- La clave API gratuita de OpenWeatherMap tiene límites (1000 llamadas/día)
- El pronóstico se agrupa por días para una mejor visualización
- Las temperaturas se muestran en Celsius
- Los textos están en español gracias al parámetro `lang=es`

## Mejoras Futuras 🚀

- [ ] Agregar favoritos/ciudades guardadas
- [ ] Modo oscuro
- [ ] Gráficos de temperatura
- [ ] Alertas de clima severo
- [ ] Historial de búsquedas
- [ ] Múltiples idiomas
- [ ] PWA (Progressive Web App)

## Licencia 📄

Este proyecto está bajo la licencia MIT. Ver archivo LICENSE para más detalles.

## Contribuciones 🤝

Las contribuciones son bienvenidas. Por favor:
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Contacto 📧

Para preguntas o sugerencias, abre un issue en el repositorio.

## Recursos Útiles 📚

- [Documentación OpenWeatherMap](https://openweathermap.org/api)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/es/docs/Web/API/Fetch_API)
- [MDN Web Docs - Geolocation](https://developer.mozilla.org/es/docs/Web/API/Geolocation_API)
- [CSS Grid Guide](https://developer.mozilla.org/es/docs/Web/CSS/CSS_Grid_Layout)
