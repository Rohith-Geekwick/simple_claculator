const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.write("Welcome to My Portfolio");
  } 
  else if (req.url === '/about') {
    res.write("About Me Page");
  } 
  else if (req.url === '/projects') {
    res.write("My Projects");
  } 
  else {
    res.write("Page Not Found");
  }
  res.end();
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});