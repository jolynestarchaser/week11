const core = require("cors");
const http = require("http");

const port = 3000;

const genmateC = [
  {
    name: "Akkarawin Suchaichit",
    jsdnumber: 1,
    genmate: "C",
  },
  {
    name: "Bowvorn Kimhoylai",
    jsdnumber: 2,
    genmate: "C",
  },
  {
    name: "Jolyne Starchaser",
    jsdnumber: 10,
    genmate: "C"},
  
  {
    name: "Kasidate Sae-eaw",
    jsdnumber: 11,
   genmate: "C",
  },
  {
    name: "Piamsak Fahumnuay",
    jsdnumber: 23,
    genmate: "C",
  },
  {
    name: "Thawatchai Drakeao",
    jsdnumber: 36,
    genmate: "C",
  },
];

const server = http.createServer((req, res) => {
  console.log(`${req.url} ${req.method} ${req.headers}`);

  if (req.method === "GET") {
    if (req.url === "/") {
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      res.end("สวัสดีครับยินดีต้อนรับสู่ร้าน Generation Thailand");
    }
    if (req.url === "/users") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(genmateC));
    }
    if (req.url === "/randomgenmate") {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      const randomNumber = Math.floor(Math.random() * genmateC.length);

      res.end(JSON.stringify(genmateC[randomNumber]));
    };

    
  }
});

server.listen(port, () => {
  console.log(`server is running port ${port} 🌍`);
});
