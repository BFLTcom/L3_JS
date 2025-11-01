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

async function handlePosts() {
    try {
        const data = await fetchData('https://jsonplaceholder.typicode.com/posts');
        const sorted = data.sort((a, b) => b.title.length - a.title.length);
        console.log('Sorted Posts (Async/Await):', sorted);
    } catch (error) {
        console.error('Error:', error);
    }
}

async function handleComments() {
    try {
        const data = await fetchData('https://jsonplaceholder.typicode.com/comments');
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        console.log('Sorted Comments (Async/Await):', sorted);
    } catch (error) {
        console.error('Error:', error);
    }
}

async function handleUsers() {
    try {
        const data = await fetchData('https://jsonplaceholder.typicode.com/users');
        const filtered = data.map(({ id, name, username, email, phone }) => ({
            id, name, username, email, phone
        }));
        console.log('Filtered Users (Async/Await):', filtered);
    } catch (error) {
        console.error('Error:', error);
    }
}

async function handleTodos() {
    try {
        const data = await fetchData('https://jsonplaceholder.typicode.com/todos');
        const filtered = data.filter(todo => !todo.completed);
        console.log('Filtered Todos (Async/Await):', filtered);
    } catch (error) {
        console.error('Error:', error);
    }
}

(async () => {
    await handlePosts();
    await handleComments();
    await handleUsers();
    await handleTodos();
})();