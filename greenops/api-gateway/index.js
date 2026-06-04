const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

const PORT = process.env.PORT || 8080;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://auth-service:3001';
const API1_SERVICE_URL = process.env.API1_SERVICE_URL || 'http://api1-service:3002';

// Health & Metrics
app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));
app.get('/metrics', (req, res) => res.status(200).send('api_gateway_up 1'));

// JWT Verification Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Proxies
app.use('/auth', createProxyMiddleware({ 
    target: AUTH_SERVICE_URL, 
    changeOrigin: true,
    pathRewrite: { '^/auth': '' }
}));
app.use('/api1', authenticateToken, createProxyMiddleware({ 
    target: API1_SERVICE_URL, 
    changeOrigin: true,
    pathRewrite: { '^/api1': '' }
}));

app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));


//app.get("/", (req, res) => {
//    res.send("✅ API Gateway fonctionne !");
//  });
  
