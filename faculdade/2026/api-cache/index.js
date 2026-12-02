const express = require("express");
const redis = require("redis");
const axios = require("axios");
const app = express();
const port = 3000;
const client = redis.createClient();
const apiUrl = "https://rickandmortyapi.com/api/character/";
client.on("error", (err) => {
  console.error("Redis error:", err);
});

const api = axios.create({
  baseURL: apiUrl,
});


app.get("/", async (req, res) => {
    res.send("Hello World!");
});

app.get("/personagem/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const cacheData = await client.get(`personagem:${id}`);
      if (cacheData) {
        console.log("veio do cache");
        return res.json(JSON.parse(cacheData));
      }
      const { data } = await api.get(id);
      await client.setEx(`personagem:${id}`, 3600, JSON.stringify(data));
      console.log("veio da api");

      res.json(data);
    } catch (error) {
      const status = error.response?.status || 500;
      return res.status(status).json({ error: "Error fetching data from API" });
    }
});

app.get("/clear/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await client.del(`personagem:${id}`);
      res.json({ message: `Cache for personagem:${id} cleared` });
    } catch (error) {
      res.status(500).json({ error: "Error clearing cache" });
    }
});

client.connect().then(() => {
  app.listen(port, () => {
    console.log(`http://localhost:${port}`);
  });
});
