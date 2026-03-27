const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();

app.use(cors());

const COC_API_KEY = process.env.COC_API_KEY;
const CLAN_TAG = process.env.CLAN_TAG;

const headers = {
  'Authorization': `Bearer ${COC_API_KEY}`,
  'Accept': 'application/json'
};

// Clan Info + Mitglieder
app.get('/clan', async (req, res) => {
  const tag = encodeURIComponent(CLAN_TAG);
  const r = await fetch(`https://api.clashofclans.com/v1/clans/${tag}`, { headers });
  const data = await r.json();
  res.json(data);
});

// Aktueller War
app.get('/war', async (req, res) => {
  const tag = encodeURIComponent(CLAN_TAG);
  const r = await fetch(`https://api.clashofclans.com/v1/clans/${tag}/currentwar`, { headers });
  const data = await r.json();
  res.json(data);
});

// CWL
app.get('/cwl', async (req, res) => {
  const tag = encodeURIComponent(CLAN_TAG);
  const r = await fetch(`https://api.clashofclans.com/v1/clans/${tag}/currentwarleaguegroup`, { headers });
  const data = await r.json();
  res.json(data);
});

// Spieler Info
app.get('/player/:tag', async (req, res) => {
  const tag = encodeURIComponent(req.params.tag);
  const r = await fetch(`https://api.clashofclans.com/v1/players/${tag}`, { headers });
  const data = await r.json();
  res.json(data);
});

app.listen(3000, () => console.log('KlassenClan Backend läuft!'));
