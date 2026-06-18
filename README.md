# Parroquia San José de Calasanz — Sitio web

Sitio web moderno para la **Parroquia San José de Calasanz** (Padres Escolapios,
Barrio Calasanz, Medellín). Hecho con **Next.js 16**, **React 19**, **Tailwind
CSS v4** y **MongoDB (Mongoose)**.

Estética católica, sobria y elegante: paleta **champaña / café / dorado** y
tipografías **Cinzel** (títulos) y **Cormorant Garamond** (texto).

---

## ✨ Qué incluye

### Sitio público (feligreses — sin necesidad de cuenta)
- **Inicio** con la fachada de la iglesia, bienvenida y accesos rápidos.
- **Información general**: historia, misión y datos de la parroquia.
- **Horario de misas** completo.
- **Sacramentos** con sus requisitos.
- **Talleres y grupos** parroquiales.
- **Iniciativas** pastorales y sociales.
- **Intenciones de misa**: formulario para solicitar una misa (por un difunto,
  acción de gracias, etc.). No requiere registro.
- **Contacto y ubicación** con mapa, teléfono y WhatsApp.

### Panel de administración (solo el administrador inicia sesión)
- Aprobar / rechazar las **intenciones de misa** que envían los feligreses.
- Gestionar la **programación de misas**.
- Crear y editar **talleres** e **iniciativas**.
- Editar los **sacramentos** y sus requisitos.
- Editar la **información general** y los datos de contacto.

---

## 🚀 Cómo ejecutarlo

> Requisitos: **Node.js 20.9+** (tienes Node 22) y conexión a internet
> (MongoDB Atlas).

```bash
# 1. Instalar dependencias
npm install

# 2. Cargar los datos iniciales y crear el administrador (solo la primera vez)
npm run seed

# 3. Arrancar en modo desarrollo
npm run dev
```

Luego abre **http://localhost:3000** (o el puerto que indique la consola).

### Para producción
```bash
npm run build
npm start
```

---

## 🔐 Acceso al panel de administración

- URL: **/admin/login** (también hay un enlace discreto "Administración" en el pie de página).
- Usuario y contraseña iniciales (definidos en `.env.local`):
  - **Correo:** `admin@parroquiacalasanz.org`
  - **Contraseña:** `Calasanz2026*`

> ⚠️ **Importante:** cambia esta contraseña. Puedes hacerlo editando
> `SEED_ADMIN_PASSWORD` en `.env.local` y volviendo a ejecutar `npm run seed`
> (elimina antes el admin anterior en la base de datos), o pídeme que agregue
> una opción de "cambiar contraseña" en el panel.

---

## ⚙️ Variables de entorno (`.env.local`)

```
MONGODB_URI=...      # Cadena de conexión a MongoDB (base de datos: parroquia_calasanz)
JWT_SECRET=...       # Clave para firmar la sesión del administrador
SEED_ADMIN_EMAIL=... # Correo del administrador inicial
SEED_ADMIN_PASSWORD=...
SEED_ADMIN_NAME=...
```

> La base de datos usada es **`parroquia_calasanz`**, separada del otro proyecto
> que comparte el mismo clúster. No se toca ninguna otra base de datos.

---

## 🖼️ Imágenes

- La foto de la fachada está en `public/iglesia-fachada.jpg` y se usa en el
  inicio y en la página de información.
- Para **talleres** e **iniciativas** puedes pegar la **URL de una imagen** desde
  el panel de administración (campo "URL de imagen").
- ¿Quieres usar fotos propias en otras secciones? Colócalas en la carpeta
  `public/` y avísame para enlazarlas.

---

## 🗂️ Estructura del proyecto

```
app/
  (public)/        → páginas públicas (inicio, misas, sacramentos, etc.)
  admin/           → panel de administración + login
  api/             → endpoints (auth, intenciones, CRUD del admin)
components/        → encabezado, pie, formularios, panel admin
lib/
  models/          → modelos de Mongoose
  mongodb.ts       → conexión a la base de datos
  auth.ts / jwt.ts → sesión del administrador
  defaults.ts      → datos reales de la parroquia (usados por el seed)
  data.ts          → lectura de datos para las páginas
proxy.ts           → protege las rutas /admin
scripts/seed.ts    → carga inicial de datos
```

---

## ☁️ Publicar en internet (sugerencia)

La forma más sencilla es **Vercel** (gratis para este tipo de sitio):
1. Sube el proyecto a un repositorio de GitHub.
2. Conéctalo en vercel.com.
3. Agrega las mismas variables de entorno (`MONGODB_URI`, `JWT_SECRET`, etc.).
4. En MongoDB Atlas, permite el acceso desde Vercel (Network Access → `0.0.0.0/0`
   o las IPs de Vercel).

Con gusto te ayudo con este paso cuando quieras.
