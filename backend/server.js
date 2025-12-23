const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'signup_db',
    port: 3306
});

// ✅ CONNECT TO DB
db.connect((err) => {
    if (err) {
        console.error("❌ MySQL connection failed:", err);
    } else {
        console.log("✅ MySQL connected");
    }
});

// ✅ SIGNUP API
app.post('/signup', (req, res) => {
    console.log("📥 Request body:", req.body);
    const { name, email, password } = req.body;

    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    const values = [name, email, password];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("❌ Insert error:", err);
            return res.status(500).json({
                success: false,
                message: "Database insert failed"
            });
        }

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: result.insertId
        });
    });
});

// ✅ LOGIN API
app.post('/login', (req, res) => {
    console.log("📥 Request body:", req.body);
    const { email, password } = req.body;

    const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
    const values = [email, password];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("❌ Select error:", err);
            return res.status(500).json({
                success: false,
                message: "Database select failed"
            });
        }

        if (result.length > 0) {
            return res.status(200).json({
                success: true,
                message: "Login successful",
                user: result[0]
            });
        } else {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
    });
});




app.listen(8081, () => {
    console.log('🚀 Server running on port 8081');
});
