const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const QRCode = require('qrcode');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Función para obtener la IP local
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const interface of interfaces[name]) {
            if (interface.family === 'IPv4' && !interface.internal) {
                return interface.address;
            }
        }
    }
    return '127.0.0.1';
}

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(session({
    secret: 'tu_secreto_super_seguro',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// Base de datos
const db = new sqlite3.Database('database.db');

// Crear tablas
db.serialize(() => {
    // Tabla de usuarios
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        isAdmin BOOLEAN DEFAULT 0,
        qrLimit INTEGER DEFAULT 10,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabla de QRs generados
    db.run(`CREATE TABLE IF NOT EXISTS qrcodes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER,
        content TEXT NOT NULL,
        filename TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users (id)
    )`);

    // Crear usuario administrador por defecto
    const adminPassword = bcrypt.hashSync('admin123', 10);
    db.run(`INSERT OR IGNORE INTO users (username, password, isAdmin, qrLimit) VALUES (?, ?, ?, ?)`, 
        ['admin', adminPassword, 1, 999999]);
});

// Middleware de autenticación
function requireAuth(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
}

function requireAdmin(req, res, next) {
    if (req.session.user && req.session.user.isAdmin) {
        next();
    } else {
        res.status(403).json({ error: 'Acceso denegado' });
    }
}

// Rutas
app.get('/', (req, res) => {
    if (req.session.user) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
        }
        
        req.session.user = {
            id: user.id,
            username: user.username,
            isAdmin: user.isAdmin,
            qrLimit: user.qrLimit
        };
        
        res.json({ success: true, redirect: '/dashboard' });
    });
});

app.get('/dashboard', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

// API para obtener QRs del usuario
app.get('/api/qrcodes', requireAuth, (req, res) => {
    db.all('SELECT * FROM qrcodes WHERE userId = ? ORDER BY createdAt DESC', [req.session.user.id], (err, qrcodes) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        res.json(qrcodes);
    });
});

// API para obtener datos del usuario actual
app.get('/api/user', requireAuth, (req, res) => {
    res.json({
        id: req.session.user.id,
        username: req.session.user.username,
        isAdmin: req.session.user.isAdmin,
        qrLimit: req.session.user.qrLimit
    });
});

// API para generar QR
app.post('/api/generate-qr', requireAuth, (req, res) => {
    const { content } = req.body;
    
    if (!content) {
        return res.status(400).json({ error: 'Contenido requerido' });
    }
    
    // Verificar límite de QRs
    db.get('SELECT COUNT(*) as count FROM qrcodes WHERE userId = ?', [req.session.user.id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (result.count >= req.session.user.qrLimit) {
            return res.status(403).json({ error: 'Has alcanzado tu límite de QRs' });
        }
        
        const filename = `qr_${Date.now()}_${req.session.user.id}.png`;
        const filepath = path.join(__dirname, 'public', 'qrs', filename);
        
        QRCode.toFile(filepath, content, {
            color: {
                dark: '#000000',
                light: '#00FF00'
            },
            width: 300
        }, (err) => {
            if (err) {
                return res.status(500).json({ error: 'Error al generar QR' });
            }
            
            // Guardar en base de datos
            db.run('INSERT INTO qrcodes (userId, content, filename) VALUES (?, ?, ?)', 
                [req.session.user.id, content, filename], function(err) {
                if (err) {
                    return res.status(500).json({ error: 'Error al guardar QR' });
                }
                
                res.json({ 
                    success: true, 
                    filename: filename,
                    qrId: this.lastID 
                });
            });
        });
    });
});

// API para administradores - obtener todos los usuarios
app.get('/api/users', requireAdmin, (req, res) => {
    db.all('SELECT id, username, isAdmin, qrLimit, createdAt FROM users ORDER BY createdAt DESC', (err, users) => {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        res.json(users);
    });
});

// API para administradores - crear usuario
app.post('/api/users', requireAdmin, (req, res) => {
    const { username, password, qrLimit } = req.body;
    
    if (!username || !password || !qrLimit) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    db.run('INSERT INTO users (username, password, qrLimit) VALUES (?, ?, ?)', 
        [username, hashedPassword, parseInt(qrLimit)], function(err) {
        if (err) {
            if (err.code === 'SQLITE_CONSTRAINT') {
                return res.status(400).json({ error: 'El nombre de usuario ya existe' });
            }
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        res.json({ success: true, userId: this.lastID });
    });
});

// API para administradores - eliminar usuario
app.delete('/api/users/:id', requireAdmin, (req, res) => {
    const userId = req.params.id;
    
    if (userId == req.session.user.id) {
        return res.status(400).json({ error: 'No puedes eliminar tu propia cuenta' });
    }
    
    db.run('DELETE FROM users WHERE id = ?', [userId], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json({ success: true });
    });
});

// API para administradores - actualizar límite de QRs
app.put('/api/users/:id/qrlimit', requireAdmin, (req, res) => {
    const { qrLimit } = req.body;
    const userId = req.params.id;
    
    if (!qrLimit) {
        return res.status(400).json({ error: 'Límite de QRs requerido' });
    }
    
    db.run('UPDATE users SET qrLimit = ? WHERE id = ?', [parseInt(qrLimit), userId], function(err) {
        if (err) {
            return res.status(500).json({ error: 'Error del servidor' });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json({ success: true });
    });
});

// Crear directorio para QRs si no existe
const fs = require('fs');
const qrDir = path.join(__dirname, 'public', 'qrs');
if (!fs.existsSync(qrDir)) {
    fs.mkdirSync(qrDir, { recursive: true });
}

app.listen(PORT, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log(`🚀 Tuticketya - Generador de QRs corriendo en puerto ${PORT}`);
    
    if (process.env.NODE_ENV === 'production') {
        console.log('🌍 Aplicación desplegada en la nube');
        console.log('👤 Usuario administrador: admin / admin123');
    } else {
        console.log(`💻 Accesible localmente en: http://localhost:${PORT}`);
        console.log(`🌐 También accesible desde tu red local en: http://${localIP}:${PORT}`);
        console.log('👤 Usuario administrador: admin / admin123');
        console.log('📱 Para acceder desde otros dispositivos, usa la IP de tu red local');
    }
});
