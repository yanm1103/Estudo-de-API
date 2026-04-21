const mongoose = require('mongoose');

// 1. O Schema define as REGRAS do que pode entrar no banco
const gameSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: [true, 'O jogo precisa de um ID'],
    unique: true
  },
  nome: {
    type: String,
    required: [true, 'O nome do jogo é obrigatório'],
    trim: true
  },
  preco: {
    type: Number,
    required: [true, 'O preço é obrigatório'],
    min: [0, 'O preço não pode ser negativo']
  },
  publisher: {
    type: String,
    required: [true, 'A publisher é obrigatória']
  },
  descricao: {
    type: String
  }
  // Nota: O MongoDB cria o campo _id (o ID único) automaticamente para você!
}, {
  timestamps: true // Isso cria automaticamente os campos 'createdAt' e 'updatedAt'
});

// 2. O Model é a ferramenta que você usará para criar, ler, atualizar e deletar
// O primeiro argumento 'Game' será o nome da coleção no plural no banco (games)
const Game = mongoose.model('Game', gameSchema);

// 3. Exporta para que você possa usar lá nos seus Routers
module.exports = Game;