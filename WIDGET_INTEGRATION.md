# Integración del Widget CardevChat

## Configuración necesaria

1. **Despliega el backend de cardevchat2** (Render, Railway, Vercel, etc.).

2. **Crea el canal Webchat** en el panel de administración:
   - Ajustes → Canales → Habilitar Webchat
   - Copia el token del embed (formato `wc_xxx...`)

3. **Actualiza `index.html`** con tus valores:
   - Reemplaza `https://tu-backend.onrender.com` por la URL real de tu backend
   - Reemplaza `wc_tu_token_aqui` por el token del panel

## Atributos del widget

| Atributo | Descripción |
|----------|-------------|
| `src` | URL completa al widget (ej: `https://tu-backend.com/webchat/widget.js`) |
| `data-token` | Token del canal webchat |
| `data-welcome-message` | Mensaje de bienvenida (opcional, override) |
| `data-primary-color` | Color principal del widget (ej: `#c41e3a`) |
| `data-backend-url` | URL del backend (opcional, si el script se sirve desde otro origen) |

## Conectividad

El widget se conecta al backend vía Socket.IO en el namespace `/webchat`. Las conversaciones llegan al panel de administración de cardevchat2.
