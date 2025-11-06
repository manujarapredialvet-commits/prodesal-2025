/* PRODESAL de Castro - JavaScript Completo 2025 */
/* MiniMax Agent - Versión con APIs reales y actualizaciones automáticas */

// Configuración de APIs
const API_CONFIG = {
    OPEN_WEATHER: {
        baseURL: 'https://api.openweathermap.org/data/2.5/weather',
        // Coordenadas de Castro, Chiloé
        lat: -42.4827,
        lon: -73.7537,
        units: 'metric',
        lang: 'es'
    },
    NEWS_API: {
        baseURL: 'https://newsapi.org/v2/everything',
        // Fuentes chilenas de noticias agrícolas
        sources: 'elmostrador,biobio,cooperativa'
    }
};

// Variables globales
let isOnline = navigator.onLine;
let weatherData = null;
let newsData = null;
let products = JSON.parse(localStorage.getItem('prodesal_products')) || [];
let activities = JSON.parse(localStorage.getItem('prodesal_activities')) || [];
let apiKeys = JSON.parse(localStorage.getItem('prodesal_api_keys')) || {};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    console.log('🚀 Iniciando PRODESAL de Castro...');
    
    // Inicializar Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Configurar event listeners
    setupEventListeners();
    
    // Verificar estado de conectividad
    setupConnectivityCheck();
    
    // Cargar datos guardados
    loadStoredData();
    
    // Verificar si hay APIs configuradas
    const hasValidApis = checkApiConfiguration();
    
    if (hasValidApis) {
        // Si hay APIs, cargar datos en tiempo real
        await loadRealTimeData();
        startAutoUpdates();
    } else {
        // Mostrar modal de configuración
        showSettingsModal();
    }
    
    console.log('✅ Aplicación inicializada correctamente');
}

// Configuración de event listeners
function setupEventListeners() {
    // Navegación inferior
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            navigateToSection(section);
        });
    });
    
    // Botón de actualización manual
    document.getElementById('refreshBtn')?.addEventListener('click', async function() {
        showToast('🔄 Actualizando datos...');
        await loadRealTimeData();
    });
    
    // Botón de configuración
    document.getElementById('settingsBtn')?.addEventListener('click', showSettingsModal);
    
    // Modales
    setupModalListeners();
    
    // Búsqueda
    setupSearchListeners();
    
    // Formularios
    setupFormListeners();
    
    // Conexión online/offline
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);
}

// Verificación de conectividad
function setupConnectivityCheck() {
    updateConnectionStatus();
}

function handleOnlineStatus() {
    isOnline = navigator.onLine;
    updateConnectionStatus();
    
    if (isOnline && checkApiConfiguration()) {
        loadRealTimeData();
    }
}

function updateConnectionStatus() {
    const statusElement = document.getElementById('connectionStatus');
    if (!statusElement) return;
    
    if (isOnline) {
        statusElement.className = 'connection-status online';
        statusElement.querySelector('span').textContent = 'En línea';
        statusElement.querySelector('i').setAttribute('data-lucide', 'wifi');
    } else {
        statusElement.className = 'connection-status offline';
        statusElement.querySelector('span').textContent = 'Sin conexión';
        statusElement.querySelector('i').setAttribute('data-lucide', 'wifi-off');
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Carga de datos en tiempo real
async function loadRealTimeData() {
    try {
        // Actualizar clima
        await updateWeather();
        
        // Actualizar noticias
        await updateNews();
        
        // Verificar alertas
        checkWeatherAlerts();
        
        showToast('✅ Datos actualizados');
        
    } catch (error) {
        console.error('Error al cargar datos:', error);
        showToast('⚠️ Error al cargar datos', 'error');
    }
}

// APIs y carga de datos
async function updateWeather() {
    if (!apiKeys.openWeatherKey) {
        updateWeatherDisplay('error', 'API key de OpenWeather no configurada');
        return;
    }
    
    try {
        const url = `${API_CONFIG.OPEN_WEATHER.baseURL}?lat=${API_CONFIG.OPEN_WEATHER.lat}&lon=${API_CONFIG.OPEN_WEATHER.lon}&appid=${apiKeys.openWeatherKey}&units=${API_CONFIG.OPEN_WEATHER.units}&lang=${API_CONFIG.OPEN_WEATHER.lang}`;
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        weatherData = await response.json();
        displayWeather();
        updateWeatherTimestamp();
        
    } catch (error) {
        console.error('Error al obtener clima:', error);
        updateWeatherDisplay('error', 'No se pudo obtener el clima');
    }
}

function displayWeather() {
    if (!weatherData) return;
    
    const weatherContent = document.getElementById('weatherContent');
    if (!weatherContent) return;
    
    const temp = Math.round(weatherData.main.temp);
    const feelsLike = Math.round(weatherData.main.feels_like);
    const humidity = weatherData.main.humidity;
    const windSpeed = Math.round(weatherData.wind.speed * 3.6); // m/s a km/h
    const description = weatherData.weather[0].description;
    const pressure = weatherData.main.pressure;
    const city = weatherData.name;
    
    // Seleccionar icono según condición meteorológica
    let weatherIcon = 'cloud-sun';
    const condition = weatherData.weather[0].main.toLowerCase();
    
    if (condition.includes('clear') || condition.includes('sunny')) {
        weatherIcon = 'sun';
    } else if (condition.includes('rain')) {
        weatherIcon = 'cloud-rain';
    } else if (condition.includes('cloud')) {
        weatherIcon = 'cloud';
    } else if (condition.includes('storm') || condition.includes('thunder')) {
        weatherIcon = 'zap';
    } else if (condition.includes('snow')) {
        weatherIcon = 'snowflake';
    }
    
    weatherContent.innerHTML = `
        <div class="weather-main">
            <div class="weather-temp">${temp}°</div>
            <div class="weather-info">
                <h4>${city}</h4>
                <p>${description.charAt(0).toUpperCase() + description.slice(1)}</p>
                <p>Sensación térmica: ${feelsLike}°</p>
            </div>
            <div class="weather-icon">
                <i data-lucide="${weatherIcon}" style="font-size: 4rem; color: var(--primary-color);"></i>
            </div>
        </div>
        <div class="weather-details">
            <div class="weather-detail">
                <i data-lucide="droplets"></i>
                <span class="value">${humidity}%</span>
                <span class="label">Humedad</span>
            </div>
            <div class="weather-detail">
                <i data-lucide="wind"></i>
                <span class="value">${windSpeed} km/h</span>
                <span class="label">Viento</span>
            </div>
            <div class="weather-detail">
                <i data-lucide="gauge"></i>
                <span class="value">${pressure} hPa</span>
                <span class="label">Presión</span>
            </div>
        </div>
    `;
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function updateWeatherDisplay(status, message) {
    const weatherContent = document.getElementById('weatherContent');
    if (!weatherContent) return;
    
    if (status === 'error') {
        weatherContent.innerHTML = `
            <div class="empty-state">
                <i data-lucide="alert-triangle"></i>
                <p>${message}</p>
                <small>Configura tu API key en el botón de configuración (⚙️)</small>
            </div>
        `;
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

async function updateNews() {
    if (!apiKeys.newsApiKey) {
        updateNewsDisplay('error', 'API key de NewsAPI no configurada');
        return;
    }
    
    try {
        // Búsqueda de noticias agrícolas en Chile
        const query = 'agricultura OR ganadería OR farming OR "producción agrícola"';
        const url = `${API_CONFIG.NEWS_API.baseURL}?q=${encodeURIComponent(query)}&language=es&sortBy=publishedAt&pageSize=6&apiKey=${apiKeys.newsApiKey}`;
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        newsData = await response.json();
        displayNews();
        updateNewsTimestamp();
        
    } catch (error) {
        console.error('Error al obtener noticias:', error);
        updateNewsDisplay('error', 'No se pudo obtener las noticias');
    }
}

function displayNews() {
    if (!newsData || !newsData.articles || newsData.articles.length === 0) {
        updateNewsDisplay('error', 'No se encontraron noticias agrícolas');
        return;
    }
    
    const newsContent = document.getElementById('newsContent');
    if (!newsContent) return;
    
    const articles = newsData.articles.slice(0, 5);
    
    newsContent.innerHTML = articles.map(article => {
        const publishDate = new Date(article.publishedAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
        
        return `
            <div class="news-item">
                <h4 class="news-title">${article.title}</h4>
                <div class="news-meta">
                    <span class="news-source">${article.source.name}</span>
                    <span class="news-date">${publishDate}</span>
                </div>
            </div>
        `;
    }).join('');
}

function updateNewsDisplay(status, message) {
    const newsContent = document.getElementById('newsContent');
    if (!newsContent) return;
    
    if (status === 'error') {
        newsContent.innerHTML = `
            <div class="empty-state">
                <i data-lucide="newspaper"></i>
                <p>${message}</p>
                <small>Configura tu API key en el botón de configuración (⚙️)</small>
            </div>
        `;
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Actualizaciones automáticas
function startAutoUpdates() {
    // Actualizar clima cada 30 minutos
    setInterval(() => {
        if (isOnline && apiKeys.openWeatherKey) {
            updateWeather();
        }
    }, 30 * 60 * 1000); // 30 minutos
    
    // Actualizar noticias cada 2 horas
    setInterval(() => {
        if (isOnline && apiKeys.newsApiKey) {
            updateNews();
        }
    }, 2 * 60 * 60 * 1000); // 2 horas
}

// Verificación de alertas meteorológicas
function checkWeatherAlerts() {
    if (!weatherData) return;
    
    const temp = weatherData.main.temp;
    const windSpeed = weatherData.wind.speed * 3.6;
    const alerts = [];
    
    // Alertas por temperatura
    if (temp < 5) {
        alerts.push({
            type: 'warning',
            icon: 'thermometer',
            message: 'Temperatura baja: Riesgo de heladas'
        });
    } else if (temp > 35) {
        alerts.push({
            type: 'warning',
            icon: 'thermometer',
            message: 'Temperatura alta: Riesgo de estrés térmico'
        });
    }
    
    // Alertas por viento
    if (windSpeed > 50) {
        alerts.push({
            type: 'warning',
            icon: 'wind',
            message: 'Viento fuerte: Hasta ' + windSpeed + ' km/h'
        });
    }
    
    // Alertas por humedad
    if (weatherData.main.humidity < 30) {
        alerts.push({
            type: 'info',
            icon: 'droplets',
            message: 'Humedad baja: Considerar riego'
        });
    }
    
    displayAlerts(alerts);
}

function displayAlerts(alerts) {
    const alertsContent = document.getElementById('alertsContent');
    if (!alertsContent) return;
    
    if (alerts.length === 0) {
        alertsContent.innerHTML = `
            <div class="no-alerts">
                <i data-lucide="check-circle"></i>
                <p>No hay alertas activas</p>
            </div>
        `;
    } else {
        alertsContent.innerHTML = alerts.map(alert => `
            <div class="alert-item ${alert.type}">
                <i data-lucide="${alert.icon}"></i>
                <span>${alert.message}</span>
            </div>
        `).join('');
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Configuración de APIs
function checkApiConfiguration() {
    return apiKeys.openWeatherKey && apiKeys.newsApiKey;
}

function showSettingsModal() {
    const modal = document.getElementById('settingsModal');
    if (!modal) return;
    
    // Llenar campos con valores guardados
    document.getElementById('openWeatherKey').value = apiKeys.openWeatherKey || '';
    document.getElementById('newsApiKey').value = apiKeys.newsApiKey || '';
    
    // Mostrar modal
    modal.classList.add('show');
}

function setupModalListeners() {
    // Modal de configuración
    document.getElementById('closeSettingsModal')?.addEventListener('click', () => {
        document.getElementById('settingsModal').classList.remove('show');
    });
    
    document.getElementById('cancelSettings')?.addEventListener('click', () => {
        document.getElementById('settingsModal').classList.remove('show');
    });
    
    document.getElementById('saveSettings')?.addEventListener('click', saveApiSettings);
    
    // Modal de productos
    document.getElementById('addProductBtn')?.addEventListener('click', showAddProductModal);
    document.getElementById('closeProductModal')?.addEventListener('click', () => {
        document.getElementById('addProductModal').classList.remove('show');
    });
    document.getElementById('cancelProduct')?.addEventListener('click', () => {
        document.getElementById('addProductModal').classList.remove('show');
    });
    document.getElementById('saveProduct')?.addEventListener('click', saveProduct);
    
    // Modal de actividades
    document.getElementById('addActivityBtn')?.addEventListener('click', showAddActivityModal);
    document.getElementById('closeActivityModal')?.addEventListener('click', () => {
        document.getElementById('addActivityModal').classList.remove('show');
    });
    document.getElementById('cancelActivity')?.addEventListener('click', () => {
        document.getElementById('addActivityModal').classList.remove('show');
    });
    document.getElementById('saveActivity')?.addEventListener('click', saveActivity);
    
    // Cerrar modales al hacer clic fuera
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });
}

function saveApiSettings() {
    const openWeatherKey = document.getElementById('openWeatherKey').value.trim();
    const newsApiKey = document.getElementById('newsApiKey').value.trim();
    
    if (!openWeatherKey || !newsApiKey) {
        showToast('⚠️ Completa ambas API keys', 'warning');
        return;
    }
    
    apiKeys = {
        openWeatherKey,
        newsApiKey
    };
    
    localStorage.setItem('prodesal_api_keys', JSON.stringify(apiKeys));
    
    // Cerrar modal
    document.getElementById('settingsModal').classList.remove('show');
    
    showToast('✅ API keys guardadas');
    
    // Cargar datos con las nuevas API keys
    loadRealTimeData();
}

// Funciones de productos
function showAddProductModal() {
    const modal = document.getElementById('addProductModal');
    if (!modal) return;
    
    // Limpiar formulario
    document.getElementById('productForm').reset();
    modal.classList.add('show');
}

function saveProduct() {
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value.trim();
    
    if (!name || !category || !price) {
        showToast('⚠️ Completa todos los campos obligatorios', 'warning');
        return;
    }
    
    const product = {
        id: Date.now(),
        name,
        category,
        price,
        description,
        dateAdded: new Date().toISOString()
    };
    
    products.push(product);
    localStorage.setItem('prodesal_products', JSON.stringify(products));
    
    // Cerrar modal
    document.getElementById('addProductModal').classList.remove('show');
    
    // Actualizar display
    displayProducts();
    
    showToast('✅ Producto agregado');
}

function displayProducts() {
    const productsContent = document.getElementById('productsContent');
    if (!productsContent) return;
    
    if (products.length === 0) {
        productsContent.innerHTML = `
            <div class="empty-state">
                <i data-lucide="package"></i>
                <p>Agrega tus productos agrícolas</p>
            </div>
        `;
    } else {
        productsContent.innerHTML = products.map(product => `
            <div class="product-item">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>${product.category} - ${product.description || 'Sin descripción'}</p>
                </div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
            </div>
        `).join('');
    }
}

// Funciones de actividades
function showAddActivityModal() {
    const modal = document.getElementById('addActivityModal');
    if (!modal) return;
    
    // Limpiar formulario
    document.getElementById('activityForm').reset();
    modal.classList.add('show');
}

function saveActivity() {
    const title = document.getElementById('activityTitle').value.trim();
    const date = document.getElementById('activityDate').value;
    const description = document.getElementById('activityDescription').value.trim();
    const category = document.getElementById('activityCategory').value;
    
    if (!title || !date || !category) {
        showToast('⚠️ Completa todos los campos obligatorios', 'warning');
        return;
    }
    
    const activity = {
        id: Date.now(),
        title,
        date,
        description,
        category,
        dateAdded: new Date().toISOString()
    };
    
    activities.push(activity);
    localStorage.setItem('prodesal_activities', JSON.stringify(activities));
    
    // Cerrar modal
    document.getElementById('addActivityModal').classList.remove('show');
    
    // Actualizar display
    displayActivities();
    
    showToast('✅ Actividad programada');
}

function displayActivities() {
    const activitiesContent = document.getElementById('activitiesContent');
    if (!activitiesContent) return;
    
    if (activities.length === 0) {
        activitiesContent.innerHTML = `
            <div class="empty-state">
                <i data-lucide="calendar"></i>
                <p>Planifica tus actividades</p>
            </div>
        `;
    } else {
        // Ordenar por fecha
        const sortedActivities = activities.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        activitiesContent.innerHTML = sortedActivities.map(activity => {
            const activityDate = new Date(activity.date).toLocaleDateString('es-ES', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
            });
            
            // Seleccionar icono según categoría
            const categoryIcons = {
                'siembra': 'sprout',
                'cosecha': 'wheat',
                'riego': 'droplets',
                'fertilizacion': 'flask',
                'veterinario': 'stethoscope',
                'otro': 'calendar'
            };
            
            return `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i data-lucide="${categoryIcons[activity.category] || 'calendar'}"></i>
                    </div>
                    <div class="activity-info">
                        <h4>${activity.title}</h4>
                        <p>${activityDate} - ${activity.description || 'Sin descripción'}</p>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Búsqueda
function setupSearchListeners() {
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        
        if (query.length > 0) {
            clearSearch.style.display = 'block';
            performSearch(query);
        } else {
            clearSearch.style.display = 'none';
            clearSearchResults();
        }
    });
    
    clearSearch?.addEventListener('click', function() {
        searchInput.value = '';
        this.style.display = 'none';
        clearSearchResults();
        searchInput.focus();
    });
}

function performSearch(query) {
    // Buscar en productos
    const matchingProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(query.toLowerCase()))
    );
    
    // Buscar en actividades
    const matchingActivities = activities.filter(activity => 
        activity.title.toLowerCase().includes(query.toLowerCase()) ||
        activity.category.toLowerCase().includes(query.toLowerCase()) ||
        (activity.description && activity.description.toLowerCase().includes(query.toLowerCase()))
    );
    
    displaySearchResults(matchingProducts, matchingActivities, query);
}

function displaySearchResults(products, activities, query) {
    const main = document.querySelector('.app-main');
    if (!main) return;
    
    const resultsHTML = `
        <div class="search-results">
            <h3>Resultados para "${query}"</h3>
            
            ${products.length > 0 ? `
                <h4>Productos (${products.length})</h4>
                <div class="search-products">
                    ${products.map(product => `
                        <div class="product-item">
                            <div class="product-info">
                                <h4>${product.name}</h4>
                                <p>${product.category} - ${product.description || 'Sin descripción'}</p>
                            </div>
                            <div class="product-price">$${product.price.toLocaleString()}</div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${activities.length > 0 ? `
                <h4>Actividades (${activities.length})</h4>
                <div class="search-activities">
                    ${activities.map(activity => `
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i data-lucide="calendar"></i>
                            </div>
                            <div class="activity-info">
                                <h4>${activity.title}</h4>
                                <p>${new Date(activity.date).toLocaleDateString('es-ES')} - ${activity.description || 'Sin descripción'}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
            
            ${products.length === 0 && activities.length === 0 ? `
                <div class="empty-state">
                    <i data-lucide="search"></i>
                    <p>No se encontraron resultados para "${query}"</p>
                </div>
            ` : ''}
        </div>
    `;
    
    // Guardar el contenido original y mostrar resultados
    if (!main.dataset.originalContent) {
        main.dataset.originalContent = main.innerHTML;
    }
    
    main.innerHTML = resultsHTML;
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function clearSearchResults() {
    const main = document.querySelector('.app-main');
    if (main && main.dataset.originalContent) {
        main.innerHTML = main.dataset.originalContent;
        delete main.dataset.originalContent;
        
        // Recrear event listeners si es necesario
        setupEventListeners();
    }
}

// Navegación
function navigateToSection(section) {
    // Actualizar navegación
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`)?.classList.add('active');
    
    // Aquí se pueden agregar más secciones según sea necesario
    console.log('Navegando a:', section);
}

// Carga de datos guardados
function loadStoredData() {
    // Cargar productos
    products = JSON.parse(localStorage.getItem('prodesal_products')) || [];
    displayProducts();
    
    // Cargar actividades
    activities = JSON.parse(localStorage.getItem('prodesal_activities')) || [];
    displayActivities();
    
    // Cargar API keys
    apiKeys = JSON.parse(localStorage.getItem('prodesal_api_keys')) || {};
    
    console.log(`📦 Productos cargados: ${products.length}`);
    console.log(`📅 Actividades cargadas: ${activities.length}`);
}

// Actualización de timestamps
function updateWeatherTimestamp() {
    const element = document.getElementById('weatherLastUpdate');
    if (element) {
        element.textContent = `Actualizado: ${new Date().toLocaleTimeString('es-ES')}`;
    }
}

function updateNewsTimestamp() {
    const element = document.getElementById('newsLastUpdate');
    if (element) {
        element.textContent = `Actualizado: ${new Date().toLocaleTimeString('es-ES')}`;
    }
}

// Formularios
function setupFormListeners() {
    // Los listeners ya están configurados en setupModalListeners()
}

// Toast notifications
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const messageElement = document.getElementById('toastMessage');
    
    if (!toast || !messageElement) return;
    
    messageElement.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Utilidades
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatTime(dateString) {
    return new Date(dateString).toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Debug (solo en desarrollo)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🔧 Modo desarrollo activado');
    window.prodesal = {
        products,
        activities,
        apiKeys,
        weatherData,
        newsData,
        loadRealTimeData,
        showSettingsModal
    };
}

// Exportar funciones para uso global
window.prodesalApp = {
    showToast,
    showSettingsModal,
    loadRealTimeData,
    addProduct: showAddProductModal,
    addActivity: showAddActivityModal
};