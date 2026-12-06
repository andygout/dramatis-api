import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import request from 'supertest';

import app from '../../src/app.js';
import {
	countNodesWithLabel,
	createNode,
	createRelationship,
	isNodeExistent,
	purgeDatabase
} from '../test-helpers/neo4j/index.js';

const context = describe;

describe('Database validation failures: Locales API', () => {
	describe('attempt to update instance', () => {
		context('sur-locale is a descendent of the subject locale', () => {
			const THEATRE_LOCALE_UUID = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
			const DRESSING_ROOM_LOCALE_UUID = 'yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy';

			before(async () => {
				await purgeDatabase();

				await createNode({
					label: 'Locale',
					uuid: THEATRE_LOCALE_UUID,
					name: 'Theatre'
				});

				await createNode({
					label: 'Locale',
					uuid: DRESSING_ROOM_LOCALE_UUID,
					name: 'Dressing room'
				});

				await createRelationship({
					sourceLabel: 'Locale',
					sourceUuid: THEATRE_LOCALE_UUID,
					destinationLabel: 'Locale',
					destinationUuid: DRESSING_ROOM_LOCALE_UUID,
					relationshipName: 'CONTAINS'
				});
			});

			it('returns instance with appropriate errors attached', async () => {
				assert.equal(await countNodesWithLabel('Locale'), 2);

				const response = await request(app)
					.put(`/locales/${THEATRE_LOCALE_UUID}`)
					.send({
						name: 'Theatre',
						surLocale: {
							name: 'Dressing room'
						}
					});

				const expectedResponseBody = {
					model: 'LOCALE',
					uuid: THEATRE_LOCALE_UUID,
					name: 'Theatre',
					differentiator: '',
					hasErrors: true,
					errors: {},
					surLocale: {
						model: 'LOCALE',
						name: 'Dressing room',
						differentiator: '',
						errors: {
							name: ['Locale with these attributes is a descendent of this locale'],
							differentiator: ['Locale with these attributes is a descendent of this locale']
						}
					}
				};

				assert.equal(response.status, 200);
				assert.deepEqual(response.body, expectedResponseBody);
				assert.equal(await countNodesWithLabel('Locale'), 2);
				assert.equal(
					await isNodeExistent({
						label: 'Locale',
						name: 'Theatre',
						uuid: THEATRE_LOCALE_UUID
					}),
					true
				);
			});
		});
	});
});
