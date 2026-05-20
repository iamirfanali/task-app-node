require('./db/mongoose');
const express = require('express');
const userRouter = require('./routers/user');
const taskRouter = require('./routers/task');

const { version } = require('../package.json');

const app = express();

app.use(express.json());
app.use(userRouter);
app.use(taskRouter);

app.get('/api/version', (req, res) => {
	res.send({ version });
});

module.exports = app;
