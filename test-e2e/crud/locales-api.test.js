import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import request from 'supertest';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import { countNodesWithLabel, purgeDatabase } from '../test-helpers/neo4j/index.js';

describe('CRUD (Create, Read, Update, Delete): Locales API', () => {
	describe('GET new endpoint', () => {
		it('responds with data required to prepare new locale', async () => {
			const response = await request(app).get('/locales/new');

			const expectedResponseBody = {
				model: 'LOCALE',
				name: '',
				differentiator: '',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});
	});

	describe('CRUD', () => {
		const LOCALE_UUID = 'PRISON_CELL_LOCALE_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();
		});

		it('creates locale', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 0);

			const response = await request(app).post('/locales').send({
				name: 'Prison cell'
			});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '',
				errors: {},
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 1);
		});

		it('gets data required to edit specific locale', async () => {
			const response = await request(app).get(`/locales/${LOCALE_UUID}/edit`);

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '',
				errors: {},
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates locale', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 1);

			const response = await request(app).put(`/locales/${LOCALE_UUID}`).send({
				name: 'Operating theatre'
			});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Operating theatre',
				differentiator: '',
				errors: {},
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 1);
		});

		it('shows locale', async () => {
			const response = await request(app).get(`/locales/${LOCALE_UUID}`);

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Operating theatre',
				differentiator: null,
				surLocales: [],
				subLocales: [],
				materials: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('deletes locale', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 1);

			const response = await request(app).delete(`/locales/${LOCALE_UUID}`);

			const expectedResponseBody = {
				model: 'LOCALE',
				name: 'Operating theatre',
				differentiator: '',
				errors: {},
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 0);
		});
	});

	describe('CRUD with full range of attributes assigned values', () => {
		const LOCALE_UUID = 'PRISON_CELL_LOCALE_1_UUID';
		const PRISON_LOCALE_UUID = 'PRISON_LOCALE_1_UUID';
		const HOSPITAL_LOCALE_UUID = 'HOSPITAL_LOCALE_1_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();
		});

		it('creates locale', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 0);

			const response = await request(app)
				.post('/locales')
				.send({
					name: 'Prison cell',
					differentiator: '1',
					surLocale: {
						name: 'Prison',
						differentiator: '1'
					}
				});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: 'Prison',
					differentiator: '1',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 2);
		});

		it('shows locale (post-creation)', async () => {
			const response = await request(app).get(`/locales/${LOCALE_UUID}`);

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '1',
				surLocales: [
					{
						model: 'LOCALE',
						uuid: PRISON_LOCALE_UUID,
						name: 'Prison'
					}
				],
				subLocales: [],
				materials: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('gets data required to edit specific locale', async () => {
			const response = await request(app).get(`/locales/${LOCALE_UUID}/edit`);

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: 'Prison',
					differentiator: '1',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates locale (with existing data)', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 2);

			const response = await request(app)
				.put(`/locales/${LOCALE_UUID}`)
				.send({
					name: 'Prison cell',
					differentiator: '1',
					surLocale: {
						name: 'Prison',
						differentiator: '1'
					}
				});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Prison cell',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: 'Prison',
					differentiator: '1',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 2);
		});

		it('updates locale (with new data)', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 2);

			const response = await request(app)
				.put(`/locales/${LOCALE_UUID}`)
				.send({
					name: 'Operating theatre',
					differentiator: '1',
					surLocale: {
						name: 'Hospital',
						differentiator: '1'
					}
				});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Operating theatre',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: 'Hospital',
					differentiator: '1',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 3);
		});

		it('shows locale (post-update)', async () => {
			const response = await request(app).get(`/locales/${LOCALE_UUID}`);

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Operating theatre',
				differentiator: '1',
				surLocales: [
					{
						model: 'LOCALE',
						uuid: HOSPITAL_LOCALE_UUID,
						name: 'Hospital'
					}
				],
				subLocales: [],
				materials: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates locale to remove all associations prior to deletion', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 3);

			const response = await request(app).put(`/locales/${LOCALE_UUID}`).send({
				name: 'Operating theatre',
				differentiator: '1'
			});

			const expectedResponseBody = {
				model: 'LOCALE',
				uuid: LOCALE_UUID,
				name: 'Operating theatre',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 3);
		});

		it('deletes locale', async () => {
			assert.equal(await countNodesWithLabel('Locale'), 3);

			const response = await request(app).delete(`/locales/${LOCALE_UUID}`);

			const expectedResponseBody = {
				model: 'LOCALE',
				name: 'Operating theatre',
				differentiator: '1',
				errors: {},
				surLocale: {
					model: 'LOCALE',
					name: '',
					differentiator: '',
					errors: {}
				}
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Locale'), 2);
		});
	});

	describe('GET list endpoint', () => {
		const STATELY_HOME_LOCALE_UUID = 'STATELY_HOME_LOCALE_UUID';
		const PRISON_CELL_LOCALE_UUID = 'PRISON_CELL_LOCALE_UUID';
		const PUBLIC_SQUARE_LOCALE_UUID = 'PUBLIC_SQUARE_LOCALE_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();

			await request(app).post('/locales').send({
				name: 'Stately home'
			});

			await request(app).post('/locales').send({
				name: 'Prison cell'
			});

			await request(app).post('/locales').send({
				name: 'Public square'
			});
		});

		it('lists all locales ordered by name', async () => {
			const response = await request(app).get('/locales');

			const expectedResponseBody = [
				{
					model: 'LOCALE',
					uuid: PRISON_CELL_LOCALE_UUID,
					name: 'Prison cell'
				},
				{
					model: 'LOCALE',
					uuid: PUBLIC_SQUARE_LOCALE_UUID,
					name: 'Public square'
				},
				{
					model: 'LOCALE',
					uuid: STATELY_HOME_LOCALE_UUID,
					name: 'Stately home'
				}
			];

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});
	});
});
