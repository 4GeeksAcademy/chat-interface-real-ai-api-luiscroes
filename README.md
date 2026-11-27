# Habla con la Máquina

Interfaz de chat conectada a un modelo de lenguaje real a través de la **API de Groq**, hecha con **Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS**. Toda la comunicación con la API se hace con `fetch` nativo, sin SDK.

**Demo en vivo:** https://chat-interface-real-ai-api-luiscroe.vercel.app

## Funcionalidades

- Campo de texto y botón de envío (Enter envía, Shift + Enter hace salto de línea).
- Conversación completa en pantalla, con mensajes del usuario y de la IA diferenciados visualmente.
- **Historial completo en cada petición:** el modelo recibe todos los mensajes anteriores y mantiene el contexto.
- Indicador **"pensando…"** mientras se espera la respuesta.
- **Mensajes de error legibles** cuando la API responde con un estado distinto de 2xx (clave inválida, límite de peticiones, modelo no disponible, error del servidor…) o cuando falla la red.
- **Uso de tokens acumulado en la sesión:** tokens de prompt, de respuesta y totales, más el número de peticiones.
- **Métricas extra de cada respuesta:** nombre del modelo, tiempo de respuesta y velocidad en tokens por segundo.
- **Selector de modelo** en la cabecera.
- **Persistencia con `localStorage`:** al recargar la página, la conversación, los totales y el modelo elegido siguen ahí.
- Botón **"Borrar conversación"**, que vacía el estado y el `localStorage`.
- Diseño responsive: en móvil el panel lateral de uso se sustituye por una barra compacta de tokens.

## Cómo ejecutarlo

1. Crea una clave gratuita en [console.groq.com/keys](https://console.groq.com/keys).
2. Copia el archivo de ejemplo y pega tu clave:

   ```bash
   cp .env.example .env.local
   # edita .env.local → GROQ_API_KEY=tu_clave
   ```

3. Instala y arranca:

   ```bash
   npm install
   npm run dev
   ```

Abre http://localhost:3000. Para verificar el proyecto: `npm run lint` y `npm run build`.

`.env.local` está en `.gitignore`: la clave nunca se sube al repositorio.

## Arquitectura

```
src/
  app/
    page.tsx                 monta <ChatApp />
    layout.tsx               layout raíz (lang="es")
    globals.css              estilos del diseño generado con v0
    api/chat/route.ts        ruta de servidor que llama a Groq con la clave secreta
  components/chat/           ChatApp, ChatHeader, MessageList, MessageBubble, ThinkingIndicator,
                             ErrorBanner, Composer, UsagePanel, MobileStats, SparkIcon
  hooks/useChat.ts           estado del chat (useState), persistencia (useEffect) y envío (async/await)
  lib/
    groq.ts                  fetch a la API de Groq con cabeceras manuales
    models.ts                modelos disponibles y sus parámetros
    errors.ts                mensajes de error legibles según el código HTTP
    metrics.ts               cálculo y formato de tokens, tiempos y tokens/s
    storage.ts               lectura y escritura segura en localStorage
  types/chat.ts              tipos de mensajes, métricas y respuestas
```

### Flujo de una petición

1. El usuario envía un mensaje. `useChat` lo añade al estado y activa `isLoading` ("pensando…").
2. El navegador hace `fetch('/api/chat')` con **todo el historial** y el modelo elegido.
3. La ruta `/api/chat` (en el servidor) llama a `https://api.groq.com/openai/v1/chat/completions` con `fetch`, poniendo a mano las cabeceras `Authorization: Bearer <GROQ_API_KEY>` y `Content-Type: application/json`.
4. Si Groq responde con un estado distinto de 2xx, la ruta devuelve ese mismo estado con un mensaje legible en español, que se muestra en un aviso encima del campo de texto.
5. Si todo va bien, se añade la respuesta de la IA, se suman sus tokens a los totales de la sesión y se guarda todo en `localStorage`.

### ¿Por qué una ruta de servidor y no `NEXT_PUBLIC_GROQ_API_KEY`?

Cualquier variable con prefijo `NEXT_PUBLIC_` se incrusta en el JavaScript que descarga el navegador, así que cualquiera podría leer la clave desde las herramientas de desarrollo. Aquí la clave se lee como `GROQ_API_KEY` solo en el servidor (`src/app/api/chat/route.ts`) y nunca llega al cliente. La llamada a Groq sigue siendo un `fetch` manual con sus cabeceras, como pide el enunciado.

### Modelos

El enunciado propone `qwen/qwen3.6-27b`, pero ese modelo (y los Llama 3 de chat) ya no aparecen en el plan gratuito de Groq al consultar `GET /openai/v1/models`. El selector ofrece los modelos disponibles:

| Modelo | ID | Nota |
|---|---|---|
| Qwen 3.8 27B (por defecto) | `qwen/qwen3.8-27b` | Sucesor directo del modelo del enunciado. Se envía `reasoning_format: "hidden"` para que no muestre su razonamiento interno. |
| GPT-OSS 120B | `openai/gpt-oss-120b` | Se envía `include_reasoning: false`. |
| GPT-OSS 20B | `openai/gpt-oss-20b` | Más rápido y ligero. |

## Métricas

Groq devuelve un objeto `usage` en cada respuesta. La app lo usa así:

| Métrica | De dónde sale | Qué significa |
|---|---|---|
| **Prompt** | `usage.prompt_tokens` | Tokens de entrada: el mensaje de sistema más todo el historial. Crece en cada turno porque se reenvía la conversación entera. |
| **Respuesta** | `usage.completion_tokens` | Tokens que ha generado el modelo. |
| **Total** | `usage.total_tokens` | Suma de los dos anteriores. Es lo que cuenta para los límites de la API. |
| **Tiempo** | `performance.now()` en el navegador | Tiempo de ida y vuelta de la petición, tal como lo percibe el usuario. |
| **Velocidad (tok/s)** | `completion_tokens / usage.completion_time` | Velocidad de generación del modelo en el servidor de Groq. |
| **Modelo** | campo `model` de la respuesta | El modelo que ha contestado de verdad. |

Los tres primeros se acumulan durante toda la sesión y se reinician al pulsar "Borrar conversación".

## Diseño con v0

El layout inicial se generó con [v0.dev](https://v0.dev): una cabecera con la marca, el selector de modelo y el botón de borrar; una columna de chat con burbujas diferenciadas, indicador de "pensando", aviso de error y caja de texto; y un panel lateral con el uso de tokens y el rendimiento de la última respuesta. El código exportado se incorporó primero tal cual (commit propio) y después se dividió en componentes y se conectó a la lógica real.
