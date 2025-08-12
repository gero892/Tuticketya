# 🚀 Tuticketya - Generador de QRs con Sistema de Login

Una aplicación web moderna y estética para generar códigos QR con sistema de autenticación y gestión de usuarios.

## ✨ Características

- **🎨 Diseño Moderno**: Interfaz elegante con efectos visuales avanzados
- **🔐 Sistema de Login**: Autenticación segura con sesiones
- **👑 Usuario Administrador**: Acceso completo a todas las funcionalidades
- **👥 Gestión de Usuarios**: Crear, editar y eliminar usuarios
- **📊 Límites de QRs**: Asignar cantidad máxima de QRs por usuario
- **🎯 Generador de QRs**: Crear códigos QR personalizables
- **📚 Historial**: Ver todos los QRs generados
- **🎨 Tema Verde y Negro**: Colores vibrantes con efectos de transparencia
- **📱 Responsive**: Funciona perfectamente en todos los dispositivos
- **✨ Animaciones**: Efectos visuales suaves y atractivos

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js + Express
- **Base de Datos**: SQLite3
- **Autenticación**: Express-session + bcryptjs
- **Generación de QRs**: qrcode
- **Frontend**: HTML5 + CSS3 + JavaScript vanilla
- **Estilos**: CSS avanzado con gradientes, blur y animaciones

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## 🔧 Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd "Generador QRS"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor**
   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 👤 Credenciales por Defecto

**Usuario Administrador:**
- Usuario: `admin`
- Contraseña: `admin123`

## 🎯 Funcionalidades

### Para Todos los Usuarios
- **🎯 Generar QRs**: Crear códigos QR con texto, URLs o cualquier contenido
- **📚 Historial**: Ver todos los QRs generados con diseño atractivo
- **💾 Descargar QRs**: Guardar los códigos QR en formato PNG
- **📊 Límite de QRs**: Respetar la cantidad máxima asignada

### Para Administradores
- **👥 Gestión de Usuarios**: Crear nuevos usuarios con interfaz moderna
- **⚙️ Asignar Límites**: Definir cuántos QRs puede generar cada usuario
- **✏️ Editar Usuarios**: Modificar límites de QRs existentes
- **🗑️ Eliminar Usuarios**: Remover usuarios del sistema
- **📊 Vista General**: Ver estadísticas de todos los usuarios

## 🎨 Características del Diseño

Los códigos QR se generan con:
- **🎨 Colores**: Verde (#00FF00) sobre fondo negro (#000000)
- **📏 Tamaño**: 300x300 píxeles
- **🖼️ Formato**: PNG de alta calidad
- **📝 Contenido**: Texto, URLs, números de teléfono, etc.

### Efectos Visuales Incluidos:
- ✨ **Animaciones suaves** en todos los elementos
- 🌟 **Efectos de brillo** en botones y logos
- 💫 **Partículas flotantes** en el fondo
- 🎭 **Transiciones fluidas** entre estados
- 🔮 **Efectos de blur** y transparencia
- 📱 **Diseño responsive** para todos los dispositivos

## 🔒 Seguridad

- **🔐 Contraseñas**: Encriptadas con bcrypt (hash + salt)
- **🛡️ Sesiones**: Manejo seguro de sesiones de usuario
- **🚫 Autorización**: Verificación de permisos por ruta
- **✅ Validación**: Verificación de entrada de datos
- **🛡️ SQL Injection**: Prevenido con consultas parametrizadas

## 📁 Estructura del Proyecto

```
Generador QRS/
├── server.js              # Servidor principal
├── package.json           # Dependencias y scripts
├── database.db            # Base de datos SQLite (se crea automáticamente)
├── public/                # Archivos estáticos
│   ├── login.html         # Página de login con diseño moderno
│   ├── dashboard.html     # Dashboard principal con efectos visuales
│   └── qrs/              # Directorio de QRs generados
└── README.md              # Este archivo
```

## 🚀 Scripts Disponibles

- `npm start`: Inicia el servidor en modo producción
- `npm run dev`: Inicia el servidor en modo desarrollo con nodemon

## 🌐 Endpoints de la API

### Autenticación
- `POST /login` - Iniciar sesión
- `GET /logout` - Cerrar sesión
- `GET /api/user` - Obtener datos del usuario actual

### QRs
- `GET /api/qrcodes` - Obtener QRs del usuario
- `POST /api/generate-qr` - Generar nuevo QR

### Usuarios (Solo Admin)
- `GET /api/users` - Listar todos los usuarios
- `POST /api/users` - Crear nuevo usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `PUT /api/users/:id/qrlimit` - Actualizar límite de QRs

## 🔧 Configuración

### Puerto del Servidor
Por defecto el servidor corre en el puerto 3000. Para cambiar:
```bash
PORT=8080 npm start
```

### Base de Datos
La base de datos SQLite se crea automáticamente en `database.db`. Para resetear:
```bash
rm database.db
npm start
```

## 🐛 Solución de Problemas

### Error de Dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

### Puerto en Uso
```bash
# En Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# En Linux/Mac
lsof -i :3000
kill -9 <PID>
```

### Base de Datos Corrupta
```bash
rm database.db
npm start
```

## 📈 Próximas Mejoras

- [ ] 🎨 Panel de estadísticas con gráficos animados
- [ ] 🎭 Exportación de QRs en múltiples formatos
- [ ] 🌈 Personalización de colores por usuario
- [ ] 📋 Sistema de plantillas de QRs
- [ ] 🔌 API REST pública
- [ ] 🔐 Autenticación de dos factores
- [ ] 💾 Backup automático de base de datos
- [ ] 🎵 Efectos de sonido en la interfaz

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si tienes problemas o preguntas:
1. Revisa la sección de solución de problemas
2. Verifica que todas las dependencias estén instaladas
3. Asegúrate de que el puerto 3000 esté disponible
4. Revisa la consola del navegador para errores JavaScript

---

## 🎉 **¡Bienvenido a Tuticketya!**

**La aplicación más estética y moderna para generar códigos QR con gestión completa de usuarios.**

*Diseño elegante, funcionalidad completa y experiencia de usuario excepcional.* 🚀✨
