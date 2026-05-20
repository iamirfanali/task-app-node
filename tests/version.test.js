jest.mock('../src/db/mongoose');

const request = require('supertest');
const app = require('../src/app');
const { version } = require('../package.json');

test('GET /api/version returns package.json version', async () => {
	const response = await request(app)
		.get('/api/version')
		.expect(200);

	expect(response.body.version).toBe(version);
});
