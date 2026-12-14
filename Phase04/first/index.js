const express = require('express');
const logger = require('./middleware/logger');
const usersRouter = require('./routes/users');
const tasksRouter = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');
const helmet = require('helmet');

const app = express();
const PORT = 3000;
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(errorHandler);

app.get('/', logger, (req, res) => {
    res.send('Hello, World & Shivansh!');
});

app.use('/user', usersRouter);
app.use('/tasks', tasksRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

