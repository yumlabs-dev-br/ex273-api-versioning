const express = require('express');
const app = express();
app.use(express.json());

// TODO: implementar versionamento /v1 e /v2
// /v1/usuarios retorna { id, nome, email }
// /v2/usuarios retorna { id, nome, email, createdAt, role } (campos extras)
// Atualmente a API não tem versioning

const usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@ex.com', createdAt: '2024-01-01', role: 'student' },
  { id: 2, nome: 'Bruno', email: 'bruno@ex.com', createdAt: '2024-02-01', role: 'professor' },
];

app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

app.get('/usuarios/:id', (req, res) => {
  const u = usuarios.find(u => u.id === +req.params.id);
  if (!u) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(u);
});

app.listen(3000);
