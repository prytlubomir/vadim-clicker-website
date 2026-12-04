// const { createServer } = require('http');
// const fileserver = require('./modules/fileserver.mjs');


import { createServer } from 'node:http';
import fileserver from './server_modules/fileserver.mjs';

const endpoint = process.env.AWS_LAMBDA_HTTP_ENDPOINT;
const [host, port] = endpoint ? endpoint.split(':') : ['127.0.0.1', 3000];

function composeMsg(params) {
    let msg = "";
    params.forEach((param) => {
        msg += param + " ";
    });
    return msg;
}

const server = createServer((req, res) => {
    console.log(composeMsg([req.socket.remoteAddress, req.method, req.url]));
    fileserver.server(req, res);
});
server.listen(port, host, () => {
    console.log('Server started at', host+':'+port);
});

export {
    server, host, port
}