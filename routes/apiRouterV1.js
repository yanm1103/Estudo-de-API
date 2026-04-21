const express = require('express');
const apiRouterV1 = express.Router();

const Game = require('../models/Game');

apiRouterV1.get('/games', async (req, res, next) => {
  try {
    const query = req.query;
    const { nome } = req.query;
    let filter = {};
    if (nome) filter.nome = new RegExp(nome, 'i'); // Busca aproximada (case insensitive)
    const games = await Game.find(filter); // Busca tudo que está na coleção 'Games'
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

apiRouterV1.get('/games/:id', async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    if (isNaN(idParam)) return res.status(400).json({ message: "O ID deve ser um número válido" });
    const game = await Game.findOne({ "id": Number(idParam) });
    if (game) res.json(game);
    else res.status(404).json({ message: "Game not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

apiRouterV1.delete('/games/:id', async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    if (isNaN(idParam)) return res.status(400).json({ message: "O ID deve ser um número válido" });
    const dbResponse = await Game.deleteOne({"id": idParam});
    console.log(dbResponse);
    res.status(200).json(dbResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

apiRouterV1.put('/games/:id', async (req, res, next) => {
  try {
    const idParam = Number(req.params.id);
    if (isNaN(idParam)) return res.status(400).json({ message: "O ID deve ser um número válido" });
    const dbResponse = await Game.updateOne({"id": idParam}, { $set: req.body });
    console.log(dbResponse);
    res.status(200).json(dbResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

apiRouterV1.post('/games', async (req, res, next) => {
  let game = req.body;
  console.log("New Game!", game);
  const listOfGames = await Game.find();
  const gameIds = listOfGames.map(g => g.id);
  console.log(gameIds);
  let newId = Math.max(...gameIds) + 1;
  game.id = newId;
  const dbResponse = await Game.insertOne(game);
  res.status(201).json(dbResponse);
});

module.exports = apiRouterV1;
