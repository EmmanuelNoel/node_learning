const path = require('path');


// function getMessages(req, res) {
//     res.send('<ul><li>Message 1</li><li>Message 2</li></ul>');
// }

function getMessages(req, res) {
    //  res.sendFile(path.join(__dirname, '..', 'public', 'images', 'wallhaven-5dpe78.png'));
    res.render('messages', {
        title: 'Messages to my Friends!',
        friend: 'Elon Musk',
    });
}

function postMessage(req, res) {
    console.log('Updating messages ...');
}

module.exports = {
    getMessages,
    postMessage,
};