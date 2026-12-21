//ito ang main file ng backend server natin,
//  ito ang tatanggap ng mga requests mula sa frontend at magbibigay ng responses

const http = require("http");
const fs = require("fs");

const webRoutes = require("./routes/webRoutes");

//now create tayo ng HTTP server gamit ang http module

const server = http.createServer((req, res) => {
  //get natin ang requested URL at method
  const url = new URL(req.url, "http://localhost");

  //create tayo ng route key para mahanap natin yung
  //  corresponding route sa webRoutes object

  const routeKey = `${req.method} ${url.pathname}`;

  //hahanpin natin yung matching route sa webRoutes object gamit yung routeKey

  const filePath = webRoutes[routeKey];

  //check natin kung yung route is exists sa webRoutes object

  if (!filePath) {
    res.writeHead(404, {
      "Content-type": "text/plain",
    });

    res.end("404 - Page not Found NIGGA");
    return;
  }

  // ito ang nag read ng requested HTML file
  fs.readFile(filePath, (err, data) => {
    //handle file reading errors
    if(err){
     console.log(err);

     res.writeHead(500,  {
       "Content-Type" : "text/plain"

     });

     res.end("500 - Internal Server error Nigga");
     return;
    }

    //ito kapag succesful response
    res.writeHead(200, {
        "Content-Type" : "text/html; charset=utf-8"
    });
    res.end(data);
  });
});

//ito ang start server 
server.listen(3000, () => {
console.log("Server is running on http://localhost:3000");

})
