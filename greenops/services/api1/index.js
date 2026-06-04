const express = require('express');
const { Pool } = require('pg');
const redis = require('redis');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3002;

// DB & Redis Setup
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://user:password@postgres:5432/greenops'
});

const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://redis:6379'
});
redisClient.connect().catch(console.error);

app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));
app.get('/metrics', (req, res) => res.status(200).send('api1_service_up 1'));

app.get('/data', async (req, res) => {
    try {
        const cached = await redisClient.get('api1_data');
        if (cached) return res.json({ source: 'cache', data: JSON.parse(cached) });

        const result = await pool.query('SELECT NOW()');
        const data = { time: result.rows[0].now, message: "Hello from API1" };
        
        await redisClient.set('api1_data', JSON.stringify(data), { EX: 10 });
        res.json({ source: 'db', data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => console.log(`API1 Service running on port ${PORT}`));
