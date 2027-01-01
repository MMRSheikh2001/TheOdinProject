const http = require('http');
const fs = require('fs');

const path = require('path');


const server = http.createServer((req, res) => {

    res.writeHead(200, { 'content-type': 'html' });

    const url = req.url.toLowerCase();

    if (url === '/') {
        res.end(fs.readFileSync('./index.html'));
    } else if (url === '/about') {

        res.end(fs.readFileSync('./about.html'));
    } else if (url === '/contact') {

        res.end(fs.readFileSync('./contact-me.html'));
    } else {
        res.end(fs.readFileSync('./404.html'));
    }






});

const port = 8080;

server.listen(port, 'localhost', () => {
    console.log(`Server Running at Port : ${port}`);
})