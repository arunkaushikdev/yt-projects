import { createServer } from "node:http";
const server = createServer((req, res) => {
  if (req.url !== "/users/1") {
    res.writeHead(404).end("Not found");
    return;
  }
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ name: "Asha", city: "Pune" }));
});
server.listen(3456);
server.unref();
