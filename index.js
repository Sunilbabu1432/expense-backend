// 1️⃣ ENV first (VERY IMPORTANT)
require('dotenv').config();

// 2️⃣ Imports
const express = require('express');
const cors = require('cors');
const axios = require('axios');

// 3️⃣ Custom imports (ONLY ONCE)
const { createToken, verifyToken } = require('./jwt');
const { getSFToken } = require('./salesforce');

// 4️⃣ App init
const app = express();
app.use(cors());
app.use(express.json());

// ==========================
// HEALTH CHECK
// ==========================
app.get('/health', (req, res) => {
  res.send('Backend is running');
});

// ==========================
// LOGIN API
// ==========================
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // demo login (later DB)
  if (username === 'sunil' && password === '1234') {
    const token = createToken({ username });
    return res.json({ token });
  }

  return res.status(401).json({ message: 'Wrong login' });
});

// ==========================
// EXPENSE CREATE API
// ==========================
app.post('/expense', verifyToken, async (req, res) => {
  try {
    const { date, category, amount, notes } = req.body;

  

    // 1️⃣ Salesforce OAuth token
    const sf = await getSFToken();

    // 2️⃣ Create Expense__c record
    await axios.post(
      `${sf.instance_url}/services/data/v59.0/sobjects/Expense__c`,
      {
  
  Expense_Date__c: date,
  Category__c: category,
  Amount__c: amount,
  Notes__c: notes
},


      {
        headers: {
          Authorization: `Bearer ${sf.access_token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    // 3️⃣ Success
    res.json({ message: 'Expense saved in Salesforce ✅' });

  } catch (err) {
    console.error('Salesforce Error:', err.response?.data || err.message);
    res.status(500).json({ message: 'Salesforce save failed ❌' });
  }
});

// ==========================
// SERVER START
// ==========================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
