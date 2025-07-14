const axios = require('axios');

axios.get('https://www.wikipedia.com')
    .then((response) => {
        console.log(response);
    })
    .catch((err) => {
        console.log(err);
    })
    .finally(() => {
        console.log('Request completed');
    });