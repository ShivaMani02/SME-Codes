const express = require('express');
const app = express();
const PORT = 3000;


app.get('/', (req, res) => {
    res.send('Hello, World, Shivansh!');
});

app.get('/users', (req, res) => {
    const data = require('./data.json');
    res.json(data);
});

app.get('/usernames', (req, res) => {
    const data = require('./data.json');
    const usernames = data.map(user => user.name);
    res.json(usernames);
});

app.post('/add-user', express.json(), express.urlencoded({ extended: true }), (req, res) => {
    const newUser = req.body;
    console.log('Adding new user:', newUser);
    const data = require('./data.json');
    data.push(newUser);
    const fs = require('fs');
    fs.writeFileSync('./data.json', JSON.stringify(data, null, 2));
    res.status(201).json(newUser);
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});