// const { send } = require('./internals/request');
// const read = require('./internals/response');
// const { REQUEST_TIMEOUT } = require('./internals/request'); 
const {send, read} = require('./internals');

function makeRequest(url, data) {
    //send(url, data);
    send(url, data);
    return read();
}

// require('https').get('https://www.google.com');

const responseData = makeRequest('https://www.google.com', 'Hello World!');