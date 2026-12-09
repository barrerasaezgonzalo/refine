# Refine AI

**Convierte una idea en un prompt refinado.**

Refine AI es una aplicación que ayuda a transformar ideas e instrucciones iniciales en prompts más claros, estructurados y efectivos para trabajar con modelos de inteligencia artificial.

## ✨ Características

- **Mejora directa:** transforma una idea en un prompt optimizado.
- **Modo guiado:** genera preguntas para obtener información adicional antes de refinar el prompt.
- **Vista previa:** permite revisar la idea original y el resultado refinado.
- **Mejoras aplicadas:** muestra los cambios realizados durante el proceso.
- **Historial:** guarda los prompts refinados y permite recuperar versiones anteriores.
- **Copiar:** copia el prompt al portapapeles.
- **Descargar:** permite descargar el prompt como archivo de texto.
- **Integración con ChatGPT:** abre ChatGPT con el prompt preparado.

## 🛠️ Tecnologías

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React
- Supabase
- Groq API

## ⚙️ Configuración

### Requisitos

- Node.js
- Una cuenta de Supabase
- Una API Key de Groq

### Instalación

Clona el repositorio:

```bash
git clone <REPOSITORY_URL>
cd refine-ai
```

Instala las dependencias:

```bash
npm install
```

### Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GROQ_API_KEY=
```

Completa las variables con las credenciales correspondientes.

### Supabase

El proyecto utiliza Supabase para autenticación e historial.

Es necesario configurar:

- Google como proveedor de autenticación.
- La URL de callback `/auth/callback`.
- La tabla `prompt_history`.
- Las políticas de Row Level Security (RLS).

### Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## 📂 Funcionalidades principales

### Refinamiento de prompts

El usuario puede elegir entre dos modalidades:

- **Directa:** genera una versión refinada sin preguntas adicionales.
- **Guiada:** genera preguntas para completar el contexto y posteriormente construir el prompt.

### Historial

Los prompts refinados se almacenan en Supabase asociados al usuario autenticado.

La aplicación recupera los últimos 30 registros, ordenados por fecha de creación.

Desde el historial es posible recuperar una versión anterior y visualizarla nuevamente.

## 🔒 Seguridad

- Autenticación mediante Supabase.
- Historial asociado al usuario autenticado.
- Políticas RLS para proteger los registros de cada usuario.
- La API Key de Groq se mantiene del lado del servidor.

## 📌 Estado del proyecto

Proyecto en desarrollo.

---

**Refine AI**  
*Una buena respuesta comienza con un buen prompt.*