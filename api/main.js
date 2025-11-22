const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const messages = [
  { id: 1, text: "Hello" },
  { id: 2, text: "World" },
];

/* GET, POST, PUT, DELETE */

function main() {
  const app = express();

  app.use(cors());
  app.use(bodyParser.json());

  app.post("/messages", bodyParser.urlencoded(), (req, res) => {
    const text = req.body.text;
    messages.push({ id: Date.now(), text: text });

    res.send(true);
  });

  app.get("/messages", (req, res) => {
    res.send(messages);
  });

  app.listen(8080, () => console.log("Сервер стартанул"));
}

main();
