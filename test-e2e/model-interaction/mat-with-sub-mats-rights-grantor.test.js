import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import request from '../test-helpers/model-interaction-request.js';
import { purgeDatabase } from '../test-helpers/neo4j/index.js';

const NINETEEN_FORTIES_TIME_UUID = '1940S_TIME_UUID';
const NINETEEN_FORTY_TIME_UUID = '1940_TIME_UUID';
const ENGLAND_PLACE_UUID = 'ENGLAND_PLACE_UUID';
const OXFORDSHIRE_PLACE_UUID = 'OXFORDSHIRE_PLACE_UUID';
const BIRMINGHAM_REPERTORY_THEATRE_VENUE_UUID = 'BIRMINGHAM_REPERTORY_THEATRE_VENUE_UUID';
const THE_HOUSE_VENUE_UUID = 'THE_HOUSE_VENUE_UUID';
const THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID = 'THE_LION_THE_WITCH_AND_THE_WARDROBE_MATERIAL_1_UUID';
const C_S_LEWIS_PERSON_UUID = 'C_S_LEWIS_PERSON_UUID';
const THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID = 'THE_CHRONICLES_OF_NARNIA_MATERIAL_1_UUID';
const THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID = 'THE_LION_THE_WITCH_AND_THE_WARDROBE_MATERIAL_2_UUID';
const ADAM_PECK_PERSON_UUID = 'ADAM_PECK_PERSON_UUID';
const C_S_LEWIS_SOCIETY_COMPANY_UUID = 'C_S_LEWIS_SOCIETY_COMPANY_UUID';
const SARAH_SELDEN_PERSON_UUID = 'SARAH_SELDEN_PERSON_UUID';
const SPARE_ROOM_LOCALE_UUID = 'SPARE_ROOM_LOCALE_UUID';
const ASLAN_CHARACTER_UUID = 'ASLAN_CHARACTER_UUID';
const THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID = 'THE_CHRONICLES_OF_NARNIA_MATERIAL_2_UUID';
const COUNTRY_HOUSE_LOCALE_UUID = 'COUNTRY_HOUSE_LOCALE_UUID';
const THE_LION_THE_WITCH_AND_THE_WARDROBE_GILLIAN_LYNNE_PRODUCTION_UUID =
	'THE_LION_THE_WITCH_AND_THE_WARDROBE_PRODUCTION_UUID';
const GILLIAN_LYNNE_THEATRE_VENUE_UUID = 'GILLIAN_LYNNE_THEATRE_VENUE_UUID';
const THE_CHRONICLES_OF_NARNIA_GILLIAN_LYNNE_PRODUCTION_UUID = 'THE_CHRONICLES_OF_NARNIA_PRODUCTION_UUID';
const THE_LION_THE_WITCH_AND_THE_WARDROBE_THE_HOUSE_PRODUCTION_UUID =
	'THE_LION_THE_WITCH_AND_THE_WARDROBE_PRODUCTION_2_UUID';
const THE_CHRONICLES_OF_NARNIA_THE_HOUSE_PRODUCTION_UUID = 'THE_CHRONICLES_OF_NARNIA_PRODUCTION_2_UUID';
const CINERIGHTS_LTD_COMPANY_UUID = 'CINERIGHTS_LTD_COMPANY_UUID';
const TALYSE_TATA_PERSON_UUID = 'TALYSE_TATA_PERSON_UUID';
const SUB_HOGE_NOËL_COWARD_PRODUCTION_UUID = 'SUB_HOGE_PRODUCTION_UUID';
const NOËL_COWARD_THEATRE_VENUE_UUID = 'NOEL_COWARD_THEATRE_VENUE_UUID';
const SUR_HOGE_NOËL_COWARD_PRODUCTION_UUID = 'SUR_HOGE_PRODUCTION_UUID';

let cSLewisSocietyCompany;
let sarahSeldenPerson;
let cinerightsLtdCompany;
let talyseTataPerson;
let nineteenFortiesTime;
let nineteenFortyTime;
let englandPlace;
let oxfordshirePlace;
let countryHouseLocale;
let spareRoomLocale;
let aslanCharacter;

describe('Material with sub-materials and rights grantor credits thereof', () => {
	before(async () => {
		stubUuidToCountMapClient.clear();

		await purgeDatabase();

		await request(app).post('/times').send({
			name: '1940s',
			fromDate: '1940-01-01',
			toDate: '1949-12-31'
		});

		await request(app).post('/times').send({
			name: '1940',
			fromDate: '1940-01-01',
			toDate: '1940-12-31'
		});

		await request(app).post('/places').send({
			name: 'England'
		});

		await request(app)
			.post('/places')
			.send({
				name: 'Oxfordshire',
				surPlace: {
					name: 'England'
				}
			});

		await request(app).post('/locales').send({
			name: 'Country house'
		});

		await request(app)
			.post('/locales')
			.send({
				name: 'Spare room',
				surLocale: {
					name: 'Country house'
				}
			});

		await request(app)
			.post('/venues')
			.send({
				name: 'Birmingham Repertory Theatre',
				subVenues: [
					{
						name: 'The House'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Lion, the Witch and the Wardrobe',
				differentiator: '1',
				format: 'novel',
				year: '1950',
				writingCredits: [
					{
						entities: [
							{
								name: 'C S Lewis'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Chronicles of Narnia',
				differentiator: '1',
				format: 'series of novels',
				year: '1956',
				writingCredits: [
					{
						entities: [
							{
								name: 'C S Lewis'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'The Lion, the Witch and the Wardrobe',
						differentiator: '1'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Lion, the Witch and the Wardrobe',
				differentiator: '2',
				format: 'play',
				year: '2017',
				writingCredits: [
					{
						entities: [
							{
								name: 'Adam Peck'
							}
						]
					},
					{
						name: 'based on',
						entities: [
							{
								model: 'MATERIAL',
								name: 'The Lion, the Witch and the Wardrobe',
								differentiator: '1'
							}
						]
					},
					{
						name: 'by special arrangement with',
						creditType: 'RIGHTS_GRANTOR',
						entities: [
							{
								model: 'COMPANY',
								name: 'C S Lewis Society'
							},
							{
								name: 'Sarah Selden'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1940'
						},
						place: {
							name: 'Oxfordshire'
						},
						locale: {
							name: 'Spare room'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Aslan'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Chronicles of Narnia',
				differentiator: '2',
				format: 'plays',
				year: '2017',
				writingCredits: [
					{
						entities: [
							{
								name: 'Adam Peck'
							}
						]
					},
					{
						name: 'based on',
						entities: [
							{
								model: 'MATERIAL',
								name: 'The Chronicles of Narnia',
								differentiator: '1'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'The Lion, the Witch and the Wardrobe',
						differentiator: '2'
					}
				],
				settings: [
					{
						time: {
							name: '1940s'
						},
						place: {
							name: 'England'
						},
						locale: {
							name: 'Country house'
						}
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Lion, the Witch and the Wardrobe',
				startDate: '2022-07-18',
				pressDate: '2022-07-28',
				endDate: '2023-01-08',
				material: {
					name: 'The Lion, the Witch and the Wardrobe',
					differentiator: '2'
				},
				venue: {
					name: 'Gillian Lynne Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Chronicles of Narnia',
				startDate: '2022-07-18',
				pressDate: '2022-07-28',
				endDate: '2023-01-08',
				material: {
					name: 'The Chronicles of Narnia',
					differentiator: '2'
				},
				venue: {
					name: 'Gillian Lynne Theatre'
				},
				subProductions: [
					{
						uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_GILLIAN_LYNNE_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Lion, the Witch and the Wardrobe',
				startDate: '2023-11-14',
				pressDate: '2023-11-17',
				endDate: '2024-01-28',
				material: {
					name: 'The Lion, the Witch and the Wardrobe',
					differentiator: '2'
				},
				venue: {
					name: 'The House'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Chronicles of Narnia',
				startDate: '2023-11-14',
				pressDate: '2023-11-17',
				endDate: '2024-01-28',
				material: {
					name: 'The Chronicles of Narnia',
					differentiator: '2'
				},
				venue: {
					name: 'The House'
				},
				subProductions: [
					{
						uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_THE_HOUSE_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Hoge',
				format: 'play',
				year: '2008',
				writingCredits: [
					{
						entities: [
							{
								name: 'Beatrice Bar'
							},
							{
								model: 'COMPANY',
								name: 'Theatricals Ltd'
							}
						]
					},
					{
						name: 'by arrangement with',
						creditType: 'RIGHTS_GRANTOR',
						entities: [
							{
								model: 'COMPANY',
								name: 'Cinerights Ltd'
							},
							{
								name: 'Talyse Tata'
							}
						]
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sub-Hoge',
				startDate: '2008-06-01',
				endDate: '2008-06-30',
				material: {
					name: 'Hoge'
				},
				venue: {
					name: 'Noël Coward Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sur-Hoge',
				startDate: '2008-06-01',
				endDate: '2008-06-30',
				material: {
					name: 'Hoge'
				},
				venue: {
					name: 'Noël Coward Theatre'
				},
				subProductions: [
					{
						uuid: SUB_HOGE_NOËL_COWARD_PRODUCTION_UUID
					}
				]
			});

		cSLewisSocietyCompany = await request(app).get(`/companies/${C_S_LEWIS_SOCIETY_COMPANY_UUID}`);

		sarahSeldenPerson = await request(app).get(`/people/${SARAH_SELDEN_PERSON_UUID}`);

		cinerightsLtdCompany = await request(app).get(`/companies/${CINERIGHTS_LTD_COMPANY_UUID}`);

		talyseTataPerson = await request(app).get(`/people/${TALYSE_TATA_PERSON_UUID}`);

		nineteenFortiesTime = await request(app).get(`/times/${NINETEEN_FORTIES_TIME_UUID}`);

		nineteenFortyTime = await request(app).get(`/times/${NINETEEN_FORTY_TIME_UUID}`);

		englandPlace = await request(app).get(`/places/${ENGLAND_PLACE_UUID}`);

		oxfordshirePlace = await request(app).get(`/places/${OXFORDSHIRE_PLACE_UUID}`);

		countryHouseLocale = await request(app).get(`/locales/${COUNTRY_HOUSE_LOCALE_UUID}`);

		spareRoomLocale = await request(app).get(`/locales/${SPARE_ROOM_LOCALE_UUID}`);

		aslanCharacter = await request(app).get(`/characters/${ASLAN_CHARACTER_UUID}`);
	});

	describe('C S Lewis Society (company)', () => {
		it('includes materials for which it has a rights grantor credit, with corresponding sur-material', () => {
			const expectedRightsGrantorMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					]
				}
			];

			const { rightsGrantorMaterials } = cSLewisSocietyCompany.body;

			assert.deepEqual(rightsGrantorMaterials, expectedRightsGrantorMaterials);
		});

		it('includes productions of materials for which they have granted rights, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedRightsGrantorMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_THE_HOUSE_PRODUCTION_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					startDate: '2023-11-14',
					endDate: '2024-01-28',
					venue: {
						model: 'VENUE',
						uuid: THE_HOUSE_VENUE_UUID,
						name: 'The House',
						surVenue: {
							model: 'VENUE',
							uuid: BIRMINGHAM_REPERTORY_THEATRE_VENUE_UUID,
							name: 'Birmingham Repertory Theatre'
						}
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_CHRONICLES_OF_NARNIA_THE_HOUSE_PRODUCTION_UUID,
						name: 'The Chronicles of Narnia',
						surProduction: null
					}
				},
				{
					model: 'PRODUCTION',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_GILLIAN_LYNNE_PRODUCTION_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					startDate: '2022-07-18',
					endDate: '2023-01-08',
					venue: {
						model: 'VENUE',
						uuid: GILLIAN_LYNNE_THEATRE_VENUE_UUID,
						name: 'Gillian Lynne Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_CHRONICLES_OF_NARNIA_GILLIAN_LYNNE_PRODUCTION_UUID,
						name: 'The Chronicles of Narnia',
						surProduction: null
					}
				}
			];

			const { rightsGrantorMaterialProductions } = cSLewisSocietyCompany.body;

			assert.deepEqual(rightsGrantorMaterialProductions, expectedRightsGrantorMaterialProductions);
		});
	});

	describe('Sarah Selden (person)', () => {
		it('includes materials for which they have a rights grantor credit, with corresponding sur-material', () => {
			const expectedRightsGrantorMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					]
				}
			];

			const { rightsGrantorMaterials } = sarahSeldenPerson.body;

			assert.deepEqual(rightsGrantorMaterials, expectedRightsGrantorMaterials);
		});

		it('includes productions of materials for which they have granted rights, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedRightsGrantorMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_THE_HOUSE_PRODUCTION_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					startDate: '2023-11-14',
					endDate: '2024-01-28',
					venue: {
						model: 'VENUE',
						uuid: THE_HOUSE_VENUE_UUID,
						name: 'The House',
						surVenue: {
							model: 'VENUE',
							uuid: BIRMINGHAM_REPERTORY_THEATRE_VENUE_UUID,
							name: 'Birmingham Repertory Theatre'
						}
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_CHRONICLES_OF_NARNIA_THE_HOUSE_PRODUCTION_UUID,
						name: 'The Chronicles of Narnia',
						surProduction: null
					}
				},
				{
					model: 'PRODUCTION',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_GILLIAN_LYNNE_PRODUCTION_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					startDate: '2022-07-18',
					endDate: '2023-01-08',
					venue: {
						model: 'VENUE',
						uuid: GILLIAN_LYNNE_THEATRE_VENUE_UUID,
						name: 'Gillian Lynne Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_CHRONICLES_OF_NARNIA_GILLIAN_LYNNE_PRODUCTION_UUID,
						name: 'The Chronicles of Narnia',
						surProduction: null
					}
				}
			];

			const { rightsGrantorMaterialProductions } = sarahSeldenPerson.body;

			assert.deepEqual(rightsGrantorMaterialProductions, expectedRightsGrantorMaterialProductions);
		});
	});

	describe('Cinerights Ltd (company): single material for which they have granted rights is attached to multiple tiers of a production', () => {
		it('includes productions of materials for which they have granted rights, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedRightsGrantorMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_HOGE_NOËL_COWARD_PRODUCTION_UUID,
					name: 'Sub-Hoge',
					startDate: '2008-06-01',
					endDate: '2008-06-30',
					venue: {
						model: 'VENUE',
						uuid: NOËL_COWARD_THEATRE_VENUE_UUID,
						name: 'Noël Coward Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_HOGE_NOËL_COWARD_PRODUCTION_UUID,
						name: 'Sur-Hoge',
						surProduction: null
					}
				}
			];

			const { rightsGrantorMaterialProductions } = cinerightsLtdCompany.body;

			assert.deepEqual(rightsGrantorMaterialProductions, expectedRightsGrantorMaterialProductions);
		});
	});

	describe('Talyse Tata (person): single material for which they have granted rights is attached to multiple tiers of a production', () => {
		it('includes productions of materials for which they have granted rights, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedRightsGrantorMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_HOGE_NOËL_COWARD_PRODUCTION_UUID,
					name: 'Sub-Hoge',
					startDate: '2008-06-01',
					endDate: '2008-06-30',
					venue: {
						model: 'VENUE',
						uuid: NOËL_COWARD_THEATRE_VENUE_UUID,
						name: 'Noël Coward Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_HOGE_NOËL_COWARD_PRODUCTION_UUID,
						name: 'Sur-Hoge',
						surProduction: null
					}
				}
			];

			const { rightsGrantorMaterialProductions } = talyseTataPerson.body;

			assert.deepEqual(rightsGrantorMaterialProductions, expectedRightsGrantorMaterialProductions);
		});
	});

	describe('1940s (time)', () => {
		it("includes in its and its contained sub-times' material data the writers and rights grantors of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
					name: 'The Chronicles of Narnia',
					format: 'plays',
					year: 2017,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
									name: 'The Chronicles of Narnia',
									format: 'series of novels',
									year: 1956,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTIES_TIME_UUID,
								name: '1940s'
							},
							place: {
								model: 'PLACE',
								uuid: ENGLAND_PLACE_UUID,
								name: 'England'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				}
			];

			const { materials } = nineteenFortiesTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('1940 (time)', () => {
		it('includes in its material data the writers and rights grantors of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				}
			];

			const { materials } = nineteenFortyTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('England (place)', () => {
		it("includes in its and its contained sub-places' material data the writers and rights grantors of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
					name: 'The Chronicles of Narnia',
					format: 'plays',
					year: 2017,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
									name: 'The Chronicles of Narnia',
									format: 'series of novels',
									year: 1956,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTIES_TIME_UUID,
								name: '1940s'
							},
							place: {
								model: 'PLACE',
								uuid: ENGLAND_PLACE_UUID,
								name: 'England'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				}
			];

			const { materials } = englandPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Oxfordshire (place)', () => {
		it('includes in its material data the writers and rights grantors of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				}
			];

			const { materials } = oxfordshirePlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Country house (locale)', () => {
		it("includes in its and its contained sub-locales' material data the writers and rights grantors of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
					name: 'The Chronicles of Narnia',
					format: 'plays',
					year: 2017,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
									name: 'The Chronicles of Narnia',
									format: 'series of novels',
									year: 1956,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTIES_TIME_UUID,
								name: '1940s'
							},
							place: {
								model: 'PLACE',
								uuid: ENGLAND_PLACE_UUID,
								name: 'England'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				}
			];

			const { materials } = countryHouseLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Spare room (locale)', () => {
		it('includes in its material data the writers and rights grantors of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEEN_FORTY_TIME_UUID,
								name: '1940'
							},
							place: {
								model: 'PLACE',
								uuid: OXFORDSHIRE_PLACE_UUID,
								name: 'Oxfordshire'
							},
							locale: {
								model: 'LOCALE',
								uuid: SPARE_ROOM_LOCALE_UUID,
								name: 'Spare room'
							}
						}
					]
				}
			];

			const { materials } = spareRoomLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Aslan (character)', () => {
		it('includes in its material data the writers and rights grantors of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_PLAY_MATERIAL_UUID,
					name: 'The Lion, the Witch and the Wardrobe',
					format: 'play',
					year: 2017,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_CHRONICLES_OF_NARNIA_PLAYS_MATERIAL_UUID,
						name: 'The Chronicles of Narnia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: ADAM_PECK_PERSON_UUID,
									name: 'Adam Peck'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'based on',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_LION_THE_WITCH_AND_THE_WARDROBE_NOVEL_MATERIAL_UUID,
									name: 'The Lion, the Witch and the Wardrobe',
									format: 'novel',
									year: 1950,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_CHRONICLES_OF_NARNIA_SERIES_OF_NOVELS_MATERIAL_UUID,
										name: 'The Chronicles of Narnia',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: C_S_LEWIS_PERSON_UUID,
													name: 'C S Lewis'
												}
											]
										}
									]
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'by special arrangement with',
							entities: [
								{
									model: 'COMPANY',
									uuid: C_S_LEWIS_SOCIETY_COMPANY_UUID,
									name: 'C S Lewis Society'
								},
								{
									model: 'PERSON',
									uuid: SARAH_SELDEN_PERSON_UUID,
									name: 'Sarah Selden'
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = aslanCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});
});
