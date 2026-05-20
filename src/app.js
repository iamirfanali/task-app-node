require('./db/mongoose');
const express = require('express');
const userRouter = require('./routers/user');
const taskRouter = require('./routers/task');
const requestLog = require('./middleware/requestLog');

const app = express();

app.use(requestLog);
app.use(express.json());
app.use(userRouter);
app.use(taskRouter);

module.exports = app;
