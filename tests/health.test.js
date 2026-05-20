const request = require('supertest');
const app = require('../src/app');

test('Should return status ok from health check', async () => {
	const response = await request(app)
		.get('/healthz')
		.send()
		.expect(200);

	expect(response.body).toMatchObject({ status: 'ok' });
});
