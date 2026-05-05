const http = require('http')
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'content-type': 'text/plain' })
        res.end('hello world')
    }
    if (req.url === '/about') {
        res.writeHead(200, { 'content-type': 'text/plain' })
        res.end('about is runing on port 5002')
    }
})


server.listen(5002, () => {
    console.log('server is runing on port 5000');

})