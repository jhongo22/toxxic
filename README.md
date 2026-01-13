# Toxxic - Tienda de Ropa (Next.js + TypeScript)

Este es un proyecto migrado de PHP a Next.js 15 con TypeScript. Es una tienda de ropa llamada "Toxxic" con panel de administración completo.

## Características

### Frontend (Público)
- ✅ Página de inicio con banner y productos destacados
- ✅ Catálogo de productos con carrito de compras
- ✅ Carrito de compras funcional con localStorage
- ✅ Formulario de contacto
- ✅ Página "Sobre Nosotros"
- ✅ Diseño responsive

### Backend (Panel Admin)
- ✅ Dashboard con estadísticas
- ✅ Gestión de usuarios (CRUD completo)
- ✅ Gestión de productos (CRUD completo)
- ✅ Gestión de mensajes de contacto
- ✅ Autenticación simulada (login)

## Tecnologías Utilizadas

- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **React 19** - Biblioteca de UI
- **Tailwind CSS** - Framework de CSS (opcional)
- **SweetAlert2** - Alertas bonitas
- **js-cookie** - Manejo de cookies

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador:
```
http://localhost:3000
```

## Credenciales de Acceso

Para acceder al panel administrativo:

- **Usuario:** `admin`
- **Contraseña:** `admin123`

## Estructura del Proyecto

```
toxxic-nextjs/
├── app/                    # App Router de Next.js
│   ├── admin/             # Panel de administración
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── usuarios/      # Gestión de usuarios
│   │   ├── productos/     # Gestión de productos
│   │   └── contactos/     # Gestión de contactos
│   ├── shop/              # Catálogo de productos
│   ├── contact/           # Formulario de contacto
│   ├── about/             # Página sobre nosotros
│   ├── login/             # Página de login
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   └── globals.css        # Estilos globales
├── components/            # Componentes reutilizables
│   ├── Header.tsx         # Header con navegación
│   └── Footer.tsx         # Footer
├── contexts/              # Contexts de React
│   ├── AuthContext.tsx    # Contexto de autenticación
│   └── CarritoContext.tsx # Contexto del carrito
├── lib/                   # Utilidades y datos
│   └── data.ts            # Datos de prueba (mock data)
├── types/                 # Tipos TypeScript
│   └── index.ts           # Definición de tipos
└── public/                # Archivos estáticos
    └── Toxxic/
        └── images/        # Imágenes de productos

```

## Funcionalidades Implementadas

### Carrito de Compras
- Agregar productos
- Eliminar productos
- Persistencia con localStorage
- Cálculo automático del total

### Panel de Administración
- **Dashboard:** Vista general con estadísticas
- **Usuarios:**
  - Listar usuarios
  - Registrar nuevo usuario
  - Editar usuario
  - Activar/Desactivar usuario
  - Eliminar usuario
- **Productos:**
  - Listar productos
  - Registrar nuevo producto
  - Editar producto
  - Cambiar disponibilidad
  - Eliminar producto
- **Contactos:**
  - Ver mensajes recibidos
  - Ver detalle de mensaje
  - Eliminar mensaje

## Datos de Prueba

El proyecto utiliza datos quemados (hardcoded) en lugar de base de datos real:

- **12 productos** con precios y tallas variados
- **3 usuarios** de ejemplo (incluyendo admin)
- **5 mensajes** de contacto de prueba

## Estilos

El proyecto mantiene el estilo visual original del template PHP "Toxxic":
- Colores: Negro y amarillo (#faba00)
- Diseño moderno y urbano
- Efectos hover en productos
- Layout responsive

## Próximos Pasos (Opcionales)

Si deseas continuar desarrollando el proyecto, aquí hay algunas mejoras posibles:

1. **Base de Datos Real:**
   - Implementar Prisma ORM
   - Conectar a MySQL/PostgreSQL
   - Migrar datos de prueba a DB

2. **Autenticación:**
   - Implementar NextAuth.js
   - Hash de contraseñas (bcrypt)
   - Tokens JWT

3. **Funcionalidades:**
   - Pasarela de pagos real
   - Envío de emails
   - Carga de imágenes al servidor
   - Búsqueda y filtros de productos

4. **Testing:**
   - Tests unitarios con Jest
   - Tests E2E con Playwright

5. **Deploy:**
   - Vercel (recomendado para Next.js)
   - Docker
   - AWS/DigitalOcean

## Notas Importantes

- El proyecto es completamente funcional sin base de datos
- Todos los datos se almacenan en memoria (se reinician al recargar)
- El carrito usa localStorage para persistencia
- La autenticación es simulada (solo para demostración)

## Créditos

- **Diseño Original:** Template Toxxic (PHP)
- **Migración a Next.js:** Claude Code
- **Año:** 2025

## Licencia

Este proyecto es para fines educativos y de demostración.
