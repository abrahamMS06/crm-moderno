# CRM Moderno

CRM completo y moderno construido con las últimas tecnologías web.

## Características

- ✅ **Gestión de clientes** - CRUD completo con información detallada
- ✅ **Sistema de tareas** - Tablero Kanban con estados (pendiente, en revisión, completado)
- ✅ **Chat cifrado** - Mensajería interna con cifrado end-to-end
- ✅ **Autenticación** - Sistema de login seguro con NextAuth
- ✅ **Panel de administración** - Dashboard centralizado
- ✅ **Base de datos local** - SQLite para facilidad de instalación
- ✅ **API RESTful** - Endpoints completos para todas las operaciones

## Tecnologías

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **UI:** React 19 + Tailwind CSS 4
- **Base de datos:** SQLite + Prisma ORM
- **Autenticación:** NextAuth v4
- **Criptografía:** Web Crypto API (para chat cifrado)

## Instalación

### Requisitos previos

- Node.js 18+ 
- npm o yarn

### Pasos de instalación

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/abrahamMS06/crm-moderno.git
   cd crm-moderno
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**
   
   Crea un archivo `.env` en la raíz del proyecto:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"
   
   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="tu-secreto-aqui-cambialo-en-produccion"
   
   # SMTP (opcional - para envío de correos)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT="587"
   SMTP_USER="tu-email@gmail.com"
   SMTP_PASSWORD="tu-password-app"
   ```

   **Importante:** Genera un secreto único para `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

4. **Inicializa la base de datos**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

6. **Abre tu navegador**
   ```
   http://localhost:3000
   ```

## Uso

### Primer uso

1. Abre `http://localhost:3000`
2. Haz clic en "Regístrate"
3. Crea tu cuenta (el primer usuario será administrador)
4. Inicia sesión

### Funcionalidades

#### Clientes
- Crea, edita y elimina clientes
- Almacena información completa: nombre, email, teléfono, empresa, dirección, notas
- Vincula tareas a clientes específicos

#### Tareas
- Crea tareas con título, descripción y prioridad
- Asigna tareas a usuarios específicos
- Organiza por estado: pendiente, en revisión, completado
- Establece fechas de vencimiento
- Vincula tareas a clientes

#### Chat Cifrado
- Envía mensajes cifrados a otros usuarios del sistema
- Los mensajes se cifran en el cliente antes de enviarse
- Solo el destinatario puede descifrar los mensajes

## Estructura del proyecto

```
crm-moderno/
├── prisma/
│   ├── schema.prisma      # Esquema de la base de datos
│   └── migrations/        # Migraciones de la BD
├── src/
│   ├── app/
│   │   ├── api/          # Endpoints de la API REST
│   │   │   ├── auth/     # Autenticación
│   │   │   ├── clients/  # CRUD de clientes
│   │   │   ├── tasks/    # CRUD de tareas
│   │   │   └── messages/ # Chat cifrado
│   │   ├── auth/         # Páginas de login/registro
│   │   ├── dashboard/    # Panel principal
│   │   └── layout.tsx    # Layout principal
│   └── lib/
│       ├── auth.ts       # Configuración de NextAuth
│       └── db.ts         # Cliente de Prisma
├── .env                  # Variables de entorno (no subir a git)
├── package.json
└── tsconfig.json
```

## API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/[...nextauth]` - Login/Logout (NextAuth)

### Clientes
- `GET /api/clients` - Listar todos los clientes
- `POST /api/clients` - Crear nuevo cliente
- `GET /api/clients/[id]` - Obtener un cliente
- `PUT /api/clients/[id]` - Actualizar cliente
- `DELETE /api/clients/[id]` - Eliminar cliente

### Tareas
- `GET /api/tasks` - Listar todas las tareas
- `POST /api/tasks` - Crear nueva tarea
- `GET /api/tasks/[id]` - Obtener una tarea
- `PUT /api/tasks/[id]` - Actualizar tarea
- `DELETE /api/tasks/[id]` - Eliminar tarea

### Mensajes
- `GET /api/messages` - Obtener conversaciones
- `POST /api/messages` - Enviar mensaje cifrado

## Comandos útiles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar en producción
npm start

# Abrir Prisma Studio (GUI de la base de datos)
npx prisma studio

# Resetear la base de datos
npx prisma migrate reset
```

## Seguridad

- Contraseñas hasheadas con bcrypt
- Sesiones JWT con NextAuth
- Chat cifrado end-to-end con Web Crypto API
- Variables de entorno para secretos
- Validación de datos con Zod
- Protección CSRF con NextAuth

## Despliegue

### Vercel (recomendado)

1. Sube el código a GitHub
2. Importa el repositorio en Vercel
3. Agrega las variables de entorno
4. Deploy

### Outras plataformas

El proyecto está configurado para funcionar en cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- Render
- DigitalOcean App Platform

**Nota:** Para producción, considera usar PostgreSQL en lugar de SQLite.

## Licencia

MIT License - ver archivo [LICENSE](LICENSE) para más detalles.

## Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Soporte

Si tienes problemas o preguntas, abre un issue en el repositorio.

---

Hecho con ❤️ por Abraham Méndez Sánchez
