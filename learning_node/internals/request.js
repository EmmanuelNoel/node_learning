const REQUEST_TIMEOUT = 500;

function encrypt(data) {
    return 'encrypted data';
}

exports.send = function send(url, data) {
    encryptedData = encrypt(data);
    console.log(`sending encrypted data ${encryptedData} to ${url}`);
}