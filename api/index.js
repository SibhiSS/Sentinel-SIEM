require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { OAuth2Client } = require('google-auth-library');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
const path = require('path');
app.use(express.static(path.join(__dirname, '..')));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sentinel_siem';
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB (Atlas or Local)'))
    .catch(err => console.error('MongoDB connection error:', err));

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || 'YOUR_CLIENT_ID_HERE';
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

// Schemas
const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);

const LogSchema = new mongoose.Schema({
    fileName: String,
    uploadTime: { type: Date, default: Date.now },
    totalEvents: Number,
    highSeverity: Number,
    alerts: Number,
    categories: Object,
    incidents: Array,
    logLines: Array
});
const Log = mongoose.model('Log', LogSchema);

// Initial User Generation
User.findOne({ username: 'admin' }).then(user => {
    if (!user) {
        User.create({ username: 'admin', password: 'password' })
            .then(() => console.log('Default Admin user created (admin / password)'));
    }
});

// Routes
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username, password });
        if (user) {
            res.json({ success: true, message: 'Login successful' });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.post('/api/google-login', async (req, res) => {
    const { token } = req.body;
    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: token,
            audience: GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        
        // Find or create user from Google email
        let user = await User.findOne({ username: payload.email });
        if (!user) {
            user = await User.create({ username: payload.email, password: 'google_oauth_placeholder_password' });
        }

        res.json({ success: true, message: 'Google login successful', user: { username: user.username } });
    } catch (err) {
        console.error('Google Auth Error:', err);
        res.status(401).json({ success: false, message: 'Invalid Google Token' });
    }
});

app.post('/api/logs', async (req, res) => {
    try {
        const logData = req.body;
        const newLog = new Log(logData);
        await newLog.save();
        res.json({ success: true, message: 'Log saved successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Failed to save log' });
    }
});

app.get('/api/logs', async (req, res) => {
    try {
        const logs = await Log.find().sort({ uploadTime: -1 }).select('-logLines -incidents');
        res.json({ success: true, logs });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch logs' });
    }
});

app.get('/api/logs/:id', async (req, res) => {
    try {
        const log = await Log.findById(req.params.id);
        res.json({ success: true, log });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Failed to fetch log details' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
