# 🚀 Guía de Despliegue en la Nube - Tuticketya

## 🌐 **Opciones de Despliegue**

### **🥇 Render (RECOMENDADO - GRATIS)**
- **Costo:** $0/mes para empezar
- **Dominio:** Incluye subdominio gratuito
- **Escalabilidad:** Automática
- **Configuración:** Muy fácil

### **🥈 Railway**
- **Costo:** $5/mes (500 horas gratis)
- **Dominio:** Incluye subdominio
- **Velocidad:** Muy rápido

### **🥉 DigitalOcean**
- **Costo:** $6/mes + dominio (~$10-15/año)
- **Control:** Total
- **Complejidad:** Media

## 📋 **Despliegue en Render (PASO A PASO)**

### **1️⃣ Crear cuenta en Render**
1. Ve a [render.com](https://render.com)
2. Haz clic en "Get Started"
3. Regístrate con GitHub o Google

### **2️⃣ Conectar tu repositorio**
1. Haz clic en "New +"
2. Selecciona "Web Service"
3. Conecta tu repositorio de GitHub
4. Selecciona el repositorio de Tuticketya

### **3️⃣ Configurar el servicio**
- **Name:** `tuticketya` (o el nombre que prefieras)
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Plan:** `Free`

### **4️⃣ Variables de entorno**
Agrega estas variables:
```
NODE_ENV=production
PORT=3000
```

### **5️⃣ Desplegar**
1. Haz clic en "Create Web Service"
2. Espera a que se complete el build
3. ¡Tu app estará disponible en `https://tuticketya.onrender.com`!

## 🔧 **Configuración del Dominio Personalizado**

### **Comprar dominio (opcional)**
1. **Namecheap:** ~$10-15/año
2. **GoDaddy:** ~$12-20/año
3. **Google Domains:** ~$12/año

### **Conectar dominio a Render**
1. En tu servicio de Render, ve a "Settings"
2. Sección "Custom Domains"
3. Agrega tu dominio
4. Configura los DNS según las instrucciones

## 📱 **URLs de Acceso**

### **Después del despliegue:**
- **🌍 Pública:** `https://tuticketya.onrender.com`
- **💻 Local:** `http://localhost:3000`
- ** Red local:** `http://192.168.100.29:3000`

### **Con dominio personalizado:**
- **🌍 Pública:** `https://tuticketya.com` (o el dominio que compres)

## 🚨 **Consideraciones Importantes**

### **Base de datos SQLite**
- **Problema:** SQLite no es ideal para producción
- **Solución:** Migrar a PostgreSQL (Render lo incluye gratis)

### **Sesiones**
- **Problema:** Las sesiones se pierden al reiniciar
- **Solución:** Usar Redis o almacenamiento de sesiones persistente

### **Archivos estáticos**
- **Problema:** Los archivos se pierden al reiniciar
- **Solución:** Usar CDN o almacenamiento en la nube

## 🔄 **Migración a PostgreSQL (Recomendado)**

### **1. Instalar dependencias**
```bash
npm install pg
```

### **2. Crear base de datos en Render**
1. Ve a "New +" → "PostgreSQL"
2. Configura la base de datos
3. Copia las credenciales

### **3. Actualizar código**
```javascript
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
```

## 📊 **Monitoreo y Logs**

### **En Render:**
- **Logs:** Automáticos en tiempo real
- **Métricas:** Uso de CPU, memoria, etc.
- **Alertas:** Configurables

### **Herramientas adicionales:**
- **Uptime Robot:** Monitoreo de disponibilidad
- **Sentry:** Monitoreo de errores

## 🎯 **Próximos Pasos Recomendados**

1. **✅ Desplegar en Render (gratis)**
2. **🔄 Migrar a PostgreSQL**
3. **🌐 Comprar dominio personalizado**
4. **📱 Implementar HTTPS automático**
5. **📊 Agregar monitoreo y analytics**

## 💰 **Costos Estimados**

### **Opción Básica (Gratis):**
- **Render:** $0/mes
- **Dominio:** $0 (subdominio incluido)
- **Total:** $0/mes

### **Opción Profesional:**
- **Render:** $7/mes
- **Dominio:** $12/año
- **Total:** ~$8/mes

## 🆘 **Soporte**

- **Render Docs:** [docs.render.com](https://docs.render.com)
- **Comunidad:** [Discord de Render](https://discord.gg/render)
- **GitHub Issues:** Para problemas específicos del código

---

**🎉 ¡Con esta guía tendrás Tuticketya funcionando en la nube en menos de 30 minutos!**
