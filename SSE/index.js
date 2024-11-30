const app = require("express")();

app.get("/", (req, res) => res.send("Server is working !!!"));

app.get("/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");

  sendEvents(res);
});

let i = 0;
function sendEvents(res) {
  res.write("data: " + `hello${i++}\n\n`);
  setTimeout(() => sendEvents(res), 1000);
}

app.listen(8080, () => console.log("Listening on port 8080"));
