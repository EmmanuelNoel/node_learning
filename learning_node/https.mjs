import { send } from './request.mjs';
import { read } from './response.mjs';

function makeRequest(url, data) {
    send(url, data);
    return read();
}

// require('https').get('https://www.google.com');

const responseData = makeRequest('https://www.google.com', 'Hello World!');