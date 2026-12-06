const AWS_SECRET = "AKIAIOSFODNN7EXAMPLE";
const q = "SELECT * FROM users WHERE id = " + req.query.id;
db.query(q);
eval(req.query.code);
// trigger




