# 🤖 Chatbot Kevin con OpenAI

## Descripción

El chatbot Kevin ha sido mejorado con integración de OpenAI para proporcionar respuestas inteligentes y conversaciones naturales. El sistema incluye un fallback automático a respuestas predefinidas si no hay API key configurada.

## 🚀 Características

- ✅ Integración con OpenAI API (GPT-3.5-turbo)
- ✅ Conversación natural y contextual
- ✅ Historial de conversación mantenido
- ✅ Fallback automático a respuestas predefinidas
- ✅ Indicador de carga visual
- ✅ Opciones rápidas mantenidas
- ✅ Interfaz mejorada con campo de texto

## 📋 Configuración

### Paso 1: Obtener API Key de OpenAI

1. Visita [https://platform.openai.com/](https://platform.openai.com/)
2. Crea una cuenta o inicia sesión
3. Ve a **API Keys** en tu dashboard
4. Crea una nueva API key
5. Copia la clave (comienza con `sk-`)

### Paso 2: Configurar la API Key

Tienes **3 opciones** para configurar la API key:

#### Opción 1: Archivo de configuración (Recomendado para desarrollo)

1. Copia `config.example.js` como `config.js`:
   ```bash
   cp config.example.js config.js
   ```

2. Edita `config.js` y agrega tu API key:
   ```javascript
   window.OPENAI_API_KEY = 'sk-tu-api-key-real-aqui';
   ```

3. Agrega el script antes de `script.js` en `index.html`:
   ```html
   <script src="config.js"></script>
   <script src="script.js" defer></script>
   ```

#### Opción 2: localStorage (Para pruebas rápidas)

Abre la consola del navegador (F12) y ejecuta:
```javascript
localStorage.setItem('openai_api_key', 'sk-tu-api-key-aqui');
```

Luego recarga la página.

#### Opción 3: Variables de entorno (Para producción)

En un entorno de producción, configura la API key a través de variables de entorno del servidor y pásala al frontend de forma segura.

## 🔒 Seguridad

⚠️ **IMPORTANTE**: Nunca expongas tu API key directamente en el código fuente público.

- Para desarrollo local: Usa `config.js` (agregado a `.gitignore`)
- Para producción: Usa un backend proxy que maneje la API key de forma segura
- Considera usar límites de rate limiting en tu API key

## 💰 Costos

OpenAI cobra por uso de la API. El modelo `gpt-3.5-turbo` es económico:
- Aproximadamente $0.002 por 1K tokens
- Cada conversación típica usa ~200-500 tokens

Revisa los precios actuales en: [https://openai.com/pricing](https://openai.com/pricing)

## 🛠️ Personalización

### Cambiar el modelo

En `script.js`, modifica la configuración:
```javascript
const OPENAI_CONFIG = {
    apiKey: window.OPENAI_API_KEY || localStorage.getItem('openai_api_key') || '',
    model: 'gpt-4', // Cambiar a gpt-4 para mejor calidad (más costoso)
    maxTokens: 500,
    temperature: 0.7 // 0.0 = más determinista, 1.0 = más creativo
};
```

### Personalizar el prompt del sistema

En `script.js`, modifica el mensaje del sistema:
```javascript
let conversationHistory = [
    {
        role: 'system',
        content: 'Tu prompt personalizado aquí...'
    }
];
```

## 🐛 Solución de Problemas

### El chatbot no responde con IA

1. Verifica que la API key esté configurada correctamente
2. Revisa la consola del navegador (F12) para errores
3. Verifica tu conexión a internet
4. Confirma que tienes créditos en tu cuenta de OpenAI

### Error: "API key not found"

- Asegúrate de haber configurado la API key usando una de las opciones mencionadas
- Verifica que el archivo `config.js` esté cargado antes de `script.js`

### Error: "Insufficient quota"

- Tu cuenta de OpenAI no tiene créditos suficientes
- Agrega créditos en: [https://platform.openai.com/account/billing](https://platform.openai.com/account/billing)

## 📝 Notas

- El chatbot funciona sin API key usando respuestas predefinidas
- El historial de conversación se mantiene durante la sesión
- El historial se limpia al cerrar y reabrir el chatbot
- Se limita automáticamente a 20 mensajes para optimizar tokens

## 🔄 Actualizaciones Futuras

Posibles mejoras:
- [ ] Persistencia del historial en localStorage
- [ ] Soporte para múltiples idiomas
- [ ] Integración con backend propio para mayor seguridad
- [ ] Análisis de sentimientos
- [ ] Respuestas con formato markdown mejorado

