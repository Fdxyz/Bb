const express = require('express');
const child_process = require('child_process');
const app = express();
app.get('/ping', (req, res) => { child_process.exec("ping " + req.query.host); res.send('ok'); });
module.exports = app;





// post-reaction r3
