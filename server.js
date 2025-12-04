import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch'; // כבר מותקן ב־package.json

const app = express();
app.use(cors());

// הכנסי את המפתח שלך כאן או השתמשי במשתנה סביבה
const API_KEY = process.env.RENDER_API_KEY ;

// endpoint שמחזיר את רשימת השירותים שלך
app.get('/services', async (req, res) => {
  try {
    const response = await fetch('https://api.render.com/v1/services?includePreviews=true&limit=20', {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// ברירת מחדל ל־Render
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
  

