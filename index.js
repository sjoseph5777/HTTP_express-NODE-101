// write your code here
const http = require('http');// Import the HTTP module under the http variable so you know and others know what it is
const PORT = 8080;// Define a constant variable PORT and set it to 3030 
const server = http.createServer((req, res) => {// Create an HTTP server that listens for requests and sends responses
    res.writeHead(200, { 'Content-Type': 'text/plain' });// Set the response header to indicate a successful response with plain text content
    res.end('Hello World');// End the response with the text "Hello, World!"
});

server.listen(PORT, () => {// Start the server and have it listen on the defined PORT
    console.log(`Server is running on port http://localhost:${PORT}`);
});