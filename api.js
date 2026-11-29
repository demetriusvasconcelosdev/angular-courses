import express from "express";
import { DatabaseSync } from "node:sqlite";
const app = express(),
  db = new DatabaseSync("courses.db");
db.exec("create table if not exists courses(id integer primary key,body text)");
app.use(express.json());
app.get("/courses", (_, res) =>
  res.json(
    db
      .prepare("select * from courses")
      .all()
      .map((r) => ({ id: r.id, ...JSON.parse(r.body) })),
  ),
);
app.post("/courses", (req, res) =>
  res
    .status(201)
    .json({
      id: db
        .prepare("insert into courses(body) values(?)")
        .run(JSON.stringify(req.body)).lastInsertRowid,
    }),
);
app.put("/courses/:id", (req, res) => {
  db.prepare("update courses set body=? where id=?").run(
    JSON.stringify(req.body),
    req.params.id,
  );
  res.sendStatus(204);
});
app.delete("/courses/:id", (req, res) => {
  db.prepare("delete from courses where id=?").run(req.params.id);
  res.sendStatus(204);
});
app.listen(3333, "127.0.0.1");
