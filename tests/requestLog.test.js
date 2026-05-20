const requestLog = require('../src/middleware/requestLog');

const makeResMock = () => {
    const listeners = {};
    return {
        statusCode: 200,
        on: (event, cb) => { listeners[event] = cb; },
        emit: (event) => { if (listeners[event]) listeners[event](); },
    };
};

describe('requestLog middleware', () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
        process.env.NODE_ENV = originalEnv;
    });

    test('skips logging when NODE_ENV is test', () => {
        process.env.NODE_ENV = 'test';
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const req = { method: 'GET', url: '/health' };
        const res = makeResMock();
        const next = jest.fn();

        requestLog(req, res, next);
        res.emit('finish');

        expect(console.log).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalled();
        spy.mockRestore();
    });

    test('logs method, url, status, and duration when NODE_ENV is not test', () => {
        process.env.NODE_ENV = 'development';
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const req = { method: 'POST', url: '/users/signup' };
        const res = makeResMock();
        res.statusCode = 201;
        const next = jest.fn();

        requestLog(req, res, next);
        res.emit('finish');

        expect(console.log).toHaveBeenCalledTimes(1);
        const logLine = spy.mock.calls[0][0];
        expect(logLine).toMatch(/^POST \/users\/signup 201 \d+ms$/);
        expect(next).toHaveBeenCalled();
        spy.mockRestore();
    });

    test('calls next() in all cases', () => {
        process.env.NODE_ENV = 'production';
        jest.spyOn(console, 'log').mockImplementation(() => {});
        const req = { method: 'GET', url: '/' };
        const res = makeResMock();
        const next = jest.fn();

        requestLog(req, res, next);

        expect(next).toHaveBeenCalled();
        jest.restoreAllMocks();
    });
});
