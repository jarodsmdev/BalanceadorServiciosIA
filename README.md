# API AI - Balanceador de Servicios de IA

---

API REST que funciona como balanceador de carga (load balancer) para múltiples servicios de IA, implementando un algoritmo Round Robin para distribuir las peticiones entre diferentes proveedores.

## Descripción

Este proyecto proporciona una API unificada que distribuye las peticiones de chat entre varios servicios de IA:

- **Groq**
- **Cerebras**
- **Google Gemini**
- **DeepSeek**
- **OpenAI**

Cada petición se enruta automáticamente al siguiente servicio en la lista, balanceando la carga entre todos los proveedores disponibles.

## Características

- [✔] Balanceo de carga Round Robin entre múltiples servicios de IA
- [✔] Streaming de respuestas en tiempo real (Server-Sent Events)
- [✔] API REST sencilla con un único endpoint `/chat`
- [✔] Soporte para múltiples proveedores de IA
- [✔] Desarrollado con TypeScript y Bun

## Requisitos

- [Bun](https://bun.sh) v1.3.5 o superior
- Variables de entorno para las API keys de los servicios que desees usar

## Instalación

Instalar dependencias:

```bash
bun install
```

## Configuración

Configura las variables de entorno necesarias para los servicios de IA que vayas a utilizar:

```bash
# Ejemplo de variables de entorno
GROQ_API_KEY=tu_api_key
CEREBRAS_API_KEY=tu_api_key
GOOGLE_API_KEY=tu_api_key
DEEPSEEK_API_KEY=tu_api_key
OPENAI_API_KEY=tu_api_key
PORT=3000  # Opcional, por defecto es 3000
```

## 🏃 Ejecución

### Modo desarrollo (con hot reload):

```bash
bun run dev
```

### Modo producción:

```bash
bun start
```

O directamente:

```bash
bun run index.ts
```

Se mostrará un mensaje similar a este al iniciar el servidor:

```bash
================================================
 █████╗ ██╗    ██████╗ ███████╗███████╗████████╗
██╔══██╗██║    ██╔══██╗██╔════╝██╔════╝╚══██╔══╝
███████║██║    ██████╔╝█████╗  ███████╗   ██║
██╔══██║██║    ██╔══██╗██╔══╝  ╚════██║   ██║
██║  ██║██║    ██║  ██║███████╗███████║   ██║
╚═╝  ╚═╝╚═╝    ╚═╝  ╚═╝╚══════╝╚══════╝   ╚═╝
================================================
[✔] API REST ejecutándose en http://localhost:3000/
```


## Uso de la API

### Endpoint: POST /chat

Envía mensajes al servicio de IA:

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Hola, ¿cómo estás?"
      }
    ]
  }'
```

**Estructura del mensaje:**

```typescript
{
  "messages": [
    {
      "role": "user" | "assistant" | "system",
      "content": "texto del mensaje"
    }
  ]
}
```

La respuesta se transmite como un stream (text/event-stream) para obtener las respuestas en tiempo real.

## Estructura del Proyecto

```
.
├── index.ts          # Servidor principal y balanceador Round Robin
├── package.json      # Dependencias y scripts
├── tsconfig.json     # Configuración de TypeScript
├── services/         # Implementaciones de servicios de IA
│   ├── cerebras.ts
│   ├── deepseek.ts
│   ├── gemini.ts
│   ├── groq.ts
│   └── openai.ts
├── types/
│    └── types.ts     # Definiciones de tipos TypeScript
├── env               # Variables de entorno
└── README.md         # Documentación del proyecto
```

## Notas

- El balanceo Round Robin distribuye las peticiones de forma secuencial entre todos los servicios configurados
- Asegúrate de tener configuradas las API keys de los servicios que desees utilizar
- El proyecto utiliza Bun como runtime, que ofrece mejor rendimiento que Node.js

---
