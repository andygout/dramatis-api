import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import request from '../test-helpers/model-interaction-request.js';
import { purgeDatabase } from '../test-helpers/neo4j/index.js';

const TWENTY_FIRST_CENTURY_TIME_UUID = '21ST_CENTURY_TIME_UUID';
const TWENTY_TENS_TIME_UUID = '2010S_TIME_UUID';
const TWENTY_ELEVEN_TIME_UUID = '2011_TIME_UUID';
const LONDON_PLACE_UUID = 'LONDON_PLACE_UUID';
const LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID = 'LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID';
const SHEPHERDS_BUSH_PLACE_UUID = 'SHEPHERDS_BUSH_PLACE_UUID';
const GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID = 'GENESIS_MATERIAL_UUID';
const RICHARD_BANCROFT_PERSON_UUID = 'RICHARD_BANCROFT_PERSON_UUID';
const THE_CANTERBURY_EDITORS_COMPANY_UUID = 'THE_CANTERBURY_EDITORS_COMPANY_UUID';
const THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID = 'THE_OLD_TESTAMENT_MATERIAL_UUID';
const THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID = 'THE_BIBLE_KING_JAMES_VERSION_MATERIAL_UUID';
const GODBLOG_PLAY_MATERIAL_UUID = 'GODBLOG_MATERIAL_UUID';
const JEANETTE_WINTERSON_PERSON_UUID = 'JEANETTE_WINTERSON_PERSON_UUID';
const ONLY_FRUITS_COMPANY_UUID = 'ONLY_FRUITS_COMPANY_UUID';
const INTERNET_CAFE_BOOTH_LOCALE_UUID = 'INTERNET_CAFE_BOOTH_LOCALE_UUID';
const GOD_CHARACTER_UUID = 'GOD_CHARACTER_UUID';
const THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID = 'THE_BOOKS_OF_THE_OLD_TESTAMENT_MATERIAL_UUID';
const INTERNET_CAFE_LOCALE_UUID = 'INTERNET_CAFE_LOCALE_UUID';
const SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID = 'SIXTY_SIX_BOOKS_MATERIAL_UUID';
const SHOPPING_CENTRE_LOCALE_UUID = 'SHOPPING_CENTRE_LOCALE_UUID';
const GODBLOG_BUSH_PRODUCTION_UUID = 'GODBLOG_PRODUCTION_UUID';
const BUSH_THEATRE_VENUE_UUID = 'BUSH_THEATRE_VENUE_UUID';
const THE_BOOKS_OF_THE_OLD_TESTAMENT_BUSH_PRODUCTION_UUID = 'THE_BOOKS_OF_THE_OLD_TESTAMENT_PRODUCTION_UUID';
const SIXTY_SIX_BOOKS_BUSH_PRODUCTION_UUID = 'SIXTY_SIX_BOOKS_PRODUCTION_UUID';
const GODBLOG_WESTMINSTER_ABBEY_PRODUCTION_UUID = 'GODBLOG_PRODUCTION_2_UUID';
const WESTMINSTER_ABBEY_VENUE_UUID = 'WESTMINSTER_ABBEY_VENUE_UUID';
const THE_BOOKS_OF_THE_OLD_TESTAMENT_WESTMINSTER_ABBEY_PRODUCTION_UUID =
	'THE_BOOKS_OF_THE_OLD_TESTAMENT_PRODUCTION_2_UUID';
const SIXTY_SIX_BOOKS_WESTMINSTER_ABBEY_PRODUCTION_UUID = 'SIXTY_SIX_BOOKS_PRODUCTION_2_UUID';

let genesisReligiousTextMaterial;
let godblogPlayMaterial;
let theBooksOfTheOldTestamentPlaysMaterial;
let richardBancroftPerson;
let jeanetteWintersonPerson;
let theCanterburyEditorsCompany;
let onlyFruitsCompany;
let godblogBushTheatreProduction;
let twentyFirstCenturyTime;
let twentyElevenTime;
let londonPlace;
let shepherdsBushPlace;
let shoppingCentreLocale;
let internetCaféBoothLocale;
let godCharacter;

describe('Material with sub-sub-materials and source materials thereof', () => {
	before(async () => {
		stubUuidToCountMapClient.clear();

		await purgeDatabase();

		await request(app).post('/times').send({
			name: '21st century',
			fromDate: '2001-01-01',
			toDate: '2100-12-31'
		});

		await request(app).post('/times').send({
			name: '2010s',
			fromDate: '2010-01-01',
			toDate: '2019-12-31'
		});

		await request(app).post('/times').send({
			name: '2011',
			fromDate: '2011-01-01',
			toDate: '2011-12-31'
		});

		await request(app).post('/places').send({
			name: 'London'
		});

		await request(app)
			.post('/places')
			.send({
				name: 'London Borough of Hammersmith and Fulham',
				surPlace: {
					name: 'London'
				}
			});

		await request(app)
			.post('/places')
			.send({
				name: "Shepherd's Bush",
				surPlace: {
					name: 'London Borough of Hammersmith and Fulham'
				}
			});

		await request(app).post('/locales').send({
			name: 'Shopping centre'
		});

		await request(app)
			.post('/locales')
			.send({
				name: 'Internet café',
				surLocale: {
					name: 'Shopping centre'
				}
			});

		await request(app)
			.post('/locales')
			.send({
				name: 'Internet café booth',
				surLocale: {
					name: 'Internet café'
				}
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Genesis',
				format: 'religious text',
				year: '1611',
				writingCredits: [
					{
						entities: [
							{
								name: 'Richard Bancroft'
							},
							{
								model: 'COMPANY',
								name: 'The Canterbury Editors'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Old Testament',
				format: 'division of religious texts',
				year: '1611',
				writingCredits: [
					{
						entities: [
							{
								name: 'Richard Bancroft'
							},
							{
								model: 'COMPANY',
								name: 'The Canterbury Editors'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Genesis'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Bible: King James Version',
				format: 'collection of religious texts',
				year: '1611',
				writingCredits: [
					{
						entities: [
							{
								name: 'Richard Bancroft'
							},
							{
								model: 'COMPANY',
								name: 'The Canterbury Editors'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'The Old Testament'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Godblog',
				format: 'play',
				year: '2011',
				writingCredits: [
					{
						entities: [
							{
								name: 'Jeanette Winterson'
							},
							{
								model: 'COMPANY',
								name: 'Only Fruits'
							}
						]
					},
					{
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								name: 'Genesis'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '2011'
						},
						place: {
							name: "Shepherd's Bush"
						},
						locale: {
							name: 'Internet café booth'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'God'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Books of the Old Testament',
				format: 'sub-collection of plays',
				year: '2011',
				writingCredits: [
					{
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								name: 'The Old Testament'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Godblog'
					}
				],
				settings: [
					{
						time: {
							name: '2010s'
						},
						place: {
							name: 'London Borough of Hammersmith and Fulham'
						},
						locale: {
							name: 'Internet café'
						}
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Sixty-Six Books',
				format: 'collection of plays',
				year: '2011',
				writingCredits: [
					{
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								name: 'The Bible: King James Version'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'The Books of the Old Testament'
					}
				],
				settings: [
					{
						time: {
							name: '21st century'
						},
						place: {
							name: 'London'
						},
						locale: {
							name: 'Shopping centre'
						}
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Godblog',
				startDate: '2011-10-10',
				pressDate: '2011-10-14',
				endDate: '2011-10-28',
				material: {
					name: 'Godblog'
				},
				venue: {
					name: 'Bush Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Books of the Old Testament',
				startDate: '2011-10-10',
				pressDate: '2011-10-14',
				endDate: '2011-10-29',
				material: {
					name: 'The Books of the Old Testament'
				},
				venue: {
					name: 'Bush Theatre'
				},
				subProductions: [
					{
						uuid: GODBLOG_BUSH_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sixty-Six Books',
				startDate: '2011-10-10',
				pressDate: '2011-10-14',
				endDate: '2011-10-29',
				material: {
					name: 'Sixty-Six Books'
				},
				venue: {
					name: 'Bush Theatre'
				},
				subProductions: [
					{
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_BUSH_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Godblog',
				startDate: '2011-10-29',
				pressDate: '2011-10-30',
				endDate: '2011-10-31',
				material: {
					name: 'Godblog'
				},
				venue: {
					name: 'Westminster Abbey'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Books of the Old Testament',
				startDate: '2011-10-29',
				pressDate: '2011-10-30',
				endDate: '2011-10-31',
				material: {
					name: 'The Books of the Old Testament'
				},
				venue: {
					name: 'Westminster Abbey'
				},
				subProductions: [
					{
						uuid: GODBLOG_WESTMINSTER_ABBEY_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sixty-Six Books',
				startDate: '2011-10-29',
				pressDate: '2011-10-30',
				endDate: '2011-10-31',
				material: {
					name: 'Sixty-Six Books'
				},
				venue: {
					name: 'Westminster Abbey'
				},
				subProductions: [
					{
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_WESTMINSTER_ABBEY_PRODUCTION_UUID
					}
				]
			});

		genesisReligiousTextMaterial = await request(app).get(`/materials/${GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID}`);

		godblogPlayMaterial = await request(app).get(`/materials/${GODBLOG_PLAY_MATERIAL_UUID}`);

		theBooksOfTheOldTestamentPlaysMaterial = await request(app).get(
			`/materials/${THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID}`
		);

		richardBancroftPerson = await request(app).get(`/people/${RICHARD_BANCROFT_PERSON_UUID}`);

		jeanetteWintersonPerson = await request(app).get(`/people/${JEANETTE_WINTERSON_PERSON_UUID}`);

		theCanterburyEditorsCompany = await request(app).get(`/companies/${THE_CANTERBURY_EDITORS_COMPANY_UUID}`);

		onlyFruitsCompany = await request(app).get(`/companies/${ONLY_FRUITS_COMPANY_UUID}`);

		godblogBushTheatreProduction = await request(app).get(`/productions/${GODBLOG_BUSH_PRODUCTION_UUID}`);

		twentyFirstCenturyTime = await request(app).get(`/times/${TWENTY_FIRST_CENTURY_TIME_UUID}`);

		twentyElevenTime = await request(app).get(`/times/${TWENTY_ELEVEN_TIME_UUID}`);

		londonPlace = await request(app).get(`/places/${LONDON_PLACE_UUID}`);

		shepherdsBushPlace = await request(app).get(`/places/${SHEPHERDS_BUSH_PLACE_UUID}`);

		shoppingCentreLocale = await request(app).get(`/locales/${SHOPPING_CENTRE_LOCALE_UUID}`);

		internetCaféBoothLocale = await request(app).get(`/locales/${INTERNET_CAFE_BOOTH_LOCALE_UUID}`);

		godCharacter = await request(app).get(`/characters/${GOD_CHARACTER_UUID}`);
	});

	describe('Genesis (religious text) (material)', () => {
		it('includes materials that used it as source material, with corresponding sur-material and sur-sur-material', () => {
			const expectedSourcingMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				}
			];

			const { sourcingMaterials } = genesisReligiousTextMaterial.body;

			assert.deepEqual(sourcingMaterials, expectedSourcingMaterials);
		});

		it('includes productions of material that used it as source material, including the sur-production and sur-sur-production', () => {
			const expectedSourcingMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_WESTMINSTER_ABBEY_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-29',
					endDate: '2011-10-31',
					venue: {
						model: 'VENUE',
						uuid: WESTMINSTER_ABBEY_VENUE_UUID,
						name: 'Westminster Abbey',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_WESTMINSTER_ABBEY_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_WESTMINSTER_ABBEY_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				},
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_BUSH_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-10',
					endDate: '2011-10-28',
					venue: {
						model: 'VENUE',
						uuid: BUSH_THEATRE_VENUE_UUID,
						name: 'Bush Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_BUSH_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_BUSH_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				}
			];

			const { sourcingMaterialProductions } = genesisReligiousTextMaterial.body;

			assert.deepEqual(sourcingMaterialProductions, expectedSourcingMaterialProductions);
		});
	});

	describe('Godblog (play) (material)', () => {
		it('includes writers of this material and its source material (with corresponding sur-material and sur-sur-material) grouped by their respective credits', () => {
			const expectedWritingCredits = [
				{
					model: 'WRITING_CREDIT',
					name: 'by',
					entities: [
						{
							model: 'PERSON',
							uuid: JEANETTE_WINTERSON_PERSON_UUID,
							name: 'Jeanette Winterson'
						},
						{
							model: 'COMPANY',
							uuid: ONLY_FRUITS_COMPANY_UUID,
							name: 'Only Fruits'
						}
					]
				},
				{
					model: 'WRITING_CREDIT',
					name: 'in response to',
					entities: [
						{
							model: 'MATERIAL',
							uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
							name: 'Genesis',
							format: 'religious text',
							year: 1611,
							surMaterial: {
								model: 'MATERIAL',
								uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
								name: 'The Old Testament',
								surMaterial: {
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version'
								}
							},
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: RICHARD_BANCROFT_PERSON_UUID,
											name: 'Richard Bancroft'
										},
										{
											model: 'COMPANY',
											uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
											name: 'The Canterbury Editors'
										}
									]
								}
							]
						}
					]
				}
			];

			const { writingCredits } = godblogPlayMaterial.body;

			assert.deepEqual(writingCredits, expectedWritingCredits);
		});

		it("includes writers and source material (with corresponding sur-material) of this material's sur-material", () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
				name: 'The Books of the Old Testament',
				subtitle: null,
				format: 'sub-collection of plays',
				year: 2011,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
								name: 'The Old Testament',
								format: 'division of religious texts',
								year: 1611,
								surMaterial: {
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version',
									surMaterial: null
								},
								writingCredits: [
									{
										model: 'WRITING_CREDIT',
										name: 'by',
										entities: [
											{
												model: 'PERSON',
												uuid: RICHARD_BANCROFT_PERSON_UUID,
												name: 'Richard Bancroft'
											},
											{
												model: 'COMPANY',
												uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
												name: 'The Canterbury Editors'
											}
										]
									}
								]
							}
						]
					}
				],
				originalVersionMaterial: null,
				surMaterial: {
					model: 'MATERIAL',
					uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
					name: 'Sixty-Six Books',
					subtitle: null,
					format: 'collection of plays',
					year: 2011,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version',
									format: 'collection of religious texts',
									year: 1611,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					],
					originalVersionMaterial: null,
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWENTY_FIRST_CENTURY_TIME_UUID,
								name: '21st century'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_PLACE_UUID,
								name: 'London'
							},
							locale: {
								model: 'LOCALE',
								uuid: SHOPPING_CENTRE_LOCALE_UUID,
								name: 'Shopping centre'
							}
						}
					],
					characterGroups: []
				},
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: TWENTY_TENS_TIME_UUID,
							name: '2010s'
						},
						place: {
							model: 'PLACE',
							uuid: LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID,
							name: 'London Borough of Hammersmith and Fulham'
						},
						locale: {
							model: 'LOCALE',
							uuid: INTERNET_CAFE_LOCALE_UUID,
							name: 'Internet café'
						}
					}
				],
				characterGroups: []
			};

			const { surMaterial } = godblogPlayMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});
	});

	describe('The Books of the Old Testament (sub-collection of plays) (material)', () => {
		it("includes writers and source material of this material's sur-material", () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
				name: 'Sixty-Six Books',
				subtitle: null,
				format: 'collection of plays',
				year: 2011,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
								name: 'The Bible: King James Version',
								format: 'collection of religious texts',
								year: 1611,
								surMaterial: null,
								writingCredits: [
									{
										model: 'WRITING_CREDIT',
										name: 'by',
										entities: [
											{
												model: 'PERSON',
												uuid: RICHARD_BANCROFT_PERSON_UUID,
												name: 'Richard Bancroft'
											},
											{
												model: 'COMPANY',
												uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
												name: 'The Canterbury Editors'
											}
										]
									}
								]
							}
						]
					}
				],
				originalVersionMaterial: null,
				surMaterial: null,
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: TWENTY_FIRST_CENTURY_TIME_UUID,
							name: '21st century'
						},
						place: {
							model: 'PLACE',
							uuid: LONDON_PLACE_UUID,
							name: 'London'
						},
						locale: {
							model: 'LOCALE',
							uuid: SHOPPING_CENTRE_LOCALE_UUID,
							name: 'Shopping centre'
						}
					}
				],
				characterGroups: []
			};

			const { surMaterial } = theBooksOfTheOldTestamentPlaysMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});
	});

	describe('Richard Bancroft (person)', () => {
		it('includes materials that used their work as source material, with corresponding sur-material and sur-sur-material', () => {
			const expectedSourcingMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				}
			];

			const { sourcingMaterials } = richardBancroftPerson.body;

			assert.deepEqual(sourcingMaterials, expectedSourcingMaterials);
		});

		it('includes productions of materials that used their work as source material, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSourcingMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_WESTMINSTER_ABBEY_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-29',
					endDate: '2011-10-31',
					venue: {
						model: 'VENUE',
						uuid: WESTMINSTER_ABBEY_VENUE_UUID,
						name: 'Westminster Abbey',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_WESTMINSTER_ABBEY_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_WESTMINSTER_ABBEY_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				},
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_BUSH_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-10',
					endDate: '2011-10-28',
					venue: {
						model: 'VENUE',
						uuid: BUSH_THEATRE_VENUE_UUID,
						name: 'Bush Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_BUSH_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_BUSH_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				}
			];

			const { sourcingMaterialProductions } = richardBancroftPerson.body;

			assert.deepEqual(sourcingMaterialProductions, expectedSourcingMaterialProductions);
		});
	});

	describe('The Canterbury Editors (company)', () => {
		it('includes materials that used their work as source material, with corresponding sur-material and sur-sur-material', () => {
			const expectedSourcingMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				}
			];

			const { sourcingMaterials } = theCanterburyEditorsCompany.body;

			assert.deepEqual(sourcingMaterials, expectedSourcingMaterials);
		});

		it('includes productions of materials that used their work as source material, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSourcingMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_WESTMINSTER_ABBEY_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-29',
					endDate: '2011-10-31',
					venue: {
						model: 'VENUE',
						uuid: WESTMINSTER_ABBEY_VENUE_UUID,
						name: 'Westminster Abbey',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_WESTMINSTER_ABBEY_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_WESTMINSTER_ABBEY_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				},
				{
					model: 'PRODUCTION',
					uuid: GODBLOG_BUSH_PRODUCTION_UUID,
					name: 'Godblog',
					startDate: '2011-10-10',
					endDate: '2011-10-28',
					venue: {
						model: 'VENUE',
						uuid: BUSH_THEATRE_VENUE_UUID,
						name: 'Bush Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_BUSH_PRODUCTION_UUID,
						name: 'The Books of the Old Testament',
						surProduction: {
							model: 'PRODUCTION',
							uuid: SIXTY_SIX_BOOKS_BUSH_PRODUCTION_UUID,
							name: 'Sixty-Six Books'
						}
					}
				}
			];

			const { sourcingMaterialProductions } = richardBancroftPerson.body;

			assert.deepEqual(sourcingMaterialProductions, expectedSourcingMaterialProductions);
		});
	});

	describe('Jeanette Winterson (person)', () => {
		it('includes materials they have written, with corresponding sur-material and sur-sur-materials', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				}
			];

			const { materials } = jeanetteWintersonPerson.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Only Fruits (company)', () => {
		it('includes materials it has written, with corresponding sur-material and sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				}
			];

			const { materials } = onlyFruitsCompany.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Godblog at Bush Theatre (production)', () => {
		it('includes in its material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: GODBLOG_PLAY_MATERIAL_UUID,
				name: 'Godblog',
				format: 'play',
				year: 2011,
				surMaterial: {
					model: 'MATERIAL',
					uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
					name: 'The Books of the Old Testament',
					surMaterial: {
						model: 'MATERIAL',
						uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
						name: 'Sixty-Six Books'
					}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: JEANETTE_WINTERSON_PERSON_UUID,
								name: 'Jeanette Winterson'
							},
							{
								model: 'COMPANY',
								uuid: ONLY_FRUITS_COMPANY_UUID,
								name: 'Only Fruits'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'in response to',
						entities: [
							{
								model: 'MATERIAL',
								uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
								name: 'Genesis',
								format: 'religious text',
								year: 1611,
								surMaterial: {
									model: 'MATERIAL',
									uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Old Testament',
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Bible: King James Version'
									}
								},
								writingCredits: [
									{
										model: 'WRITING_CREDIT',
										name: 'by',
										entities: [
											{
												model: 'PERSON',
												uuid: RICHARD_BANCROFT_PERSON_UUID,
												name: 'Richard Bancroft'
											},
											{
												model: 'COMPANY',
												uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
												name: 'The Canterbury Editors'
											}
										]
									}
								]
							}
						]
					}
				]
			};

			const { material } = godblogBushTheatreProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('21st century (time)', () => {
		it("includes in its and its contained sub-times' material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
					name: 'The Books of the Old Testament',
					format: 'sub-collection of plays',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
						name: 'Sixty-Six Books',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Old Testament',
									format: 'division of religious texts',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Bible: King James Version',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_TENS_TIME_UUID,
								name: '2010s'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID,
								name: 'London Borough of Hammersmith and Fulham'
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_LOCALE_UUID,
								name: 'Internet café'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
					name: 'Sixty-Six Books',
					format: 'collection of plays',
					year: 2011,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version',
									format: 'collection of religious texts',
									year: 1611,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_FIRST_CENTURY_TIME_UUID,
								name: '21st century'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_PLACE_UUID,
								name: 'London'
							},
							locale: {
								model: 'LOCALE',
								uuid: SHOPPING_CENTRE_LOCALE_UUID,
								name: 'Shopping centre'
							}
						}
					]
				}
			];

			const { materials } = twentyFirstCenturyTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "2010s (time)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats-source-mats.test.js.

	describe('2011 (time)', () => {
		it('includes in its material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				}
			];

			const { materials } = twentyElevenTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('London (place)', () => {
		it("includes in its and its contained sub-places' material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
					name: 'The Books of the Old Testament',
					format: 'sub-collection of plays',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
						name: 'Sixty-Six Books',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Old Testament',
									format: 'division of religious texts',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Bible: King James Version',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_TENS_TIME_UUID,
								name: '2010s'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID,
								name: 'London Borough of Hammersmith and Fulham'
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_LOCALE_UUID,
								name: 'Internet café'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
					name: 'Sixty-Six Books',
					format: 'collection of plays',
					year: 2011,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version',
									format: 'collection of religious texts',
									year: 1611,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_FIRST_CENTURY_TIME_UUID,
								name: '21st century'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_PLACE_UUID,
								name: 'London'
							},
							locale: {
								model: 'LOCALE',
								uuid: SHOPPING_CENTRE_LOCALE_UUID,
								name: 'Shopping centre'
							}
						}
					]
				}
			];

			const { materials } = londonPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "London Borough of Hammersmith and Fulham (place)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats-source-mats.test.js.

	describe("Shepherd's Bush (place)", () => {
		it('includes in its material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				}
			];

			const { materials } = shepherdsBushPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Shopping centre (locale)', () => {
		it("includes in its and its contained sub-locales' material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
					name: 'The Books of the Old Testament',
					format: 'sub-collection of plays',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
						name: 'Sixty-Six Books',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Old Testament',
									format: 'division of religious texts',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Bible: King James Version',
										surMaterial: null
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_TENS_TIME_UUID,
								name: '2010s'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_BOROUGH_OF_HAMMERSMITH_AND_FULHAM_PLACE_UUID,
								name: 'London Borough of Hammersmith and Fulham'
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_LOCALE_UUID,
								name: 'Internet café'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
					name: 'Sixty-Six Books',
					format: 'collection of plays',
					year: 2011,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'The Bible: King James Version',
									format: 'collection of religious texts',
									year: 1611,
									surMaterial: null,
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_FIRST_CENTURY_TIME_UUID,
								name: '21st century'
							},
							place: {
								model: 'PLACE',
								uuid: LONDON_PLACE_UUID,
								name: 'London'
							},
							locale: {
								model: 'LOCALE',
								uuid: SHOPPING_CENTRE_LOCALE_UUID,
								name: 'Shopping centre'
							}
						}
					]
				}
			];

			const { materials } = shoppingCentreLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "Internet café (locale)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats-source-mats.test.js.

	describe('Internet café booth (locale)', () => {
		it('includes in its material data the writers of the material and its source material (with corresponding sur-material and sur-sur-material)', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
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
								uuid: TWENTY_ELEVEN_TIME_UUID,
								name: '2011'
							},
							place: {
								model: 'PLACE',
								uuid: SHEPHERDS_BUSH_PLACE_UUID,
								name: "Shepherd's Bush"
							},
							locale: {
								model: 'LOCALE',
								uuid: INTERNET_CAFE_BOOTH_LOCALE_UUID,
								name: 'Internet café booth'
							}
						}
					]
				}
			];

			const { materials } = internetCaféBoothLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('God (character)', () => {
		it('includes in its material data the writers of the material and its source material (with corresponding sur-material and sur-sur-materials)', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = godCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('materials list', () => {
		it('includes writers of the materials and their corresponding source material (with corresponding sur-material)', async () => {
			const response = await request(app).get('/materials');

			const expectedResponseBody = [
				{
					model: 'MATERIAL',
					uuid: GODBLOG_PLAY_MATERIAL_UUID,
					name: 'Godblog',
					format: 'play',
					year: 2011,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_BOOKS_OF_THE_OLD_TESTAMENT_PLAYS_MATERIAL_UUID,
						name: 'The Books of the Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: SIXTY_SIX_BOOKS_PLAYS_MATERIAL_UUID,
							name: 'Sixty-Six Books'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: JEANETTE_WINTERSON_PERSON_UUID,
									name: 'Jeanette Winterson'
								},
								{
									model: 'COMPANY',
									uuid: ONLY_FRUITS_COMPANY_UUID,
									name: 'Only Fruits'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'in response to',
							entities: [
								{
									model: 'MATERIAL',
									uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
									name: 'Genesis',
									format: 'religious text',
									year: 1611,
									surMaterial: {
										model: 'MATERIAL',
										uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
										name: 'The Old Testament',
										surMaterial: {
											model: 'MATERIAL',
											uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
											name: 'The Bible: King James Version'
										}
									},
									writingCredits: [
										{
											model: 'WRITING_CREDIT',
											name: 'by',
											entities: [
												{
													model: 'PERSON',
													uuid: RICHARD_BANCROFT_PERSON_UUID,
													name: 'Richard Bancroft'
												},
												{
													model: 'COMPANY',
													uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
													name: 'The Canterbury Editors'
												}
											]
										}
									]
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: GENESIS_RELIGIOUS_TEXT_MATERIAL_UUID,
					name: 'Genesis',
					format: 'religious text',
					year: 1611,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_OLD_TESTAMENT_RELIGIOUS_TEXT_MATERIAL_UUID,
						name: 'The Old Testament',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_BIBLE_KING_JAMES_VERSION_RELIGIOUS_TEXT_MATERIAL_UUID,
							name: 'The Bible: King James Version'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: RICHARD_BANCROFT_PERSON_UUID,
									name: 'Richard Bancroft'
								},
								{
									model: 'COMPANY',
									uuid: THE_CANTERBURY_EDITORS_COMPANY_UUID,
									name: 'The Canterbury Editors'
								}
							]
						}
					]
				}
			];

			assert.equal(response.status, 200);
			assert.deepEqual(response.body, expectedResponseBody);
		});
	});
});
