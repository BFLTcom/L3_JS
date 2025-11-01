const https = require('https');

function fetchData(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
        }).on('error', reject);
    });
}

fetchData('https://jsonplaceholder.typicode.com/users')
    .then(users => {
        const filtered = users.map(({ id, name, username, email, phone }) => ({
            id, name, username, email, phone
        }));
        console.log('Filtered Users:', filtered);
    })
    .catch(error => console.error('Error:', error));

fetchData('https://jsonplaceholder.typicode.com/todos')
    .then(todos => {
        const filtered = todos.filter(todo => !todo.completed);
        console.log('Filtered Todos:', filtered);
    })
    .catch(error => console.error('Error:', error));