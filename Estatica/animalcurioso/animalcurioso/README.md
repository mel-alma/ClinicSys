# AnimalCurioso

Sitio web de curiosidades del reino animal. Construido con **React + Vite** (frontend) y **Node.js + Express** (backend).

---

## Estructura del proyecto

```
animalcurioso/
├── frontend/   ← React + Vite
└── backend/    ← Node.js + Express + Nodemailer
```

---

## Instalación

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edita .env con tus credenciales de Gmail y WhatsApp
npm install
npm run dev
```

**Variables de entorno (backend/.env):**

| Variable         | Descripción                                      |
|-----------------|--------------------------------------------------|
| `PORT`           | Puerto del servidor (default: 3001)             |
| `FRONTEND_URL`   | URL del frontend para CORS                      |
| `EMAIL_USER`     | Tu correo Gmail                                 |
| `EMAIL_PASS`     | App Password de Gmail (no tu contraseña normal) |
| `EMAIL_DEST`     | Correo donde recibirás los mensajes             |
| `WHATSAPP_NUMBER`| Número con código de país, sin + (ej: 521234567890) |

> **Gmail App Password**: Ve a tu cuenta Google → Seguridad → Verificación en dos pasos → Contraseñas de aplicaciones. Genera una para "Correo".

### 2. Frontend

```bash
cd frontend
cp .env.example .env
# Ajusta VITE_API_URL si tu backend está en otro puerto
npm install
npm run dev
```

El frontend corre en `http://localhost:5173`.

---

## Páginas

| Ruta          | Descripción                                   |
|--------------|-----------------------------------------------|
| `/`           | Inicio: hero, categorías, dato curioso, animal destacado |
| `/categorias` | Categorías de animales con acordeón          |
| `/quiz`       | Quiz interactivo de 5 preguntas              |
| `/contacto`   | Formulario con envío por correo o WhatsApp   |

---

## Endpoints del backend

| Método | Ruta                    | Descripción                    |
|--------|------------------------|--------------------------------|
| GET    | `/api/health`           | Verificación del servidor      |
| POST   | `/api/contact/email`    | Envía correo con Nodemailer    |
| POST   | `/api/contact/whatsapp` | Genera URL de WhatsApp         |

### Body para `/api/contact/email`
```json
{ "nombre": "...", "email": "...", "asunto": "...", "mensaje": "..." }
```

### Body para `/api/contact/whatsapp`
```json
{ "nombre": "...", "mensaje": "..." }
```
