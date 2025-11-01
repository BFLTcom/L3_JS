const https = require('https');

function fetchData(url, callback) {
    https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => callback(null, JSON.parse(data)));
    }).on('error', (err) => callback(err));
}

function handlePosts(error, data) {
    if (error) return console.error('Error fetching posts:', error);
    const sorted = data.sort((a, b) => b.title.length - a.title.length);
    console.log('Sorted Posts:', sorted);
}

function handleComments(error, data) {
    if (error) return console.error('Error fetching comments:', error);
    const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
    console.log('Sorted Comments:', sorted);
}

fetchData('https://jsonplaceholder.typicode.com/posts', handlePosts);
fetchData('https://jsonplaceholder.typicode.com/comments', handleComments);