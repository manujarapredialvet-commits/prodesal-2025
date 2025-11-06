# 🚀 PRODESAL de Castro - Guía Completa 2025

## 📋 **¿Qué es esta página web?**

Una aplicación web progresiva (PWA) para PRODESAL de Castro que se actualiza **automáticamente todos los días** con:

- 🌤️ **Clima real de Castro, Chiloé** (temperatura, humedad, viento)
- 📰 **Noticias agrícolas de Chile** (El Mostrador, BioBio, Cooperativa)
- 📦 **Sistema para tus productos agrícolas**
- 📅 **Programación de actividades**
- ⚠️ **Alertas automáticas** (heladas, viento fuerte, etc.)
- 📱 **Funciona como app móvil** (puedes instalarla en tu teléfono)

---

## 🔑 **Configuración en 3 pasos**

### **Paso 1: Obtener API Keys gratuitas**

Necesitas 2 claves gratuitas (5 minutos):

#### **1. OpenWeather API** (para clima)
- Ve a: https://openweathermap.org/api
- Haz clic en "Sign up" (registrarse)
- Crea tu cuenta gratis
- Ve a "API Keys" y copia tu clave (empieza con `123456...`)

#### **2. NewsAPI** (para noticias)
- Ve a: https://newsapi.org/
- Haz clic en "Get API Key"
- Crea tu cuenta gratuita
- Copia tu API key (parece: `a1b2c3d4e5...`)

### **Paso 2: Subir archivos a GitHub**

1. **Descarga todos los archivos** de esta carpeta
2. **Ve a tu repositorio:** https://github.com/manujarapredialvet-commits/prodesal-castro-pwa
3. **Elimina todos los archivos** que tienes actualmente
4. **Sube todos los archivos** de esta carpeta (mantén la estructura de carpetas)

### **Paso 3: Configurar las API Keys**

1. **Abre tu página web:** https://manujarapredialvet-commits.github.io/prodesal-castro-pwa
2. **Haz clic en el botón ⚙️** (configuración) en la esquina superior derecha
3. **Pega tus API keys:**
   - OpenWeather key en el primer campo
   - NewsAPI key en el segundo campo
4. **Haz clic en "Guardar"**
5. **¡Listo!** La página se actualizará automáticamente

---

## 🌟 **Funcionalidades principales**

### **📊 Dashboard Principal**
La página principal muestra:

- **🌤️ Clima en Castro:** Temperatura actual, humedad, viento, sensación térmica
- **📰 Noticias Agrícolas:** Últimas noticias de Chile relacionadas con agricultura
- **📦 Mis Productos:** Agrega y gestiona tus productos agrícolas
- **📅 Actividades:** Programa y planifica tus actividades
- **ℹ️ Información Local:** Datos de Castro (temperatura promedio, precipitación)
- **⚠️ Alertas:** Avisos automáticos por clima extremo

### **🔄 Actualizaciones Automáticas**
- **Clima:** Se actualiza cada 30 minutos
- **Noticias:** Se actualiza cada 2 horas
- **Alertas:** Se revisa cada vez que se actualiza el clima

### **📱 Funcionalidades PWA (Progressive Web App)**
- **Instalable:** Puedes "instalar" la página en tu teléfono como una app
- **Offline:** Funciona sin internet (muestra datos guardados)
- **Rápida:** Carga muy rápido gracias al caché
- **Notificaciones:** Puedes recibir alertas (cuando funcione completamente)

### **🛠️ Funcionalidades para Productores**

#### **Agregar Productos**
1. Haz clic en "➕" en el widget "Mis Productos"
2. Llena la información:
   - **Nombre:** ej. "Leche fresca"
   - **Categoría:** Vegetales, Frutas, Carnes, Lácteos
   - **Precio:** ej. 1500
   - **Descripción:** "Leche de vaca de Castro"
3. Los datos se guardan automáticamente en tu navegador

#### **Programar Actividades**
1. Haz clic en "➕" en el widget "Actividades"
2. Llena:
   - **Título:** ej. "Fertilizar pasto"
   - **Fecha:** Elige la fecha
   - **Categoría:** Siembra, Cosecha, Riego, etc.
   - **Descripción:** Detalles de la actividad
3. Las actividades se ordenan por fecha automáticamente

#### **Búsqueda**
- Usa la barra de búsqueda para encontrar productos y actividades
- Busca por nombre, categoría o descripción

### **⚙️ Panel de Configuración**
- **API Keys:** Cambia tus claves cuando sea necesario
- **Estado de conexión:** Ve si hay internet
- **Actualización manual:** Botón de actualizar datos

---

## 🌍 **Acceso a la página web**

**URL principal:** https://manujarapredialvet-commits.github.io/prodesal-castro-pwa

### **Para usuarios finales:**
- Comparte esta URL con los agricultores
- Funciona en cualquier navegador (Chrome, Safari, Firefox)
- Se ve bien en teléfono, tablet y computadora
- No necesitan instalar nada

### **Instalar como app móvil (opcional):**
1. **En Android:** Abre la página, toca los 3 puntos > "Agregar a inicio"
2. **En iPhone:** Abre la página, toca compartir > "Agregar a inicio"
3. **En PC:** Abre la página, busca el ícono de instalación en la barra de direcciones

---

## 🔧 **Solución de problemas**

### **Problema: La página no carga**
**Solución:**
1. Espera 5-10 minutos después de subir los archivos
2. Ve a tu repositorio > Settings > Pages y verifica que esté "Enabled"
3. Si persiste, vacía caché del navegador (Ctrl+Shift+R o Cmd+Shift+R)

### **Problema: No se cargan los colores/diseño**
**Solución:**
1. Verifica que el archivo `styles/main.css` esté en la carpeta `styles/`
2. Asegúrate de que la referencia en `index.html` sea: `<link rel="stylesheet" href="styles/main.css">`
3. Fuerza actualización del navegador (Ctrl+F5)

### **Problema: "API key no configurada"**
**Solución:**
1. Haz clic en el botón ⚙️
2. Verifica que ambas API keys estén bien escritas (sin espacios extra)
3. Guarda y espera 1-2 minutos

### **Problema: "No se pudo obtener el clima/noticias"**
**Solución:**
1. Verifica que tengas internet
2. Confirma que las API keys sean correctas
3. OpenWeather: Verifica que tu cuenta esté activa
4. NewsAPI: Verifica que tu key tenga permisos

### **Problema: Los datos no se guardan**
**Solución:**
1. Asegúrate de usar el mismo navegador/PC
2. No uses modo incógnito/privado
3. Los datos se guardan localmente, usa el mismo dispositivo

---

## 📊 **APIs utilizadas**

### **OpenWeather API**
- **URL base:** https://api.openweathermap.org/data/2.5/weather
- **Coordenadas:** Castro, Chiloé (-42.4827, -73.7537)
- **Datos que obtiene:**
  - Temperatura actual y sensación térmica
  - Humedad relativa
  - Velocidad y dirección del viento
  - Presión atmosférica
  - Descripción del clima
  - Condiciones meteorológicas (soleado, nublado, lluvia, etc.)

### **NewsAPI**
- **URL base:** https://newsapi.org/v2/everything
- **Fuentes:** El Mostrador, BioBio, Cooperativa
- **Búsqueda:** Noticias agrícolas en español de Chile
- **Actualización:** Cada 2 horas automáticamente

---

## 🔄 **Actualizaciones automáticas del sistema**

### **Lo que se actualiza solo:**
- ✅ **Clima de Castro:** Cada 30 minutos
- ✅ **Noticias agrícolas:** Cada 2 horas
- ✅ **Alertas meteorológicas:** Con cada actualización de clima
- ✅ **Timestamps:** Muestra la hora de última actualización

### **Lo que NO se actualiza automáticamente:**
- ❌ Tus productos (los agregas manualmente)
- ❌ Tus actividades (las programas manualmente)
- ❌ Información local de Castro (datos estáticos)

---

## 🛡️ **Seguridad y privacidad**

- **API Keys:** Se guardan localmente en tu navegador, no en servidores
- **Datos personales:** Los productos y actividades solo están en tu dispositivo
- **Sin cookies:** No rastreamos usuarios ni almacenamos datos personales
- **Fuentes:** Las noticias provienen de medios chilenos verificados

---

## 📱 **Compatibilidad**

### **Navegadores soportados:**
- ✅ Chrome (Android, iOS, Windows, Mac)
- ✅ Safari (iOS, Mac)
- ✅ Firefox (Android, iOS, Windows, Mac)
- ✅ Edge (Windows, Mac)
- ✅ Samsung Internet (Android)

### **Dispositivos:**
- ✅ Móviles (iPhone, Android)
- ✅ Tablets
- ✅ Laptops y computadoras
- ✅ Smart TVs con navegador

### **Resoluciones:**
- 📱 **Móvil:** 320px - 768px
- 💻 **Tablet:** 768px - 1024px
- 🖥️ **Desktop:** 1024px+

---

## 🎯 **Próximas mejoras planificadas**

### **Versión 2.0 (futuro):**
- 📧 **Notificaciones push** por email
- 📊 **Gráficos de historial** de clima
- 🌍 **Mapa interactivo** de Castro
- 📱 **App nativa** para Android/iOS
- 🤖 **Asistente virtual** para consultas
- 📈 **Estadísticas** de productos y precios
- 🌱 **Calendario de siembras** recomendado por temporada

### **Mejoras técnicas:**
- ⚡ **Carga más rápida**
- 📶 **Mejor funcionamiento offline**
- 🔄 **Sincronización** entre dispositivos
- 📊 **Panel administrativo** para gestión

---

## 📞 **Soporte y contacto**

### **Para usuarios finales:**
Si tienes problemas con la página, puedes:
1. Revisar esta guía
2. Verificar que tengas internet
3. Actualizar la página (F5 o deslizar hacia abajo)
4. Contactar a PRODESAL de Castro

### **Para desarrolladores:**
- **GitHub:** https://github.com/manujarapredialvet-commits/prodesal-castro-pwa
- **Demo:** https://manujarapredialvet-commits.github.io/prodesal-castro-pwa
- **Documentación técnica:** Incluida en el código fuente

---

## 🏆 **Beneficios para PRODESAL de Castro**

### **Para los agricultores:**
- 📱 **Acceso fácil** a información del clima
- 📰 **Noticias actualizadas** del sector
- 🛠️ **Herramienta de gestión** de productos y actividades
- ⚠️ **Alertas preventivas** por clima extremo
- 💰 **Ahorro de tiempo** (información centralizada)

### **Para PRODESAL:**
- 🎯 **Mejor atención** al agricultor
- 📊 **Información actualizada** para asesoría
- 🌍 **Presencia digital** moderna
- 💡 **Plataforma escalable** para nuevas funcionalidades
- 📈 **Impacto medible** en la comunidad

---

## ✅ **Lista de verificación final**

**Antes de usar la página, verifica que:**

- [ ] Subiste todos los archivos a GitHub
- [ ] La página carga correctamente: https://manujarapredialvet-commits.github.io/prodesal-castro-pwa
- [ ] Obtuviste API keys de OpenWeather y NewsAPI
- [ ] Configuraste las API keys en el botón ⚙️
- [ ] Los datos de clima aparecen correctamente
- [ ] Las noticias se cargan
- [ ] Puedes agregar productos
- [ ] Puedes programar actividades
- [ ] La búsqueda funciona
- [ ] Compartiste la URL con los usuarios

---

**🎉 ¡Felicidades! Tu página web de PRODESAL de Castro está lista y funcionando con actualizaciones automáticas diarias.**

**Versión:** 2025.1  
**Creado por:** MiniMax Agent  
**Fecha:** Noviembre 2025