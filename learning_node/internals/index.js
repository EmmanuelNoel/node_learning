// const request = require('./request');
// const response = require('./response');

const request = require('./request');

module.exports = {
    ...request('./request'),
    ...response('./response'),
}

// module.exports = {
//     REQUEST_TIMEOUT: request.REQUEST_TIMEOUT,
//     send: request.send,
//     read: response.read,
// };