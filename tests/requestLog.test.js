const requestLog = require('../src/middleware/requestLog');

// Helper: build minimal mock req/res/next
function makeReqRes({ method = 'GET', url = '/test', statusCode = 200 } = {}) {
    const listeners = {};
    const req = { method, url };
    const res = {
        statusCode,
        on(event, cb) {
            listeners[event] = cb;
        },
        emit(event) {
            if (listeners[event]) listeners[event]();
        },
    };
    return { req, res };
}

describe('requestLog middleware', () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
        process.env.NODE_ENV = originalEnv;
        jest.restoreAllMocks();
    });

    test('skips logging when NODE_ENV is test', () => {
        process.env.NODE_ENV = 'test';
        const spy = jest.spyOn(console, 'log');
        const { req, res } = makeReqRes();
        const next = jest.fn();

        requestLog(req, res, next);
        res.emit('finish');

        expect(spy).not.toHaveBeenCalled();
        expect(next).toHaveBeenCalled();
    });

    test('logs METHOD URL STATUS duration after response finishes', () => {
        process.env.NODE_ENV = 'development';
        const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
        const { req, res } = makeReqRes({ method: 'POST', url: '/users', statusCode: 201 });
        const next = jest.fn();

        requestLog(req, res, next);
        expect(spy).not.toHaveBeenCalled(); // not logged yet

        res.emit('finish');

        expect(spy).toHaveBeenCalledTimes(1);
        const logged = spy.mock.calls[0][0];
        expect(logged).toMatch(/^POST \/users 201 \d+ms$/);
        expect(next).toHaveBeenCalled();
    });
});
