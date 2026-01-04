const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Database se connect karna
const mongoURI = process.env.MONGO_URI; 

if (!mongoURI) {
  console.log("❌ Error: Database Link nahi mila!");
} else {
  mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ DB Error:', err));
}

// User ka Data Design
const userSchema = new mongoose.Schema({
    name: String,
    phone: { type: String, unique: true },
    account_type: { type: String, default: 'personal' },
    username: String,
    business_menu: Array
});
const User = mongoose.model('User', userSchema);

// Home Page Route
app.get('/', (req, res) => {
    res.send('🚀 Astra Server is Live & Running!');
});

// Naya User Banane ka Route
app.post('/api/register', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json({ message: "User Created", user: newUser });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
        
