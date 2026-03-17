require('dotenv').config();

const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());

const checkApiKey = (req, res, next) => {
  const apiKey = req.get('X-API-Key');
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Invalid or missing API key' });
  }
  next();
};

app.use(checkApiKey);

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'P2000',
  timezone: 'Europe/Amsterdam',
  connectionLimit: 10,
});

const REGIONS = new Set([
  'groningen', 'friesland', 'drenthe', 'ijsselland', 'twente',
  'noord_en_oost_gelderland', 'gelderland_midden', 'gelderland_zuid',
  'utrecht', 'noord_holland_noord', 'zaanstreek_waterland', 'kennemerland',
  'amsterdam_amstelland', 'gooi_en_vechtstreek', 'haaglanden',
  'hollands_midden', 'rotterdam_rijnmond', 'zuid_holland_zuid', 'zeeland',
  'midden_en_west_brabant', 'brabant_noord', 'brabant_zuid_en_oost',
  'limburg_noord', 'limburg_zuid', 'flevoland',
]);

REGIONS.forEach((region) => {
  app.get(`/api/${region}`, (req, res) => {
    pool.query(`SELECT * FROM \`${region}\` ORDER BY timestamp DESC`, (error, results) => {
      if (error) {
        console.error(`Error fetching data from ${region}:`, error);
        return res.status(500).json({ error: 'Internal server error' });
      }
      res.json(results);
    });
  });
});

app.get('/api/all_regions', (req, res) => {
  const unionQuery = [...REGIONS]
    .map((region) => `(SELECT *, '${region}' AS region FROM \`${region}\`)`)
    .join(' UNION ALL ');

  const query = `SELECT * FROM (${unionQuery}) AS all_regions ORDER BY timestamp DESC LIMIT 20`;

  pool.query(query, (error, results) => {
    if (error) {
      console.error('Error fetching data from all regions:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.json(results);
  });
});

app.get('/api/traumahelikopter', (req, res) => {
  pool.query('SELECT * FROM `traumahelikopter` ORDER BY timestamp DESC', (error, results) => {
    if (error) {
      console.error('Error fetching traumahelikopter data:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.json(results);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
