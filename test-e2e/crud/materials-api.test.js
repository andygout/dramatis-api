import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import request from 'supertest';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import { countNodesWithLabel, purgeDatabase } from '../test-helpers/neo4j/index.js';

describe('CRUD (Create, Read, Update, Delete): Materials API', () => {
	describe('GET new endpoint', () => {
		it('responds with data required to prepare new material', async () => {
			const response = await request(app).get('/materials/new');

			const expectedResponseBody = {
				model: 'MATERIAL',
				name: '',
				differentiator: '',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});
	});

	describe('CRUD with minimum range of attributes assigned values', () => {
		const MATERIAL_UUID = 'UNCLE_VANYA_MATERIAL_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();
		});

		it('creates material', async () => {
			assert.equal(await countNodesWithLabel('Material'), 0);

			const response = await request(app).post('/materials').send({
				name: 'Uncle Vanya'
			});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'Uncle Vanya',
				differentiator: '',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 1);
		});

		it('gets data required to edit specific material', async () => {
			const response = await request(app).get(`/materials/${MATERIAL_UUID}/edit`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'Uncle Vanya',
				differentiator: '',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates material', async () => {
			assert.equal(await countNodesWithLabel('Material'), 1);

			const response = await request(app).put(`/materials/${MATERIAL_UUID}`).send({
				name: 'The Cherry Orchard'
			});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'The Cherry Orchard',
				differentiator: '',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 1);
		});

		it('shows material', async () => {
			const response = await request(app).get(`/materials/${MATERIAL_UUID}`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'The Cherry Orchard',
				subtitle: null,
				differentiator: null,
				format: null,
				year: null,
				writingCredits: [],
				originalVersionMaterial: null,
				subsequentVersionMaterials: [],
				subsequentVersionMaterialProductions: [],
				sourcingMaterials: [],
				surMaterial: null,
				subMaterials: [],
				settings: [],
				characterGroups: [],
				productions: [],
				sourcingMaterialProductions: [],
				awards: [],
				subsequentVersionMaterialAwards: [],
				sourcingMaterialAwards: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('deletes material', async () => {
			assert.equal(await countNodesWithLabel('Material'), 1);

			const response = await request(app).delete(`/materials/${MATERIAL_UUID}`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				name: 'The Cherry Orchard',
				differentiator: '',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [],
				subMaterials: [],
				settings: [],
				characterGroups: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 0);
		});
	});

	describe('CRUD with full range of attributes assigned values', () => {
		const MATERIAL_UUID = 'JOHN_GABRIEL_BORKMAN_MATERIAL_2_UUID';
		const JOHN_GABRIEL_BORKMAN_ORIGINAL_VERSION_MATERIAL_UUID = 'JOHN_GABRIEL_BORKMAN_MATERIAL_1_UUID';
		const HENRIK_IBSEN_PERSON_UUID = 'HENRIK_IBSEN_PERSON_1_UUID';
		const IBSEN_THEATRE_COMPANY_UUID = 'IBSEN_THEATRE_COMPANY_COMPANY_1_UUID';
		const DAVID_ELDRIDGE_PERSON_UUID = 'DAVID_ELDRIDGE_PERSON_1_UUID';
		const JOHN_GABRIEL_BORKMAN_SOURCE_MATERIAL_MATERIAL_UUID = 'JOHN_GABRIEL_BORKMAN_MATERIAL_3_UUID';
		const JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_1_MATERIAL_UUID =
			'JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_#1_MATERIAL_1_UUID';
		const JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_2_MATERIAL_UUID =
			'JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_#2_MATERIAL_1_UUID';
		const JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_3_MATERIAL_UUID =
			'JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_#3_MATERIAL_1_UUID';
		const EIGHTEEN_NINETY_FOUR_TIME_UUID = '1894_TIME_1_UUID';
		const LILLEHAMMER_PLACE_UUID = 'LILLEHAMMER_PLACE_1_UUID';
		const DRAWING_ROOM_LOCALE_UUID = 'DRAWING_ROOM_LOCALE_1_UUID';
		const EIGHTEEN_NINETY_FIVE_TIME_UUID = '1895_TIME_1_UUID';
		const HAMAR_PLACE_UUID = 'HAMAR_PLACE_1_UUID';
		const UPSTAIRS_ROOM_LOCALE_UUID = 'UPSTAIRS_ROOM_LOCALE_1_UUID';
		const EIGHTEEN_NINETY_SIX_TIME_UUID = '1896_TIME_1_UUID';
		const DRAMMEN_PLACE_UUID = 'DRAMMEN_PLACE_1_UUID';
		const HILLSIDE_LOCALE_UUID = 'HILLSIDE_LOCALE_1_UUID';
		const EIGHTEEN_NINETY_SEVEN_TIME_UUID = '1897_TIME_1_UUID';
		const TØNSBERG_PLACE_UUID = 'TØNSBERG_PLACE_1_UUID';
		const RIVERSIDE_LOCALE_UUID = 'RIVERSIDE_LOCALE_1_UUID';
		const JOHN_GABRIEL_BORKMAN_CHARACTER_UUID = 'JOHN_GABRIEL_BORKMAN_CHARACTER_1_UUID';
		const GUNHILD_BORKMAN_CHARACTER_UUID = 'GUNHILD_BORKMAN_CHARACTER_1_UUID';
		const ERHART_BORKMAN_CHARACTER_UUID = 'ERHART_BORKMAN_CHARACTER_1_UUID';
		const THREE_SISTERS_ORIGINAL_VERSION_MATERIAL_UUID = 'THREE_SISTERS_MATERIAL_1_UUID';
		const ANTON_CHEKHOV_PERSON_UUID = 'ANTON_CHEKHOV_PERSON_1_UUID';
		const CHEKHOV_THEATRE_COMPANY_UUID = 'CHEKHOV_THEATRE_COMPANY_COMPANY_1_UUID';
		const BENEDICT_ANDREWS_PERSON_UUID = 'BENEDICT_ANDREWS_PERSON_1_UUID';
		const THREE_SISTERS_SOURCE_MATERIAL_MATERIAL_UUID = 'THREE_SISTERS_MATERIAL_3_UUID';
		const THREE_SISTERS_SUB_MATERIAL_1_MATERIAL_UUID = 'THREE_SISTERS_SUB_MATERIAL_#1_MATERIAL_1_UUID';
		const THREE_SISTERS_SUB_MATERIAL_2_MATERIAL_UUID = 'THREE_SISTERS_SUB_MATERIAL_#2_MATERIAL_1_UUID';
		const THREE_SISTERS_SUB_MATERIAL_3_MATERIAL_UUID = 'THREE_SISTERS_SUB_MATERIAL_#3_MATERIAL_1_UUID';
		const NINETEEN_HUNDRED_TIME_UUID = '1900_TIME_1_UUID';
		const KALUGA_PLACE_UUID = 'KALUGA_PLACE_1_UUID';
		const DINING_ROOM_LOCALE_UUID = 'DINING_ROOM_LOCALE_1_UUID';
		const NINETEEN_HUNDRED_AND_ONE_TIME_UUID = '1901_TIME_1_UUID';
		const TULA_PLACE_UUID = 'TULA_PLACE_1_UUID';
		const BEDROOM_LOCALE_UUID = 'BEDROOM_LOCALE_1_UUID';
		const NINETEEN_HUNDRED_AND_TWO_TIME_UUID = '1902_TIME_1_UUID';
		const ORYOL_PLACE_UUID = 'ORYOL_PLACE_1_UUID';
		const GARDEN_LOCALE_UUID = 'GARDEN_LOCALE_1_UUID';
		const NINETEEN_HUNDRED_AND_THREE_TIME_UUID = '1903_TIME_1_UUID';
		const KURSK_PLACE_UUID = 'KURSK_PLACE_1_UUID';
		const BARN_LOCALE_UUID = 'BARN_LOCALE_1_UUID';
		const OLGA_SERGEYEVNA_PROZOROVA_CHARACTER_UUID = 'OLGA_CHARACTER_1_UUID';
		const MARIA_SERGEYEVNA_KULYGINA_CHARACTER_UUID = 'MARIA_CHARACTER_1_UUID';
		const IRINA_SERGEYEVNA_PROZOROVA_CHARACTER_UUID = 'IRINA_CHARACTER_1_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();
		});

		it('creates material', async () => {
			assert.equal(await countNodesWithLabel('Material'), 0);

			const response = await request(app)
				.post('/materials')
				.send({
					name: 'John Gabriel Borkman',
					differentiator: '2',
					subtitle: 'My Father',
					format: 'play',
					year: 2007,
					originalVersionMaterial: {
						name: 'John Gabriel Borkman',
						differentiator: '1'
					},
					writingCredits: [
						{
							name: '',
							entities: [
								{
									name: 'Henrik Ibsen',
									differentiator: '1'
								},
								{
									model: 'COMPANY',
									name: 'Ibsen Theatre Company',
									differentiator: '1'
								}
							]
						},
						{
							name: 'version by',
							entities: [
								{
									name: 'David Eldridge',
									differentiator: '1'
								}
							]
						},
						{
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									name: 'John Gabriel Borkman',
									differentiator: '3'
								}
							]
						}
					],
					subMaterials: [
						{
							name: 'John Gabriel Borkman sub-material #1',
							differentiator: '1'
						},
						{
							name: 'John Gabriel Borkman sub-material #2',
							differentiator: '1'
						},
						{
							name: 'John Gabriel Borkman sub-material #3',
							differentiator: '1'
						}
					],
					settings: [
						{
							time: {
								name: '1894',
								differentiator: '1'
							},
							place: {
								name: 'Lillehammer',
								differentiator: '1'
							},
							locale: {
								name: 'Drawing room',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1895',
								differentiator: '1'
							},
							place: {
								name: 'Hamar',
								differentiator: '1'
							},
							locale: {
								name: 'Upstairs room',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1896',
								differentiator: '1'
							},
							place: {
								name: 'Drammen',
								differentiator: '1'
							},
							locale: {
								name: 'Hillside',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1897',
								differentiator: '1'
							}
						},
						{
							place: {
								name: 'Tønsberg',
								differentiator: '1'
							}
						},
						{
							locale: {
								name: 'Riverside',
								differentiator: '1'
							}
						}
					],
					characterGroups: [
						{
							name: 'The Borkmans',
							characters: [
								{
									name: 'John Gabriel Borkman',
									underlyingName: 'Mr John Gabriel Borkman',
									differentiator: '1',
									qualifier: 'foo'
								},
								{
									name: 'Gunhild Borkman',
									underlyingName: 'Mrs Gunhild Borkman',
									differentiator: '1',
									qualifier: 'bar'
								},
								{
									name: 'Erhart Borkman',
									underlyingName: 'Mr Erhart Borkman',
									differentiator: '1',
									qualifier: 'baz'
								}
							]
						}
					]
				});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'John Gabriel Borkman',
				differentiator: '2',
				subtitle: 'My Father',
				format: 'play',
				year: 2007,
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: 'John Gabriel Borkman',
					differentiator: '1',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'Henrik Ibsen',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'COMPANY',
								name: 'Ibsen Theatre Company',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'version by',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'David Eldridge',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'MATERIAL',
								name: 'John Gabriel Borkman',
								differentiator: '3',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #1',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #2',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #3',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1894',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Lillehammer',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Drawing room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1895',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Hamar',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Upstairs room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1896',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Drammen',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Hillside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1897',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Tønsberg',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Riverside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Borkmans',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: 'John Gabriel Borkman',
								underlyingName: 'Mr John Gabriel Borkman',
								differentiator: '1',
								qualifier: 'foo',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Gunhild Borkman',
								underlyingName: 'Mrs Gunhild Borkman',
								differentiator: '1',
								qualifier: 'bar',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Erhart Borkman',
								underlyingName: 'Mr Erhart Borkman',
								differentiator: '1',
								qualifier: 'baz',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					},
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 6);
		});

		it('shows material (post-creation)', async () => {
			const response = await request(app).get(`/materials/${MATERIAL_UUID}`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'John Gabriel Borkman',
				differentiator: '2',
				subtitle: 'My Father',
				format: 'play',
				year: 2007,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: HENRIK_IBSEN_PERSON_UUID,
								name: 'Henrik Ibsen'
							},
							{
								model: 'COMPANY',
								uuid: IBSEN_THEATRE_COMPANY_UUID,
								name: 'Ibsen Theatre Company'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'version by',
						entities: [
							{
								model: 'PERSON',
								uuid: DAVID_ELDRIDGE_PERSON_UUID,
								name: 'David Eldridge'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						entities: [
							{
								model: 'MATERIAL',
								uuid: JOHN_GABRIEL_BORKMAN_SOURCE_MATERIAL_MATERIAL_UUID,
								name: 'John Gabriel Borkman',
								format: null,
								year: null,
								surMaterial: null,
								writingCredits: []
							}
						]
					}
				],
				originalVersionMaterial: {
					model: 'MATERIAL',
					uuid: JOHN_GABRIEL_BORKMAN_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'John Gabriel Borkman',
					format: null,
					year: null,
					surMaterial: null,
					writingCredits: []
				},
				subsequentVersionMaterials: [],
				subsequentVersionMaterialProductions: [],
				sourcingMaterials: [],
				surMaterial: null,
				subMaterials: [
					{
						model: 'MATERIAL',
						uuid: JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_1_MATERIAL_UUID,
						name: 'John Gabriel Borkman sub-material #1',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					},
					{
						model: 'MATERIAL',
						uuid: JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_2_MATERIAL_UUID,
						name: 'John Gabriel Borkman sub-material #2',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					},
					{
						model: 'MATERIAL',
						uuid: JOHN_GABRIEL_BORKMAN_SUB_MATERIAL_3_MATERIAL_UUID,
						name: 'John Gabriel Borkman sub-material #3',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					}
				],
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: EIGHTEEN_NINETY_FOUR_TIME_UUID,
							name: '1894'
						},
						place: {
							model: 'PLACE',
							uuid: LILLEHAMMER_PLACE_UUID,
							name: 'Lillehammer'
						},
						locale: {
							model: 'LOCALE',
							uuid: DRAWING_ROOM_LOCALE_UUID,
							name: 'Drawing room'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: EIGHTEEN_NINETY_FIVE_TIME_UUID,
							name: '1895'
						},
						place: {
							model: 'PLACE',
							uuid: HAMAR_PLACE_UUID,
							name: 'Hamar'
						},
						locale: {
							model: 'LOCALE',
							uuid: UPSTAIRS_ROOM_LOCALE_UUID,
							name: 'Upstairs room'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: EIGHTEEN_NINETY_SIX_TIME_UUID,
							name: '1896'
						},
						place: {
							model: 'PLACE',
							uuid: DRAMMEN_PLACE_UUID,
							name: 'Drammen'
						},
						locale: {
							model: 'LOCALE',
							uuid: HILLSIDE_LOCALE_UUID,
							name: 'Hillside'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: EIGHTEEN_NINETY_SEVEN_TIME_UUID,
							name: '1897'
						},
						place: null,
						locale: null
					},
					{
						model: 'SETTING',
						time: null,
						place: {
							model: 'PLACE',
							uuid: TØNSBERG_PLACE_UUID,
							name: 'Tønsberg'
						},
						locale: null
					},
					{
						model: 'SETTING',
						time: null,
						place: null,
						locale: {
							model: 'LOCALE',
							uuid: RIVERSIDE_LOCALE_UUID,
							name: 'Riverside'
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Borkmans',
						position: null,
						characters: [
							{
								model: 'CHARACTER',
								uuid: JOHN_GABRIEL_BORKMAN_CHARACTER_UUID,
								name: 'John Gabriel Borkman',
								qualifier: 'foo'
							},
							{
								model: 'CHARACTER',
								uuid: GUNHILD_BORKMAN_CHARACTER_UUID,
								name: 'Gunhild Borkman',
								qualifier: 'bar'
							},
							{
								model: 'CHARACTER',
								uuid: ERHART_BORKMAN_CHARACTER_UUID,
								name: 'Erhart Borkman',
								qualifier: 'baz'
							}
						]
					}
				],
				productions: [],
				sourcingMaterialProductions: [],
				awards: [],
				subsequentVersionMaterialAwards: [],
				sourcingMaterialAwards: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('gets data required to edit specific material', async () => {
			const response = await request(app).get(`/materials/${MATERIAL_UUID}/edit`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'John Gabriel Borkman',
				differentiator: '2',
				subtitle: 'My Father',
				format: 'play',
				year: 2007,
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: 'John Gabriel Borkman',
					differentiator: '1',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'Henrik Ibsen',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'COMPANY',
								name: 'Ibsen Theatre Company',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'version by',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'David Eldridge',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'MATERIAL',
								name: 'John Gabriel Borkman',
								differentiator: '3',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #1',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #2',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #3',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1894',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Lillehammer',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Drawing room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1895',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Hamar',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Upstairs room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1896',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Drammen',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Hillside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1897',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Tønsberg',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Riverside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Borkmans',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: 'John Gabriel Borkman',
								underlyingName: 'Mr John Gabriel Borkman',
								differentiator: '1',
								qualifier: 'foo',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Gunhild Borkman',
								underlyingName: 'Mrs Gunhild Borkman',
								differentiator: '1',
								qualifier: 'bar',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Erhart Borkman',
								underlyingName: 'Mr Erhart Borkman',
								differentiator: '1',
								qualifier: 'baz',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					},
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates material (with existing data)', async () => {
			assert.equal(await countNodesWithLabel('Material'), 6);

			const response = await request(app)
				.put(`/materials/${MATERIAL_UUID}`)
				.send({
					name: 'John Gabriel Borkman',
					differentiator: '2',
					subtitle: 'My Father',
					format: 'play',
					year: 2007,
					originalVersionMaterial: {
						name: 'John Gabriel Borkman',
						differentiator: '1'
					},
					writingCredits: [
						{
							name: '',
							entities: [
								{
									name: 'Henrik Ibsen',
									differentiator: '1'
								},
								{
									model: 'COMPANY',
									name: 'Ibsen Theatre Company',
									differentiator: '1'
								}
							]
						},
						{
							name: 'version by',
							entities: [
								{
									name: 'David Eldridge',
									differentiator: '1'
								}
							]
						},
						{
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									name: 'John Gabriel Borkman',
									differentiator: '3'
								}
							]
						}
					],
					subMaterials: [
						{
							name: 'John Gabriel Borkman sub-material #1',
							differentiator: '1'
						},
						{
							name: 'John Gabriel Borkman sub-material #2',
							differentiator: '1'
						},
						{
							name: 'John Gabriel Borkman sub-material #3',
							differentiator: '1'
						}
					],
					settings: [
						{
							time: {
								name: '1894',
								differentiator: '1'
							},
							place: {
								name: 'Lillehammer',
								differentiator: '1'
							},
							locale: {
								name: 'Drawing room',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1895',
								differentiator: '1'
							},
							place: {
								name: 'Hamar',
								differentiator: '1'
							},
							locale: {
								name: 'Upstairs room',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1896',
								differentiator: '1'
							},
							place: {
								name: 'Drammen',
								differentiator: '1'
							},
							locale: {
								name: 'Hillside',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1897',
								differentiator: '1'
							}
						},
						{
							place: {
								name: 'Tønsberg',
								differentiator: '1'
							}
						},
						{
							locale: {
								name: 'Riverside',
								differentiator: '1'
							}
						}
					],
					characterGroups: [
						{
							name: 'The Borkmans',
							characters: [
								{
									name: 'John Gabriel Borkman',
									underlyingName: 'Mr John Gabriel Borkman',
									differentiator: '1',
									qualifier: 'foo'
								},
								{
									name: 'Gunhild Borkman',
									underlyingName: 'Mrs Gunhild Borkman',
									differentiator: '1',
									qualifier: 'bar'
								},
								{
									name: 'Erhart Borkman',
									underlyingName: 'Mr Erhart Borkman',
									differentiator: '1',
									qualifier: 'baz'
								}
							]
						}
					]
				});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'John Gabriel Borkman',
				differentiator: '2',
				subtitle: 'My Father',
				format: 'play',
				year: 2007,
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: 'John Gabriel Borkman',
					differentiator: '1',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'Henrik Ibsen',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'COMPANY',
								name: 'Ibsen Theatre Company',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'version by',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'David Eldridge',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'MATERIAL',
								name: 'John Gabriel Borkman',
								differentiator: '3',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #1',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #2',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: 'John Gabriel Borkman sub-material #3',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1894',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Lillehammer',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Drawing room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1895',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Hamar',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Upstairs room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1896',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Drammen',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Hillside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1897',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Tønsberg',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Riverside',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Borkmans',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: 'John Gabriel Borkman',
								underlyingName: 'Mr John Gabriel Borkman',
								differentiator: '1',
								qualifier: 'foo',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Gunhild Borkman',
								underlyingName: 'Mrs Gunhild Borkman',
								differentiator: '1',
								qualifier: 'bar',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Erhart Borkman',
								underlyingName: 'Mr Erhart Borkman',
								differentiator: '1',
								qualifier: 'baz',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					},
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 6);
		});

		it('updates material (with new data)', async () => {
			assert.equal(await countNodesWithLabel('Material'), 6);

			const response = await request(app)
				.put(`/materials/${MATERIAL_UUID}`)
				.send({
					name: 'Three Sisters',
					differentiator: '2',
					subtitle: 'A Wish for Moscow',
					format: 'play',
					year: -2012,
					originalVersionMaterial: {
						name: 'Three Sisters',
						differentiator: '1'
					},
					writingCredits: [
						{
							name: '',
							entities: [
								{
									name: 'Anton Chekhov',
									differentiator: '1'
								},
								{
									model: 'COMPANY',
									name: 'Chekhov Theatre Company',
									differentiator: '1'
								}
							]
						},
						{
							name: 'adaptation by',
							entities: [
								{
									name: 'Benedict Andrews',
									differentiator: '1'
								}
							]
						},
						{
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									name: 'Three Sisters',
									differentiator: '3'
								}
							]
						}
					],
					subMaterials: [
						{
							name: 'Three Sisters sub-material #1',
							differentiator: '1'
						},
						{
							name: 'Three Sisters sub-material #2',
							differentiator: '1'
						},
						{
							name: 'Three Sisters sub-material #3',
							differentiator: '1'
						}
					],
					settings: [
						{
							time: {
								name: '1900',
								differentiator: '1'
							},
							place: {
								name: 'Kaluga',
								differentiator: '1'
							},
							locale: {
								name: 'Dining room',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1901',
								differentiator: '1'
							},
							place: {
								name: 'Tula',
								differentiator: '1'
							},
							locale: {
								name: 'Bedroom',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1902',
								differentiator: '1'
							},
							place: {
								name: 'Oryol',
								differentiator: '1'
							},
							locale: {
								name: 'Garden',
								differentiator: '1'
							}
						},
						{
							time: {
								name: '1903',
								differentiator: '1'
							}
						},
						{
							place: {
								name: 'Kursk',
								differentiator: '1'
							}
						},
						{
							locale: {
								name: 'Barn',
								differentiator: '1'
							}
						}
					],
					characterGroups: [
						{
							name: 'The Prozorovs',
							characters: [
								{
									name: 'Olga',
									underlyingName: 'Olga Sergeyevna Prozorova',
									differentiator: '1',
									qualifier: 'foo'
								},
								{
									name: 'Maria',
									underlyingName: 'Maria Sergeyevna Kulygina',
									differentiator: '1',
									qualifier: 'bar'
								},
								{
									name: 'Irina',
									underlyingName: 'Irina Sergeyevna Prozorova',
									differentiator: '1',
									qualifier: 'baz'
								}
							]
						}
					]
				});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'Three Sisters',
				differentiator: '2',
				subtitle: 'A Wish for Moscow',
				format: 'play',
				year: -2012,
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: 'Three Sisters',
					differentiator: '1',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'Anton Chekhov',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'COMPANY',
								name: 'Chekhov Theatre Company',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'adaptation by',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: 'Benedict Andrews',
								differentiator: '1',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'MATERIAL',
								name: 'Three Sisters',
								differentiator: '3',
								errors: {}
							},
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: 'Three Sisters sub-material #1',
						differentiator: '1',
						errors: {}
					},

					{
						model: 'MATERIAL',
						name: 'Three Sisters sub-material #2',
						differentiator: '1',
						errors: {}
					},

					{
						model: 'MATERIAL',
						name: 'Three Sisters sub-material #3',
						differentiator: '1',
						errors: {}
					},
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1900',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Kaluga',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Dining room',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1901',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Tula',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Bedroom',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1902',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Oryol',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Garden',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '1903',
							differentiator: '1',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: 'Kursk',
							differentiator: '1',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: 'Barn',
							differentiator: '1',
							errors: {}
						}
					},
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Prozorovs',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: 'Olga',
								underlyingName: 'Olga Sergeyevna Prozorova',
								differentiator: '1',
								qualifier: 'foo',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Maria',
								underlyingName: 'Maria Sergeyevna Kulygina',
								differentiator: '1',
								qualifier: 'bar',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: 'Irina',
								underlyingName: 'Irina Sergeyevna Prozorova',
								differentiator: '1',
								qualifier: 'baz',
								errors: {}
							},
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					},
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 11);
		});

		it('shows material (post-update)', async () => {
			const response = await request(app).get(`/materials/${MATERIAL_UUID}`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'Three Sisters',
				differentiator: '2',
				subtitle: 'A Wish for Moscow',
				format: 'play',
				year: -2012,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: ANTON_CHEKHOV_PERSON_UUID,
								name: 'Anton Chekhov'
							},
							{
								model: 'COMPANY',
								uuid: CHEKHOV_THEATRE_COMPANY_UUID,
								name: 'Chekhov Theatre Company'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'adaptation by',
						entities: [
							{
								model: 'PERSON',
								uuid: BENEDICT_ANDREWS_PERSON_UUID,
								name: 'Benedict Andrews'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'based on',
						entities: [
							{
								model: 'MATERIAL',
								uuid: THREE_SISTERS_SOURCE_MATERIAL_MATERIAL_UUID,
								name: 'Three Sisters',
								format: null,
								year: null,
								surMaterial: null,
								writingCredits: []
							}
						]
					}
				],
				originalVersionMaterial: {
					model: 'MATERIAL',
					uuid: THREE_SISTERS_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Three Sisters',
					format: null,
					year: null,
					surMaterial: null,
					writingCredits: []
				},
				subsequentVersionMaterials: [],
				subsequentVersionMaterialProductions: [],
				sourcingMaterials: [],
				surMaterial: null,
				subMaterials: [
					{
						model: 'MATERIAL',
						uuid: THREE_SISTERS_SUB_MATERIAL_1_MATERIAL_UUID,
						name: 'Three Sisters sub-material #1',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					},
					{
						model: 'MATERIAL',
						uuid: THREE_SISTERS_SUB_MATERIAL_2_MATERIAL_UUID,
						name: 'Three Sisters sub-material #2',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					},
					{
						model: 'MATERIAL',
						uuid: THREE_SISTERS_SUB_MATERIAL_3_MATERIAL_UUID,
						name: 'Three Sisters sub-material #3',
						subtitle: null,
						format: null,
						year: null,
						writingCredits: [],
						originalVersionMaterial: null,
						subMaterials: [],
						settings: [],
						characterGroups: []
					}
				],
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: NINETEEN_HUNDRED_TIME_UUID,
							name: '1900'
						},
						place: {
							model: 'PLACE',
							uuid: KALUGA_PLACE_UUID,
							name: 'Kaluga'
						},
						locale: {
							model: 'LOCALE',
							uuid: DINING_ROOM_LOCALE_UUID,
							name: 'Dining room'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: NINETEEN_HUNDRED_AND_ONE_TIME_UUID,
							name: '1901'
						},
						place: {
							model: 'PLACE',
							uuid: TULA_PLACE_UUID,
							name: 'Tula'
						},
						locale: {
							model: 'LOCALE',
							uuid: BEDROOM_LOCALE_UUID,
							name: 'Bedroom'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: NINETEEN_HUNDRED_AND_TWO_TIME_UUID,
							name: '1902'
						},
						place: {
							model: 'PLACE',
							uuid: ORYOL_PLACE_UUID,
							name: 'Oryol'
						},
						locale: {
							model: 'LOCALE',
							uuid: GARDEN_LOCALE_UUID,
							name: 'Garden'
						}
					},
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: NINETEEN_HUNDRED_AND_THREE_TIME_UUID,
							name: '1903'
						},
						place: null,
						locale: null
					},
					{
						model: 'SETTING',
						time: null,
						place: {
							model: 'PLACE',
							uuid: KURSK_PLACE_UUID,
							name: 'Kursk'
						},
						locale: null
					},
					{
						model: 'SETTING',
						time: null,
						place: null,
						locale: {
							model: 'LOCALE',
							uuid: BARN_LOCALE_UUID,
							name: 'Barn'
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: 'The Prozorovs',
						position: null,
						characters: [
							{
								model: 'CHARACTER',
								uuid: OLGA_SERGEYEVNA_PROZOROVA_CHARACTER_UUID,
								name: 'Olga',
								qualifier: 'foo'
							},
							{
								model: 'CHARACTER',
								uuid: MARIA_SERGEYEVNA_KULYGINA_CHARACTER_UUID,
								name: 'Maria',
								qualifier: 'bar'
							},
							{
								model: 'CHARACTER',
								uuid: IRINA_SERGEYEVNA_PROZOROVA_CHARACTER_UUID,
								name: 'Irina',
								qualifier: 'baz'
							}
						]
					}
				],
				productions: [],
				sourcingMaterialProductions: [],
				awards: [],
				subsequentVersionMaterialAwards: [],
				sourcingMaterialAwards: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});

		it('updates material to remove all associations prior to deletion', async () => {
			assert.equal(await countNodesWithLabel('Material'), 11);

			const response = await request(app).put(`/materials/${MATERIAL_UUID}`).send({
				name: 'Three Sisters',
				differentiator: '2'
			});

			const expectedResponseBody = {
				model: 'MATERIAL',
				uuid: MATERIAL_UUID,
				name: 'Three Sisters',
				differentiator: '2',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: '',
						creditType: null,
						errors: {},
						entities: [
							{
								model: 'PERSON',
								name: '',
								differentiator: '',
								errors: {}
							}
						]
					}
				],
				subMaterials: [
					{
						model: 'MATERIAL',
						name: '',
						differentiator: '',
						errors: {}
					}
				],
				settings: [
					{
						model: 'SETTING',
						errors: {},
						time: {
							model: 'TIME',
							name: '',
							differentiator: '',
							errors: {}
						},
						place: {
							model: 'PLACE',
							name: '',
							differentiator: '',
							errors: {}
						},
						locale: {
							model: 'LOCALE',
							name: '',
							differentiator: '',
							errors: {}
						}
					}
				],
				characterGroups: [
					{
						model: 'CHARACTER_GROUP',
						name: '',
						errors: {},
						characters: [
							{
								model: 'CHARACTER',
								name: '',
								underlyingName: '',
								differentiator: '',
								qualifier: '',
								errors: {}
							}
						]
					}
				]
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 11);
		});

		it('deletes material', async () => {
			assert.equal(await countNodesWithLabel('Material'), 11);

			const response = await request(app).delete(`/materials/${MATERIAL_UUID}`);

			const expectedResponseBody = {
				model: 'MATERIAL',
				name: 'Three Sisters',
				differentiator: '2',
				subtitle: '',
				format: '',
				year: '',
				errors: {},
				originalVersionMaterial: {
					model: 'MATERIAL',
					name: '',
					differentiator: '',
					errors: {}
				},
				writingCredits: [],
				subMaterials: [],
				settings: [],
				characterGroups: []
			};

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
			assert.equal(await countNodesWithLabel('Material'), 10);
		});
	});

	describe('GET list endpoint', () => {
		const HAUNTING_JULIA_MATERIAL_UUID = 'HAUNTING_JULIA_MATERIAL_UUID';
		const HENRY_VI_PART_1_MATERIAL_UUID = 'HENRY_VI_PART_1_MATERIAL_UUID';
		const ANTIGONE_MATERIAL_UUID = 'ANTIGONE_MATERIAL_UUID';
		const A_WORD_FROM_OUR_SPONSOR_MATERIAL_UUID = 'A_WORD_FROM_OUR_SPONSOR_MATERIAL_UUID';
		const HENRY_VI_PART_3_MATERIAL_UUID = 'HENRY_VI_PART_3_MATERIAL_UUID';
		const THE_MUSICAL_JIGSAW_PLAY_MATERIAL_UUID = 'THE_MUSICAL_JIGSAW_PLAY_MATERIAL_UUID';
		const OEDIPUS_MATERIAL_UUID = 'OEDIPUS_MATERIAL_UUID';
		const DREAMS_FROM_A_SUMMER_HOUSE_MATERIAL_UUID = 'DREAMS_FROM_A_SUMMER_HOUSE_MATERIAL_UUID';
		const HENRY_VI_PART_2_MATERIAL_UUID = 'HENRY_VI_PART_2_MATERIAL_UUID';
		const MEDEA_MATERIAL_UUID = 'MEDEA_MATERIAL_UUID';
		const COMMUNICATING_DOORS_MATERIAL_UUID = 'COMMUNICATING_DOORS_MATERIAL_UUID';

		before(async () => {
			stubUuidToCountMapClient.clear();

			await purgeDatabase();

			await request(app).post('/materials').send({
				name: 'Haunting Julia',
				format: 'play',
				year: 1994
			});

			await request(app).post('/materials').send({
				name: 'Henry VI, Part 1',
				format: 'play',
				year: 1591
			});

			await request(app).post('/materials').send({
				name: 'Antigone',
				format: 'play',
				year: -441
			});

			await request(app).post('/materials').send({
				name: 'A Word from Our Sponsor',
				format: 'play',
				year: 1995
			});

			await request(app).post('/materials').send({
				name: 'Henry VI, Part 3',
				format: 'play',
				year: 1591
			});

			await request(app).post('/materials').send({
				name: 'The Musical Jigsaw Play',
				format: 'play',
				year: 1994
			});

			await request(app).post('/materials').send({
				name: 'Oedipus',
				format: 'play',
				year: -429
			});

			await request(app).post('/materials').send({
				name: 'Dreams from a Summer House',
				format: 'play',
				year: 1992
			});

			await request(app).post('/materials').send({
				name: 'Henry VI, Part 2',
				format: 'play',
				year: 1591
			});

			await request(app).post('/materials').send({
				name: 'Medea',
				format: 'play',
				year: -431
			});

			await request(app).post('/materials').send({
				name: 'Communicating Doors',
				format: 'play',
				year: 1994
			});
		});

		it('lists all materials ordered by year then name', async () => {
			const response = await request(app).get('/materials');

			const expectedResponseBody = [
				{
					model: 'MATERIAL',
					uuid: A_WORD_FROM_OUR_SPONSOR_MATERIAL_UUID,
					name: 'A Word from Our Sponsor',
					format: 'play',
					year: 1995,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: THE_MUSICAL_JIGSAW_PLAY_MATERIAL_UUID,
					name: 'The Musical Jigsaw Play',
					format: 'play',
					year: 1994,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: HAUNTING_JULIA_MATERIAL_UUID,
					name: 'Haunting Julia',
					format: 'play',
					year: 1994,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: COMMUNICATING_DOORS_MATERIAL_UUID,
					name: 'Communicating Doors',
					format: 'play',
					year: 1994,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: DREAMS_FROM_A_SUMMER_HOUSE_MATERIAL_UUID,
					name: 'Dreams from a Summer House',
					format: 'play',
					year: 1992,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: HENRY_VI_PART_3_MATERIAL_UUID,
					name: 'Henry VI, Part 3',
					format: 'play',
					year: 1591,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: HENRY_VI_PART_2_MATERIAL_UUID,
					name: 'Henry VI, Part 2',
					format: 'play',
					year: 1591,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: HENRY_VI_PART_1_MATERIAL_UUID,
					name: 'Henry VI, Part 1',
					format: 'play',
					year: 1591,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: OEDIPUS_MATERIAL_UUID,
					name: 'Oedipus',
					format: 'play',
					year: -429,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: MEDEA_MATERIAL_UUID,
					name: 'Medea',
					format: 'play',
					year: -431,
					surMaterial: null,
					writingCredits: []
				},
				{
					model: 'MATERIAL',
					uuid: ANTIGONE_MATERIAL_UUID,
					name: 'Antigone',
					format: 'play',
					year: -441,
					surMaterial: null,
					writingCredits: []
				}
			];

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});
	});
});
