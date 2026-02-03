const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'tehranprague';
const DATABASE_PATH = process.env.DATABASE_PATH || './experts.db';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database(DATABASE_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database at:', DATABASE_PATH);
    initDatabase();
  }
});

// Initialize database tables
function initDatabase() {
  db.serialize(() => {
    // Create users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        is_admin INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create experts table
    db.run(`
      CREATE TABLE IF NOT EXISTS experts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        fields TEXT DEFAULT '[]',
        phone TEXT,
        whatsapp TEXT,
        whatsapp_message TEXT,
        email TEXT,
        intermediary TEXT,
        intermediary_phone TEXT,
        notes TEXT,
        added_by TEXT NOT NULL,
        added_by_username TEXT,
        last_contact TEXT,
        location TEXT,
        timezone TEXT,
        twitter TEXT,
        instagram TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create expertise_fields table
    db.run(`
      CREATE TABLE IF NOT EXISTS expertise_fields (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create admin user if not exists
    db.get("SELECT COUNT(*) as count FROM users WHERE username = 'adminfarda'", (err, row) => {
      if (!err && row.count === 0) {
        db.run(
          "INSERT INTO users (name, username, password, is_admin) VALUES (?, ?, ?, ?)",
          ['admin', 'adminfarda', 'tehranprague', 1]
        );
      }
    });

    // Add default fields if empty
    db.get("SELECT COUNT(*) as count FROM expertise_fields", (err, row) => {
      if (!err && row.count === 0) {
        const defaultFields = [
          'اقتصاد', 'بانکداری', 'بورس', 'سیاست داخلی', 'سیاست خارجی',
          'خاورمیانه', 'روابط بین‌الملل', 'فناوری', 'هوش مصنوعی',
          'امنیت سایبری', 'حقوق بشر', 'حقوق زنان', 'جامعه مدنی',
          'محیط زیست', 'تغییرات اقلیمی', 'انرژی', 'نفت و گاز',
          'بهداشت و سلامت', 'آموزش', 'فرهنگ و هنر', 'ورزش',
          'کشاورزی', 'صنعت', 'حمل و نقل', 'مسکن', 'نظامی و امنیتی'
        ];
        
        const stmt = db.prepare("INSERT OR IGNORE INTO expertise_fields (name) VALUES (?)");
        defaultFields.forEach(field => stmt.run(field));
        stmt.finalize();
      }
    });
  });
}

// API Routes

// Initialize database
app.get('/api/init-db', (req, res) => {
  res.json({ success: true });
});

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, password],
    (err, user) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      if (!user) {
        return res.status(401).json({ success: false, error: 'Invalid credentials' });
      }
      res.json({
        success: true,
        user: {
          id: user.id,
          name: user.name,
          username: user.username,
          isAdmin: user.is_admin === 1
        }
      });
    }
  );
});

// Verify password (for admin actions)
app.post('/api/verify-password', (req, res) => {
  const { password } = req.body;
  
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, valid: true });
  } else {
    res.json({ success: true, valid: false });
  }
});

// Get all experts
app.get('/api/get-experts', (req, res) => {
  db.all("SELECT * FROM experts ORDER BY created_at DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    const experts = rows.map(row => ({
      ...row,
      fields: JSON.parse(row.fields || '[]')
    }));
    res.json({ success: true, experts });
  });
});

// Add expert
app.post('/api/add-expert', (req, res) => {
  const expert = req.body;
  
  db.run(
    `INSERT INTO experts (
      name, fields, phone, whatsapp, whatsapp_message, email,
      intermediary, intermediary_phone, notes, added_by, added_by_username,
      last_contact, location, timezone, twitter, instagram
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      expert.name,
      JSON.stringify(expert.fields || []),
      expert.phone || '',
      expert.whatsapp || '',
      expert.whatsappMessage || '',
      expert.email || '',
      expert.intermediary || '',
      expert.intermediaryPhone || '',
      expert.notes || '',
      expert.addedBy,
      expert.addedByUsername || '',
      expert.lastContact || '',
      expert.location || '',
      expert.timezone || '',
      expert.twitter || '',
      expert.instagram || ''
    ],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, id: this.lastID });
    }
  );
});

// Update expert
app.post('/api/update-expert', (req, res) => {
  const expert = req.body;
  
  db.run(
    `UPDATE experts SET
      name = ?, fields = ?, phone = ?, whatsapp = ?, whatsapp_message = ?,
      email = ?, intermediary = ?, intermediary_phone = ?, notes = ?,
      last_contact = ?, location = ?, timezone = ?, twitter = ?, instagram = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [
      expert.name,
      JSON.stringify(expert.fields || []),
      expert.phone || '',
      expert.whatsapp || '',
      expert.whatsappMessage || '',
      expert.email || '',
      expert.intermediary || '',
      expert.intermediaryPhone || '',
      expert.notes || '',
      expert.lastContact || '',
      expert.location || '',
      expert.timezone || '',
      expert.twitter || '',
      expert.instagram || '',
      expert.id
    ],
    (err) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true });
    }
  );
});

// Delete expert
app.post('/api/delete-expert', (req, res) => {
  const { id } = req.body;
  
  db.run("DELETE FROM experts WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true });
  });
});

// Import experts
app.post('/api/import-experts', (req, res) => {
  const { experts } = req.body;
  
  const stmt = db.prepare(`
    INSERT INTO experts (
      name, fields, phone, whatsapp, whatsapp_message, email,
      intermediary, intermediary_phone, notes, added_by, added_by_username,
      last_contact, location, timezone, twitter, instagram
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  db.serialize(() => {
    experts.forEach(expert => {
      stmt.run([
        expert.name,
        JSON.stringify(expert.fields || []),
        expert.phone || '',
        expert.whatsapp || '',
        expert.whatsappMessage || '',
        expert.email || '',
        expert.intermediary || '',
        expert.intermediaryPhone || '',
        expert.notes || '',
        expert.addedBy,
        expert.addedByUsername || '',
        expert.lastContact || '',
        expert.location || '',
        expert.timezone || '',
        expert.twitter || '',
        expert.instagram || ''
      ]);
    });
    stmt.finalize((err) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true });
    });
  });
});

// Get all fields
app.get('/api/get-fields', (req, res) => {
  db.all("SELECT * FROM expertise_fields ORDER BY name", (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, fields: rows.map(r => r.name) });
  });
});

// Add field
app.post('/api/add-field', (req, res) => {
  const { name } = req.body;
  
  db.run("INSERT INTO expertise_fields (name) VALUES (?)", [name], (err) => {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ success: false, error: 'Field already exists' });
      }
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true });
  });
});

// Delete field
app.post('/api/delete-field', (req, res) => {
  const { name } = req.body;
  
  db.run("DELETE FROM expertise_fields WHERE name = ?", [name], (err) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true });
  });
});

// Get all users
app.get('/api/get-users', (req, res) => {
  db.all("SELECT id, name, username, is_admin, created_at FROM users", (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    const users = rows.map(r => ({
      ...r,
      isAdmin: r.is_admin === 1
    }));
    res.json({ success: true, users });
  });
});

// Add user
app.post('/api/add-user', (req, res) => {
  const { name, username, password, isAdmin } = req.body;
  
  db.run(
    "INSERT INTO users (name, username, password, is_admin) VALUES (?, ?, ?, ?)",
    [name, username, password, isAdmin ? 1 : 0],
    (err) => {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          return res.status(400).json({ success: false, error: 'Username already exists' });
        }
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true });
    }
  );
});

// Update user
app.post('/api/update-user', (req, res) => {
  const { id, name, username, password, isAdmin } = req.body;
  
  db.run(
    "UPDATE users SET name = ?, username = ?, password = ?, is_admin = ? WHERE id = ?",
    [name, username, password, isAdmin ? 1 : 0, id],
    (err) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true });
    }
  );
});

// Delete user
app.post('/api/delete-user', (req, res) => {
  const { id } = req.body;
  
  db.run("DELETE FROM users WHERE id = ?", [id], (err) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true });
  });
});

// Serve the frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
