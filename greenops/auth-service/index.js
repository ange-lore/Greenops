const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Mock user database
const users = [
    { 
        username: 'admin', 
        password: '$2a$08$7.u8Q8Bf7Kq.Fk6g.Y5G6.U9p9W4k7fS7K7f7K7f7K7f7K7f7K7f7' // hashed 'password' (approx for demo, will update with real hash)
    }
];

// Helper to pre-hash 'password' for admin
(async () => {
    const hashedPassword = await bcrypt.hash('password', 8);
    users[0].password = hashedPassword;
})();

app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));
app.get('/metrics', (req, res) => res.status(200).send('# HELP auth_service_up Status of auth service\n# TYPE auth_service_up gauge\nauth_service_up 1'));

app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 8);
    users.push({ username, password: hashedPassword });
    res.status(201).send({ message: 'User registered' });
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).send({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    res.send({ token });
});

app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));
