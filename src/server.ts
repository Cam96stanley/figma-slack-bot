import "dotenv/config";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

const PORT = process.env.PORT;

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  const { method, url } = req;

  if (method === "GET" && url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }
  
  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
