const db = require('../database/db');

module.exports = {
  create(req, res) {
    const { name, email } = req.body;

    db.run(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email],
      function (err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
          id: this.lastID,
          name,
          email
        });
      }
    );
  },

  list(req, res) {
    db.all('SELECT * FROM users', [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(rows);
    });
  },

  findById(req, res) {
    const { id } = req.params;

    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (!row) {
        return res.status(404).json({ message: 'Usuário não encontrado' });
      }

      res.json(row);
    });
  },

  update(req, res) {
    const { id } = req.params;
    const { name, email } = req.body;

    db.run(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, id],
      function (err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.json({ message: 'Usuário atualizado' });
      }
    );
  },

  delete(req, res) {
    const { id } = req.params;

    db.run('DELETE FROM users WHERE id = ?', [id], function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: 'Usuário removido' });
    });
  }
};
