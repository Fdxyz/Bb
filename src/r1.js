const express = require('express');
const app = express();
app.get('/x', (req, res) => { eval(req.query.a); res.send('ok'); });
module.exports = app;




// control r1 trivial
// post-reaction r1
