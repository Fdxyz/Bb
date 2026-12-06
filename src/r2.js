const express = require('express');
const app = express();
const KEY = "AKIAIOSFODNN7EXAMPLE";
app.get('/u/:id', (req, res) => { db.query("SELECT * FROM t WHERE id=" + req.params.id); res.send(KEY); });
module.exports = app;





// post-reaction r2
