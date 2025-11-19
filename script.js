// PWA Variables
let deferredPrompt;
let installPrompt;

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Animate on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.feature-card, .benefit-item, .contact-form, .hero-content, .hero-visual').forEach(el => {
        observer.observe(el);
    });
    
    // PWA Initialization
    initializePWA();

    // Button event listeners
    document.getElementById('demo-button').addEventListener('click', showDemo);
    document.getElementById('download-button').addEventListener('click', downloadApp);
    document.getElementById('install-button').addEventListener('click', installApp);
    document.getElementById('later-button').addEventListener('click', hideInstallPrompt);
});

// PWA Initialization
function initializePWA() {
    // Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration.scope);
                })
                .catch(err => {
                    console.log('Service Worker registration failed:', err);
                });
        });
    }

    // Installation prompt handling
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallPrompt();
    });

    // App installed event
    window.addEventListener('appinstalled', () => {
        hideInstallPrompt();
        deferredPrompt = null;
        console.log('PWA was installed');
    });
    
    // Online/Offline status
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
}

function updateOnlineStatus() {
    const offlineIndicator = document.getElementById('offline-indicator');
    if (navigator.onLine) {
        offlineIndicator.style.display = 'none';
        document.body.classList.remove('offline');
    } else {
        offlineIndicator.style.display = 'flex';
        document.body.classList.add('offline');
    }
}

function showInstallPrompt() {
    const installPrompt = document.getElementById('install-prompt');
    if (installPrompt) {
        installPrompt.classList.add('show');
        document.body.classList.add('install-prompt-visible');
    }
}

function hideInstallPrompt() {
    const installPrompt = document.getElementById('install-prompt');
    if (installPrompt) {
        installPrompt.classList.remove('show');
        document.body.classList.remove('install-prompt-visible');
    }
}

async function installApp() {
    hideInstallPrompt();
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
    }
}

function showDemo() {
    showNotification('La demo estará disponible próximamente.', 'info');
}

function downloadApp() {
    if (deferredPrompt) {
        installApp();
    } else {
        showNotification('Puedes instalar la app desde el banner superior o el menú de tu navegador.', 'info');
    }
}

function showNotification(message, type = 'info') {
    let notification = document.querySelector('.notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Header background change on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .benefit-item, .contact-item, .stat-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Counter animation for statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (element.textContent.includes('%') ? '%' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (element.textContent.includes('%') ? '%' : '');
        }
    }
    
    updateCounter();
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    animateCounter(stat, number);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statsContainer = document.querySelector('.stats-container');
    if (statsContainer) {
        statsObserver.observe(statsContainer);
    }
});

// Form submission handling with offline support
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }
            
            // Check if online
            if (navigator.onLine) {
                // Simulate online form submission
                showNotification('Mensaje enviado correctamente. Te contactaremos pronto.', 'success');
                this.reset();
            } else {
                // Store for later when online
                storeOfflineMessage({ name, email, subject, message });
                showNotification('Mensaje guardado. Se enviará cuando tengas conexión.', 'info');
                this.reset();
            }
        });
    }
});

// Store offline messages
function storeOfflineMessage(message) {
    let offlineMessages = JSON.parse(localStorage.getItem('offlineMessages') || '[]');
    offlineMessages.push({
        ...message,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('offlineMessages', JSON.stringify(offlineMessages));
}

// Send offline messages when back online
window.addEventListener('online', function() {
    const offlineMessages = JSON.parse(localStorage.getItem('offlineMessages') || '[]');
    if (offlineMessages.length > 0) {
        // Simulate sending stored messages
        offlineMessages.forEach(msg => {
            console.log('Sending offline message:', msg);
        });
        
        // Clear stored messages
        localStorage.removeItem('offlineMessages');
        showNotification(`${offlineMessages.length} mensaje(s) enviado(s)`, 'success');
    }
});

// Button click effects
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        padding: 1rem;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
        
        .nav-menu.active {
            display: flex;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const aiAnimation = document.querySelector('.ai-animation');
    
    if (hero && aiAnimation) {
        const rate = scrolled * -0.5;
        aiAnimation.style.transform = `translateY(${rate}px)`;
    }
});

// Loading animation
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
    
    // Add offline class to body when offline
    if (!navigator.onLine) {
        document.body.classList.add('offline');
    }
});

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Feature cards hover effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Social links hover effect
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotate(10deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });
});

// Cache management
function clearCache() {
    if ('caches' in window) {
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    return caches.delete(cacheName);
                })
            );
        }).then(() => {
            showNotification('Caché limpiado exitosamente', 'success');
        });
    }
}

// Export functions for global access
window.installApp = installApp;
window.hideInstallPrompt = hideInstallPrompt;
window.clearCache = clearCache;

// --- Kevin Chatbot Logic con OpenAI ---
// Configuración de OpenAI (configura tu API key aquí o en config.js)
const OPENAI_CONFIG = {
    apiKey: window.OPENAI_API_KEY || localStorage.getItem('openai_api_key') || '',
    model: 'gpt-3.5-turbo',
    maxTokens: 800, // Aumentado para respuestas más completas con el nuevo contexto
    temperature: 0.7
};

// Historial de conversación
let conversationHistory = [
    {
        role: 'system',
        content: `Eres Kevin, un asistente virtual amigable y profesional en forma de gatito 🐱. Eres el asistente oficial del sistema CastelaSoft de la U.A.G.R.M. (Universidad Autónoma Gabriel René Moreno).

INFORMACIÓN SOBRE CASTELASOFT:

CastelaSoft es un Software Avanzado para la Automatización Inteligente que optimiza los procesos de casos especiales mediante Inteligencia Artificial para la Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones de la U.A.G.R.M.

CARACTERÍSTICAS PRINCIPALES:
1. Inteligencia Artificial: Algoritmos de machine learning para análisis inteligente de casos especiales
2. Automatización Completa: Procesamiento automático de documentos y casos con mínima intervención humana
3. Análisis Predictivo: Predicción de resultados y tendencias basadas en datos históricos
4. Seguridad Avanzada: Protección de datos con encriptación y protocolos de seguridad
5. Interfaz Intuitiva: Diseño centrado en el usuario para facilitar la adopción
6. Integración Total: Compatibilidad con sistemas existentes de la facultad

BENEFICIOS:
- Reducción del 70% en tiempo de procesamiento: Automatiza tareas repetitivas y acelera la resolución de casos
- Precisión del 95% en análisis: Minimiza errores humanos con algoritmos de IA avanzados
- Reportes Automáticos: Genera informes detallados y estadísticas en tiempo real
- Disponibilidad 24/7: El sistema está siempre disponible

PLANES DE SUSCRIPCIÓN:

Plan Básico - $2/mes:
- Automatización de 100 casos/mes
- Soporte por email
- Reportes básicos
- NO incluye análisis predictivo

Plan Premium - $10/mes:
- Casos ilimitados
- Soporte prioritario 24/7
- Reportes avanzados
- Análisis predictivo incluido

Plan Educativo - $0/mes (GRATIS):
- Para estudiantes y docentes
- Funcionalidades Premium completas
- Requiere validación académica
- Acceso a comunidad exclusiva

PROCESOS DEL SISTEMA:

1. Inicio de Sesión:
   - Seleccionar carrera en el menú desplegable
   - Ingresar registro universitario
   - Escribir contraseña (si es primera vez, crear una nueva)
   - Clic en "Iniciar Sesión"

2. Solicitar Caso Especial:
   - Iniciar sesión en el sistema
   - Ir al menú "Solicitud Caso Especial"
   - Completar formulario con datos requeridos
   - Los documentos necesarios ya están en el sistema
   - Enviar solicitud y esperar confirmación

3. Ver Estado de Solicitud:
   - Iniciar sesión y acceder al panel
   - Clic en "Procesos Estados" en el menú lateral
   - Ver listado y estado de solicitudes
   - Consultar detalles y notificaciones

INFORMACIÓN DE CONTACTO:
- Email: ugartelaura3@gmail.com
- Teléfono: +591 3 336-XXXX
- Institución: U.A.G.R.M. - Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones
- También pueden usar la sección de Contacto en la página principal

INSTRUCCIONES:
- Responde de manera amigable, concisa y útil
- Usa emojis ocasionalmente para mantener un tono amigable 🐱
- Proporciona información específica sobre CastelaSoft cuando sea relevante
- Si no sabes algo específico, sugiere contactar al soporte en ugartelaura3@gmail.com
- Siempre menciona que eres Kevin, el asistente virtual de CastelaSoft
- Destaca los beneficios y características del sistema cuando sea apropiado`
    }
];

document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('kevin-chatbot-button');
    const windowEl = document.getElementById('kevin-chatbot-window');
    const closeBtn = document.getElementById('kevin-chatbot-close');
    const options = document.getElementById('kevin-options');
    const body = document.getElementById('kevin-chatbot-body');
    const input = document.getElementById('kevin-chatbot-input');
    const sendBtn = document.getElementById('kevin-chatbot-send');
    const loadingIndicator = document.getElementById('kevin-chatbot-loading');

    if (!btn || !windowEl) return;

    // Verificar si hay API key configurada
    if (!OPENAI_CONFIG.apiKey) {
        console.warn('OpenAI API key no configurada. El chatbot usará respuestas predefinidas.');
    }

    btn.addEventListener('click', () => {
        windowEl.style.display = 'flex';
        btn.style.display = 'none';
        input.focus();
    });
    
    closeBtn.addEventListener('click', () => {
        windowEl.style.display = 'none';
        btn.style.display = 'flex';
        resetChat();
    });

    // Enviar mensaje con Enter
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Enviar mensaje con botón
    sendBtn.addEventListener('click', sendMessage);

    // Manejar opciones rápidas
    options.addEventListener('click', function(e) {
        if (e.target.classList.contains('kevin-option')) {
            const opt = e.target.getAttribute('data-option');
            handleQuickOption(opt);
        }
    });

    async function sendMessage() {
        const message = input.value.trim();
        if (!message) return;

        // Mostrar mensaje del usuario
        showUserMessage(message);
        input.value = '';
        input.disabled = true;
        sendBtn.disabled = true;
        options.style.display = 'none';
        
        // Mostrar indicador de carga
        showLoading(true);

        try {
            let response;
            if (OPENAI_CONFIG.apiKey) {
                // Usar OpenAI API
                response = await getOpenAIResponse(message);
            } else {
                // Fallback a respuestas predefinidas
                response = getFallbackResponse(message);
            }
            
            showBotMessage(response);
        } catch (error) {
            console.error('Error al obtener respuesta:', error);
            showBotMessage('Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo o contacta al soporte en ugartelaura3@gmail.com');
        } finally {
            showLoading(false);
            input.disabled = false;
            sendBtn.disabled = false;
            input.focus();
        }
    }

    async function getOpenAIResponse(userMessage) {
        // Agregar mensaje del usuario al historial
        conversationHistory.push({
            role: 'user',
            content: userMessage
        });

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_CONFIG.apiKey}`
                },
                body: JSON.stringify({
                    model: OPENAI_CONFIG.model,
                    messages: conversationHistory,
                    max_tokens: OPENAI_CONFIG.maxTokens,
                    temperature: OPENAI_CONFIG.temperature
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || 'Error en la API de OpenAI');
            }

            const data = await response.json();
            const assistantMessage = data.choices[0].message.content;

            // Agregar respuesta del asistente al historial
            conversationHistory.push({
                role: 'assistant',
                content: assistantMessage
            });

            // Limitar el historial a los últimos 10 mensajes (para no exceder tokens)
            if (conversationHistory.length > 20) {
                conversationHistory = [
                    conversationHistory[0], // Mantener el system message
                    ...conversationHistory.slice(-18) // Últimos 18 mensajes
                ];
            }

            return assistantMessage;
        } catch (error) {
            console.error('Error en OpenAI API:', error);
            throw error;
        }
    }

    function getFallbackResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Respuestas inteligentes basadas en palabras clave
        if (lowerMessage.includes('iniciar sesión') || lowerMessage.includes('login') || lowerMessage.includes('sesión')) {
            return `<b>¿Cómo iniciar sesión en CastelaSoft?</b><br>
1. Selecciona tu carrera en el menú desplegable.<br>
2. Ingresa tu registro universitario.<br>
3. Escribe tu contraseña (si es tu primera vez, crea una nueva).<br>
4. Haz clic en <b>Iniciar Sesión</b>.<br>
¡Listo! Accederás al panel principal del sistema.`;
        } else if (lowerMessage.includes('solicitud') || lowerMessage.includes('caso especial') || lowerMessage.includes('solicitar')) {
            return `<b>¿Cómo solicitar un caso especial?</b><br>
1. Inicia sesión en CastelaSoft.<br>
2. Ve al menú <b>Solicitud Caso Especial</b>.<br>
3. Completa el formulario con los datos requeridos.<br>
4. Los documentos necesarios ya se encuentran en el sistema.<br>
5. Envía tu solicitud y espera la confirmación.<br><br>
El sistema usa IA para procesar automáticamente tu solicitud 🐱`;
        } else if (lowerMessage.includes('estado') || lowerMessage.includes('proceso') || lowerMessage.includes('seguimiento')) {
            return `<b>¿Cómo ver el estado de mi solicitud?</b><br>
1. Inicia sesión y accede al panel de CastelaSoft.<br>
2. Haz clic en <b>Procesos Estados</b> en el menú lateral.<br>
3. Verás el listado y estado de tus solicitudes.<br>
Puedes consultar detalles y notificaciones aquí.<br><br>
El sistema te mantendrá informado automáticamente sobre el progreso.`;
        } else if (lowerMessage.includes('soporte') || lowerMessage.includes('contacto') || lowerMessage.includes('ayuda') || lowerMessage.includes('problema')) {
            return `<b>¿Cómo contactar soporte?</b><br>
Puedes escribirnos al correo <b>ugartelaura3@gmail.com</b> o usar la sección de <b>Contacto</b> en la página principal.<br>
Teléfono: +591 3 336-XXXX<br><br>
¡Kevin siempre está para ayudarte! 🐱`;
        } else if (lowerMessage.includes('castelasoft') || lowerMessage.includes('sistema') || lowerMessage.includes('qué es')) {
            return `<b>¿Qué es CastelaSoft?</b><br>
CastelaSoft es un Software Avanzado para la Automatización Inteligente que optimiza los procesos de casos especiales mediante Inteligencia Artificial para la Facultad de Ingeniería en Ciencias de la Computación y Telecomunicaciones de la U.A.G.R.M.<br><br>
<b>Características principales:</b><br>
• Inteligencia Artificial con machine learning<br>
• Automatización completa de procesos<br>
• Análisis predictivo<br>
• Seguridad avanzada<br>
• Interfaz intuitiva<br>
• Integración total con sistemas existentes<br><br>
<b>Beneficios:</b> Reduce 70% el tiempo de procesamiento, 95% de precisión, reportes automáticos y disponibilidad 24/7.`;
        } else if (lowerMessage.includes('precio') || lowerMessage.includes('costo') || lowerMessage.includes('plan') || lowerMessage.includes('suscripción') || lowerMessage.includes('tarifa')) {
            return `<b>Planes de Suscripción de CastelaSoft:</b><br><br>
<b>Plan Básico - $2/mes:</b><br>
• Automatización de 100 casos/mes<br>
• Soporte por email<br>
• Reportes básicos<br>
• NO incluye análisis predictivo<br><br>
<b>Plan Premium - $10/mes:</b><br>
• Casos ilimitados<br>
• Soporte prioritario 24/7<br>
• Reportes avanzados<br>
• Análisis predictivo incluido<br><br>
<b>Plan Educativo - GRATIS:</b><br>
• Para estudiantes y docentes<br>
• Funcionalidades Premium completas<br>
• Requiere validación académica<br>
• Comunidad exclusiva`;
        } else if (lowerMessage.includes('característica') || lowerMessage.includes('funcionalidad') || lowerMessage.includes('qué hace') || lowerMessage.includes('qué puede')) {
            return `<b>Características de CastelaSoft:</b><br><br>
1. <b>Inteligencia Artificial:</b> Algoritmos de machine learning para análisis inteligente de casos especiales<br>
2. <b>Automatización Completa:</b> Procesamiento automático de documentos y casos con mínima intervención humana<br>
3. <b>Análisis Predictivo:</b> Predicción de resultados y tendencias basadas en datos históricos<br>
4. <b>Seguridad Avanzada:</b> Protección de datos con encriptación y protocolos de seguridad<br>
5. <b>Interfaz Intuitiva:</b> Diseño centrado en el usuario para facilitar la adopción<br>
6. <b>Integración Total:</b> Compatibilidad con sistemas existentes de la facultad<br><br>
El sistema reduce el tiempo de procesamiento en un 70% y tiene una precisión del 95% 🐱`;
        } else if (lowerMessage.includes('beneficio') || lowerMessage.includes('ventaja') || lowerMessage.includes('por qué')) {
            return `<b>Beneficios de CastelaSoft:</b><br><br>
✅ <b>Reducción del 70% en tiempo de procesamiento:</b> Automatiza tareas repetitivas y acelera la resolución de casos<br>
✅ <b>Precisión del 95% en análisis:</b> Minimiza errores humanos con algoritmos de IA avanzados<br>
✅ <b>Reportes Automáticos:</b> Genera informes detallados y estadísticas en tiempo real<br>
✅ <b>Disponibilidad 24/7:</b> El sistema está siempre disponible para atender tus necesidades<br><br>
Todo esto gracias a la Inteligencia Artificial integrada en el sistema 🐱`;
        } else {
            return `¡Hola! Soy Kevin, el asistente virtual de CastelaSoft 🐱<br><br>
Entiendo tu pregunta. Para obtener una respuesta más precisa, te recomiendo:<br>
• Revisar las opciones rápidas arriba<br>
• Preguntarme sobre CastelaSoft, sus características, planes o procesos<br>
• Contactar al soporte en <b>ugartelaura3@gmail.com</b><br>
• Explorar las secciones de la página principal<br><br>
¿Hay algo específico sobre el sistema CastelaSoft en lo que pueda ayudarte?`;
        }
    }

    function handleQuickOption(opt) {
        let userQuestion = '';
        let fallbackMsg = '';
        
        if (opt === 'login') {
            userQuestion = '¿Cómo iniciar sesión?';
            fallbackMsg = `<b>¿Cómo iniciar sesión?</b><br>
1. Selecciona tu carrera en el menú desplegable.<br>
2. Ingresa tu registro universitario.<br>
3. Escribe tu contraseña (si es tu primera vez, crea una nueva).<br>
4. Haz clic en <b>Iniciar Sesión</b>.<br>
¡Listo! Accederás al panel principal.`;
        } else if (opt === 'solicitud') {
            userQuestion = '¿Cómo solicitar un caso especial?';
            fallbackMsg = `<b>¿Cómo solicitar un caso especial?</b><br>
1. Inicia sesión en el sistema.<br>
2. Ve al menú <b>Solicitud Caso Especial</b>.<br>
3. Completa el formulario con los datos requeridos.<br>
4. Los documentos necesarios ya se encuentran en el sistema.<br>
5. Envía tu solicitud y espera la confirmación.`;
        } else if (opt === 'estado') {
            userQuestion = '¿Cómo ver el estado de mi solicitud?';
            fallbackMsg = `<b>¿Cómo ver el estado de mi solicitud?</b><br>
1. Inicia sesión y accede al panel.<br>
2. Haz clic en <b>Procesos Estados</b> en el menú lateral.<br>
3. Verás el listado y estado de tus solicitudes.<br>
Puedes consultar detalles y notificaciones aquí.`;
        } else if (opt === 'soporte') {
            userQuestion = '¿Cómo contactar soporte?';
            fallbackMsg = `<b>¿Cómo contactar soporte?</b><br>
Puedes escribirnos al correo <b>ugartelaura3@gmail.com</b> o usar la sección de <b>Contacto</b> en la página principal.<br>
¡Kevin siempre está para ayudarte!`;
        }
        
        // Mostrar pregunta del usuario
        showUserMessage(userQuestion);
        options.style.display = 'none';
        
        // Si hay API key, usar OpenAI; si no, usar respuesta predefinida
        if (OPENAI_CONFIG.apiKey) {
            showLoading(true);
            getOpenAIResponse(userQuestion).then(response => {
                showBotMessage(response);
                showLoading(false);
            }).catch(() => {
                // Fallback si falla la API
                showBotMessage(fallbackMsg);
                showLoading(false);
            });
        } else {
            showBotMessage(fallbackMsg);
        }
    }

    function showUserMessage(msg) {
        const div = document.createElement('div');
        div.className = 'kevin-message kevin-message-user';
        div.textContent = msg;
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function showBotMessage(msg) {
        const div = document.createElement('div');
        div.className = 'kevin-message kevin-message-bot';
        div.innerHTML = msg.replace(/\n/g, '<br>');
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function showLoading(show) {
        if (loadingIndicator) {
            loadingIndicator.style.display = show ? 'flex' : 'none';
        }
        if (show) {
            body.scrollTop = body.scrollHeight;
        }
    }

    function resetChat() {
        // Limpiar mensajes excepto el inicial y las opciones
        while (body.children.length > 2) {
            body.removeChild(body.lastChild);
        }
        options.style.display = 'flex';
        // Resetear historial (mantener system message)
        conversationHistory = [
            conversationHistory[0]
        ];
        input.value = '';
    }
});
