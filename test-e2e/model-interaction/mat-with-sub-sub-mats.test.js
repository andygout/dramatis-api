import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import request from '../test-helpers/model-interaction-request.js';
import { purgeDatabase } from '../test-helpers/neo4j/index.js';

const NINETEENTH_CENTURY_TIME_UUID = '19TH_CENTURY_TIME_UUID';
const EIGHTEEN_FORTIES_TIME_UUID = '1840S_TIME_UUID';
const EIGHTEEN_FORTY_TWO_TIME_UUID = '1842_TIME_UUID';
const CENTRAL_ASIA_PLACE_UUID = 'CENTRAL_ASIA_PLACE_UUID';
const AFGHANISTAN_PLACE_UUID = 'AFGHANISTAN_PLACE_UUID';
const KABUL_PLACE_UUID = 'KABUL_PLACE_UUID';
const BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID = 'BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID';
const FERDINAND_FOO_PERSON_UUID = 'FERDINAND_FOO_PERSON_UUID';
const FICTIONEERS_LTD_COMPANY_UUID = 'FICTIONEERS_LTD_COMPANY_UUID';
const PRISON_CELL_LOCALE_UUID = 'PRISON_CELL_LOCALE_UUID';
const BAR_CHARACTER_UUID = 'BAR_CHARACTER_UUID';
const DURANDS_LINE_MATERIAL_UUID = 'DURANDS_LINE_MATERIAL_UUID';
const RON_HUTCHINSON_PERSON_UUID = 'RON_HUTCHINSON_PERSON_UUID';
const CAMPAIGN_MATERIAL_UUID = 'CAMPAIGN_MATERIAL_UUID';
const AMIT_GUPTA_PERSON_UUID = 'AMIT_GUPTA_PERSON_UUID';
const PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID =
	'PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID';
const PRISON_WING_LOCALE_UUID = 'PRISON_WING_LOCALE_UUID';
const BLACK_TULIPS_MATERIAL_UUID = 'BLACK_TULIPS_MATERIAL_UUID';
const DAVID_EDGAR_PERSON_UUID = 'DAVID_EDGAR_PERSON_UUID';
const BLOOD_AND_GIFTS_MATERIAL_UUID = 'BLOOD_AND_GIFTS_MATERIAL_UUID';
const J_T_ROGERS_PERSON_UUID = 'J_T_ROGERS_PERSON_UUID';
const MINISKIRTS_OF_KABUL_MATERIAL_UUID = 'MINISKIRTS_OF_KABUL_MATERIAL_UUID';
const PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID =
	'PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID';
const HONEY_MATERIAL_UUID = 'HONEY_MATERIAL_UUID';
const BEN_OCKRENT_PERSON_UUID = 'BEN_OCKRENT_PERSON_UUID';
const THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID = 'THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID';
const ON_THE_SIDE_OF_THE_ANGELS_MATERIAL_UUID = 'ON_THE_SIDE_OF_THE_ANGELS_MATERIAL_UUID';
const RICHARD_BEAN_PERSON_UUID = 'RICHARD_BEAN_PERSON_UUID';
const PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID = 'PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID';
const THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID = 'THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID';
const PRISON_LOCALE_UUID = 'PRISON_LOCALE_UUID';
const BUGLES_AT_THE_GATES_OF_JALALABAD_TRICYCLE_PRODUCTION_UUID = 'BUGLES_AT_THE_GATES_OF_JALALABAD_PRODUCTION_UUID';
const PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_TRICYCLE_PRODUCTION_UUID =
	'PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_PRODUCTION_UUID';
const MINISKIRTS_OF_KABUL_TRICYCLE_PRODUCTION_UUID = 'MINISKIRTS_OF_KABUL_PRODUCTION_UUID';
const PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_TRICYCLE_PRODUCTION_UUID =
	'PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_PRODUCTION_UUID';
const THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_TRICYCLE_PRODUCTION_UUID =
	'THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_PRODUCTION_UUID';
const PART_THREE_ENDURING_FREEDOM_1996_2009_TRICYCLE_PRODUCTION_UUID =
	'PART_THREE_ENDURING_FREEDOM_1996_2009_PRODUCTION_UUID';
const THE_GREAT_GAME_AFGHANISTAN_TRICYCLE_PRODUCTION_UUID = 'THE_GREAT_GAME_AFGHANISTAN_PRODUCTION_UUID';

let theGreatGameAfghanistanMaterial;
let partOneInvasionsAndIndependenceMaterial;
let buglesAtTheGatesOfJalalabadMaterial;
let nineteenthCenturyTime;
let eighteenFortyTwoTime;
let centralAsiaPlace;
let kabulPlace;
let prisonLocale;
let prisonCellLocale;
let barCharacter;
let theGreatGameAfghanistanTricycleProduction;
let partOneInvasionsAndIndependenceTricycleProduction;
let buglesAtTheGateOfJalalabadTricycleProduction;
let ferdinandFooPerson;
let fictioneersLtdCompany;

describe('Material with sub-sub-materials', () => {
	before(async () => {
		stubUuidToCountMapClient.clear();

		await purgeDatabase();

		await request(app).post('/times').send({
			name: '19th century',
			fromDate: '1801-01-01',
			toDate: '1900-12-31'
		});

		await request(app).post('/times').send({
			name: '1840s',
			fromDate: '1840-01-01',
			toDate: '1849-12-31'
		});

		await request(app).post('/times').send({
			name: '1842',
			fromDate: '1842-01-01',
			toDate: '1842-12-31'
		});

		await request(app).post('/places').send({
			name: 'Central Asia'
		});

		await request(app)
			.post('/places')
			.send({
				name: 'Afghanistan',
				surPlace: {
					name: 'Central Asia'
				}
			});

		await request(app)
			.post('/places')
			.send({
				name: 'Kabul',
				surPlace: {
					name: 'Afghanistan'
				}
			});

		await request(app).post('/locales').send({
			name: 'Prison'
		});

		await request(app)
			.post('/locales')
			.send({
				name: 'Prison wing',
				surLocale: {
					name: 'Prison'
				}
			});

		await request(app)
			.post('/locales')
			.send({
				name: 'Prison cell',
				surLocale: {
					name: 'Prison wing'
				}
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Bugles at the Gates of Jalalabad',
				subtitle: 'Bugles at the Gates of Jalalabad subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Ferdinand Foo'
							},
							{
								model: 'COMPANY',
								name: 'Fictioneers Ltd'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1842'
						},
						place: {
							name: 'Kabul'
						},
						locale: {
							name: 'Prison cell'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Bar'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: "Durand's Line",
				subtitle: "Durand's Line subtitle",
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Ron Hutchinson'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Campaign',
				subtitle: 'Campaign subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Amit Gupta'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Part One — Invasions and Independence (1842-1930)',
				subtitle: 'Invasions and Independence subtitle',
				format: 'sub-collection of plays',
				year: '2009',
				subMaterials: [
					{
						name: 'Bugles at the Gates of Jalalabad'
					},
					{
						name: "Durand's Line"
					},
					{
						name: 'Campaign'
					}
				],
				settings: [
					{
						time: {
							name: '1840s'
						},
						place: {
							name: 'Afghanistan'
						},
						locale: {
							name: 'Prison wing'
						}
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Black Tulips',
				subtitle: 'Black Tulips subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'David Edgar'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Blood and Gifts',
				subtitle: 'Blood and Gifts subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'J T Rogers'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Miniskirts of Kabul',
				subtitle: 'Miniskirts of Kabul subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Ferdinand Foo'
							},
							{
								model: 'COMPANY',
								name: 'Fictioneers Ltd'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1842'
						},
						place: {
							name: 'Kabul'
						},
						locale: {
							name: 'Prison cell'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Bar'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
				subtitle: 'Communism, the Mujahideen and the Taliban subtitle',
				format: 'sub-collection of plays',
				year: '2009',
				subMaterials: [
					{
						name: 'Black Tulips'
					},
					{
						name: 'Blood and Gifts'
					},
					{
						name: 'Miniskirts of Kabul'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Honey',
				subtitle: 'Honey subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Ben Ockrent'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Night Is Darkest Before the Dawn',
				subtitle: 'The Night Is Darkest Before the Dawn subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Ferdinand Foo'
							},
							{
								model: 'COMPANY',
								name: 'Fictioneers Ltd'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1842'
						},
						place: {
							name: 'Kabul'
						},
						locale: {
							name: 'Prison cell'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Bar'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'On the Side of the Angels',
				subtitle: 'On the Side of the Angels subtitle',
				format: 'play',
				year: '2009',
				writingCredits: [
					{
						entities: [
							{
								name: 'Richard Bean'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Part Three — Enduring Freedom (1996-2009)',
				subtitle: 'Enduring Freedom subtitle',
				format: 'sub-collection of plays',
				year: '2009',
				subMaterials: [
					{
						name: 'Honey'
					},
					{
						name: 'The Night Is Darkest Before the Dawn'
					},
					{
						name: 'On the Side of the Angels'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Great Game: Afghanistan',
				subtitle: 'Distrust, Diplomatic Intrigue, and Regional Wars',
				format: 'collection of plays',
				year: '2009',
				subMaterials: [
					{
						name: 'Part One — Invasions and Independence (1842-1930)'
					},
					{
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)'
					},
					{
						name: 'Part Three — Enduring Freedom (1996-2009)'
					}
				],
				settings: [
					{
						time: {
							name: '19th century'
						},
						place: {
							name: 'Central Asia'
						},
						locale: {
							name: 'Prison'
						}
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Bugles at the Gates of Jalalabad',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'Bugles at the Gates of Jalalabad'
				},
				venue: {
					name: 'Tricycle Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Part One — Invasions and Independence (1842-1930)',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'Part One — Invasions and Independence (1842-1930)'
				},
				venue: {
					name: 'Tricycle Theatre'
				},
				subProductions: [
					{
						uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_TRICYCLE_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Miniskirts of Kabul',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'Miniskirts of Kabul'
				},
				venue: {
					name: 'Tricycle Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)'
				},
				venue: {
					name: 'Tricycle Theatre'
				},
				subProductions: [
					{
						uuid: MINISKIRTS_OF_KABUL_TRICYCLE_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Night Is Darkest Before the Dawn',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'The Night Is Darkest Before the Dawn'
				},
				venue: {
					name: 'Tricycle Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Part Three — Enduring Freedom (1996-2009)',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'Part Three — Enduring Freedom (1996-2009)'
				},
				venue: {
					name: 'Tricycle Theatre'
				},
				subProductions: [
					{
						uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_TRICYCLE_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Great Game: Afghanistan',
				startDate: '2009-04-17',
				pressDate: '2009-04-24',
				endDate: '2009-06-14',
				material: {
					name: 'The Great Game: Afghanistan'
				},
				venue: {
					name: 'Tricycle Theatre'
				},
				subProductions: [
					{
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_TRICYCLE_PRODUCTION_UUID
					},
					{
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_TRICYCLE_PRODUCTION_UUID
					},
					{
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_TRICYCLE_PRODUCTION_UUID
					}
				]
			});

		theGreatGameAfghanistanMaterial = await request(app).get(
			`/materials/${THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID}`
		);

		partOneInvasionsAndIndependenceMaterial = await request(app).get(
			`/materials/${PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID}`
		);

		buglesAtTheGatesOfJalalabadMaterial = await request(app).get(
			`/materials/${BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID}`
		);

		nineteenthCenturyTime = await request(app).get(`/times/${NINETEENTH_CENTURY_TIME_UUID}`);

		eighteenFortyTwoTime = await request(app).get(`/times/${EIGHTEEN_FORTY_TWO_TIME_UUID}`);

		centralAsiaPlace = await request(app).get(`/places/${CENTRAL_ASIA_PLACE_UUID}`);

		kabulPlace = await request(app).get(`/places/${KABUL_PLACE_UUID}`);

		prisonLocale = await request(app).get(`/locales/${PRISON_LOCALE_UUID}`);

		prisonCellLocale = await request(app).get(`/locales/${PRISON_CELL_LOCALE_UUID}`);

		barCharacter = await request(app).get(`/characters/${BAR_CHARACTER_UUID}`);

		theGreatGameAfghanistanTricycleProduction = await request(app).get(
			`/productions/${THE_GREAT_GAME_AFGHANISTAN_TRICYCLE_PRODUCTION_UUID}`
		);

		partOneInvasionsAndIndependenceTricycleProduction = await request(app).get(
			`/productions/${PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_TRICYCLE_PRODUCTION_UUID}`
		);

		buglesAtTheGateOfJalalabadTricycleProduction = await request(app).get(
			`/productions/${BUGLES_AT_THE_GATES_OF_JALALABAD_TRICYCLE_PRODUCTION_UUID}`
		);

		ferdinandFooPerson = await request(app).get(`/people/${FERDINAND_FOO_PERSON_UUID}`);

		fictioneersLtdCompany = await request(app).get(`/companies/${FICTIONEERS_LTD_COMPANY_UUID}`);
	});

	describe('The Great Game: Afghanistan (material with sub-sub-materials)', () => {
		it('includes its sub-materials and sub-sub-materials', () => {
			const expectedSubMaterials = [
				{
					model: 'MATERIAL',
					uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
					name: 'Part One — Invasions and Independence (1842-1930)',
					subtitle: 'Invasions and Independence subtitle',
					format: 'sub-collection of plays',
					year: 2009,
					writingCredits: [],
					originalVersionMaterial: null,
					subMaterials: [
						{
							model: 'MATERIAL',
							uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
							name: 'Bugles at the Gates of Jalalabad',
							subtitle: 'Bugles at the Gates of Jalalabad subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: FERDINAND_FOO_PERSON_UUID,
											name: 'Ferdinand Foo'
										},
										{
											model: 'COMPANY',
											uuid: FICTIONEERS_LTD_COMPANY_UUID,
											name: 'Fictioneers Ltd'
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
										uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
										name: '1842'
									},
									place: {
										model: 'PLACE',
										uuid: KABUL_PLACE_UUID,
										name: 'Kabul'
									},
									locale: {
										model: 'LOCALE',
										uuid: PRISON_CELL_LOCALE_UUID,
										name: 'Prison cell'
									}
								}
							],
							characterGroups: [
								{
									model: 'CHARACTER_GROUP',
									name: null,
									position: null,
									characters: [
										{
											model: 'CHARACTER',
											uuid: BAR_CHARACTER_UUID,
											name: 'Bar',
											qualifier: null
										}
									]
								}
							]
						},
						{
							model: 'MATERIAL',
							uuid: DURANDS_LINE_MATERIAL_UUID,
							name: "Durand's Line",
							subtitle: "Durand's Line subtitle",
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: RON_HUTCHINSON_PERSON_UUID,
											name: 'Ron Hutchinson'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						},
						{
							model: 'MATERIAL',
							uuid: CAMPAIGN_MATERIAL_UUID,
							name: 'Campaign',
							subtitle: 'Campaign subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: AMIT_GUPTA_PERSON_UUID,
											name: 'Amit Gupta'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTIES_TIME_UUID,
								name: '1840s'
							},
							place: {
								model: 'PLACE',
								uuid: AFGHANISTAN_PLACE_UUID,
								name: 'Afghanistan'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_WING_LOCALE_UUID,
								name: 'Prison wing'
							}
						}
					],
					characterGroups: []
				},
				{
					model: 'MATERIAL',
					uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
					name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
					subtitle: 'Communism, the Mujahideen and the Taliban subtitle',
					format: 'sub-collection of plays',
					year: 2009,
					writingCredits: [],
					originalVersionMaterial: null,
					subMaterials: [
						{
							model: 'MATERIAL',
							uuid: BLACK_TULIPS_MATERIAL_UUID,
							name: 'Black Tulips',
							subtitle: 'Black Tulips subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: DAVID_EDGAR_PERSON_UUID,
											name: 'David Edgar'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						},
						{
							model: 'MATERIAL',
							uuid: BLOOD_AND_GIFTS_MATERIAL_UUID,
							name: 'Blood and Gifts',
							subtitle: 'Blood and Gifts subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: J_T_ROGERS_PERSON_UUID,
											name: 'J T Rogers'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						},
						{
							model: 'MATERIAL',
							uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
							name: 'Miniskirts of Kabul',
							subtitle: 'Miniskirts of Kabul subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: FERDINAND_FOO_PERSON_UUID,
											name: 'Ferdinand Foo'
										},
										{
											model: 'COMPANY',
											uuid: FICTIONEERS_LTD_COMPANY_UUID,
											name: 'Fictioneers Ltd'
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
										uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
										name: '1842'
									},
									place: {
										model: 'PLACE',
										uuid: KABUL_PLACE_UUID,
										name: 'Kabul'
									},
									locale: {
										model: 'LOCALE',
										uuid: PRISON_CELL_LOCALE_UUID,
										name: 'Prison cell'
									}
								}
							],
							characterGroups: [
								{
									model: 'CHARACTER_GROUP',
									name: null,
									position: null,
									characters: [
										{
											model: 'CHARACTER',
											uuid: BAR_CHARACTER_UUID,
											name: 'Bar',
											qualifier: null
										}
									]
								}
							]
						}
					],
					settings: [],
					characterGroups: []
				},
				{
					model: 'MATERIAL',
					uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
					name: 'Part Three — Enduring Freedom (1996-2009)',
					subtitle: 'Enduring Freedom subtitle',
					format: 'sub-collection of plays',
					year: 2009,
					writingCredits: [],
					originalVersionMaterial: null,
					subMaterials: [
						{
							model: 'MATERIAL',
							uuid: HONEY_MATERIAL_UUID,
							name: 'Honey',
							subtitle: 'Honey subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: BEN_OCKRENT_PERSON_UUID,
											name: 'Ben Ockrent'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						},
						{
							model: 'MATERIAL',
							uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
							name: 'The Night Is Darkest Before the Dawn',
							subtitle: 'The Night Is Darkest Before the Dawn subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: FERDINAND_FOO_PERSON_UUID,
											name: 'Ferdinand Foo'
										},
										{
											model: 'COMPANY',
											uuid: FICTIONEERS_LTD_COMPANY_UUID,
											name: 'Fictioneers Ltd'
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
										uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
										name: '1842'
									},
									place: {
										model: 'PLACE',
										uuid: KABUL_PLACE_UUID,
										name: 'Kabul'
									},
									locale: {
										model: 'LOCALE',
										uuid: PRISON_CELL_LOCALE_UUID,
										name: 'Prison cell'
									}
								}
							],
							characterGroups: [
								{
									model: 'CHARACTER_GROUP',
									name: null,
									position: null,
									characters: [
										{
											model: 'CHARACTER',
											uuid: BAR_CHARACTER_UUID,
											name: 'Bar',
											qualifier: null
										}
									]
								}
							]
						},
						{
							model: 'MATERIAL',
							uuid: ON_THE_SIDE_OF_THE_ANGELS_MATERIAL_UUID,
							name: 'On the Side of the Angels',
							subtitle: 'On the Side of the Angels subtitle',
							format: 'play',
							year: 2009,
							writingCredits: [
								{
									model: 'WRITING_CREDIT',
									name: 'by',
									entities: [
										{
											model: 'PERSON',
											uuid: RICHARD_BEAN_PERSON_UUID,
											name: 'Richard Bean'
										}
									]
								}
							],
							originalVersionMaterial: null,
							settings: [],
							characterGroups: []
						}
					],
					settings: [],
					characterGroups: []
				}
			];

			const { subMaterials } = theGreatGameAfghanistanMaterial.body;

			assert.deepEqual(subMaterials, expectedSubMaterials);
		});
	});

	describe('Part One — Invasions and Independence (1842-1930) (material with sur-material and sub-materials)', () => {
		it('includes The Great Game: Afghanistan as its sur-material', () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
				name: 'The Great Game: Afghanistan',
				subtitle: 'Distrust, Diplomatic Intrigue, and Regional Wars',
				format: 'collection of plays',
				year: 2009,
				writingCredits: [],
				originalVersionMaterial: null,
				surMaterial: null,
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: NINETEENTH_CENTURY_TIME_UUID,
							name: '19th century'
						},
						place: {
							model: 'PLACE',
							uuid: CENTRAL_ASIA_PLACE_UUID,
							name: 'Central Asia'
						},
						locale: {
							model: 'LOCALE',
							uuid: PRISON_LOCALE_UUID,
							name: 'Prison'
						}
					}
				],
				characterGroups: []
			};

			const { surMaterial } = partOneInvasionsAndIndependenceMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});

		it('includes its sub-materials', () => {
			const expectedSubMaterials = [
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					subtitle: 'Bugles at the Gates of Jalalabad subtitle',
					format: 'play',
					year: 2009,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					originalVersionMaterial: null,
					subMaterials: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					],
					characterGroups: [
						{
							model: 'CHARACTER_GROUP',
							name: null,
							position: null,
							characters: [
								{
									model: 'CHARACTER',
									uuid: BAR_CHARACTER_UUID,
									name: 'Bar',
									qualifier: null
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: DURANDS_LINE_MATERIAL_UUID,
					name: "Durand's Line",
					subtitle: "Durand's Line subtitle",
					format: 'play',
					year: 2009,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: RON_HUTCHINSON_PERSON_UUID,
									name: 'Ron Hutchinson'
								}
							]
						}
					],
					originalVersionMaterial: null,
					subMaterials: [],
					settings: [],
					characterGroups: []
				},
				{
					model: 'MATERIAL',
					uuid: CAMPAIGN_MATERIAL_UUID,
					name: 'Campaign',
					subtitle: 'Campaign subtitle',
					format: 'play',
					year: 2009,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AMIT_GUPTA_PERSON_UUID,
									name: 'Amit Gupta'
								}
							]
						}
					],
					originalVersionMaterial: null,
					subMaterials: [],
					settings: [],
					characterGroups: []
				}
			];

			const { subMaterials } = partOneInvasionsAndIndependenceMaterial.body;

			assert.deepEqual(subMaterials, expectedSubMaterials);
		});
	});

	describe('Bugles at the Gates of Jalalabad (material with sur-sur-material)', () => {
		it('includes Part One — Invasions and Independence (1842-1930) as its sur-material and The Great Game: Afghanistan as its sur-sur-material', () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
				name: 'Part One — Invasions and Independence (1842-1930)',
				subtitle: 'Invasions and Independence subtitle',
				format: 'sub-collection of plays',
				year: 2009,
				writingCredits: [],
				originalVersionMaterial: null,
				surMaterial: {
					model: 'MATERIAL',
					uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
					name: 'The Great Game: Afghanistan',
					subtitle: 'Distrust, Diplomatic Intrigue, and Regional Wars',
					format: 'collection of plays',
					year: 2009,
					writingCredits: [],
					originalVersionMaterial: null,
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEENTH_CENTURY_TIME_UUID,
								name: '19th century'
							},
							place: {
								model: 'PLACE',
								uuid: CENTRAL_ASIA_PLACE_UUID,
								name: 'Central Asia'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_LOCALE_UUID,
								name: 'Prison'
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
							uuid: EIGHTEEN_FORTIES_TIME_UUID,
							name: '1840s'
						},
						place: {
							model: 'PLACE',
							uuid: AFGHANISTAN_PLACE_UUID,
							name: 'Afghanistan'
						},
						locale: {
							model: 'LOCALE',
							uuid: PRISON_WING_LOCALE_UUID,
							name: 'Prison wing'
						}
					}
				],
				characterGroups: []
			};

			const { surMaterial } = buglesAtTheGatesOfJalalabadMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});
	});

	describe('19th century (time)', () => {
		it('includes materials for which it and its contained sub-times were a setting, including the sur-material and sur-sur-material where applicable', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
					name: 'Part One — Invasions and Independence (1842-1930)',
					format: 'sub-collection of plays',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
						name: 'The Great Game: Afghanistan',
						surMaterial: null
					},
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTIES_TIME_UUID,
								name: '1840s'
							},
							place: {
								model: 'PLACE',
								uuid: AFGHANISTAN_PLACE_UUID,
								name: 'Afghanistan'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_WING_LOCALE_UUID,
								name: 'Prison wing'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
					name: 'The Great Game: Afghanistan',
					format: 'collection of plays',
					year: 2009,
					surMaterial: null,
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEENTH_CENTURY_TIME_UUID,
								name: '19th century'
							},
							place: {
								model: 'PLACE',
								uuid: CENTRAL_ASIA_PLACE_UUID,
								name: 'Central Asia'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_LOCALE_UUID,
								name: 'Prison'
							}
						}
					]
				}
			];

			const { materials } = nineteenthCenturyTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "1840s (time)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats.test.js.

	describe('1842 (time)', () => {
		it('includes materials for which it was a setting, including the sur-material and sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				}
			];

			const { materials } = eighteenFortyTwoTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Central Asia (place)', () => {
		it('includes materials for which it and its contained sub-places were a setting, including the sur-material and (where applicable) sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
					name: 'Part One — Invasions and Independence (1842-1930)',
					format: 'sub-collection of plays',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
						name: 'The Great Game: Afghanistan',
						surMaterial: null
					},
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTIES_TIME_UUID,
								name: '1840s'
							},
							place: {
								model: 'PLACE',
								uuid: AFGHANISTAN_PLACE_UUID,
								name: 'Afghanistan'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_WING_LOCALE_UUID,
								name: 'Prison wing'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
					name: 'The Great Game: Afghanistan',
					format: 'collection of plays',
					year: 2009,
					surMaterial: null,
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEENTH_CENTURY_TIME_UUID,
								name: '19th century'
							},
							place: {
								model: 'PLACE',
								uuid: CENTRAL_ASIA_PLACE_UUID,
								name: 'Central Asia'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_LOCALE_UUID,
								name: 'Prison'
							}
						}
					]
				}
			];

			const { materials } = centralAsiaPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "Afghanistan (place)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats.test.js.

	describe('Kabul (place)', () => {
		it('includes materials for which it was a setting, including the sur-material and sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				}
			];

			const { materials } = kabulPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Prison (locale)', () => {
		it('includes materials for which it and its contained sub-locales were a setting, including the sur-material and (where applicable) sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
					name: 'Part One — Invasions and Independence (1842-1930)',
					format: 'sub-collection of plays',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
						name: 'The Great Game: Afghanistan',
						surMaterial: null
					},
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTIES_TIME_UUID,
								name: '1840s'
							},
							place: {
								model: 'PLACE',
								uuid: AFGHANISTAN_PLACE_UUID,
								name: 'Afghanistan'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_WING_LOCALE_UUID,
								name: 'Prison wing'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
					name: 'The Great Game: Afghanistan',
					format: 'collection of plays',
					year: 2009,
					surMaterial: null,
					writingCredits: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: NINETEENTH_CENTURY_TIME_UUID,
								name: '19th century'
							},
							place: {
								model: 'PLACE',
								uuid: CENTRAL_ASIA_PLACE_UUID,
								name: 'Central Asia'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_LOCALE_UUID,
								name: 'Prison'
							}
						}
					]
				}
			];

			const { materials } = prisonLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	// Note: A test for "Prison wing (locale)" which might appear here is unnecessary
	// because the use cases it would test are already covered by the tests in
	// mat-with-sub-mats.test.js.

	describe('Prison cell (locale)', () => {
		it('includes materials for which it was a setting, including the sur-material and sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_FORTY_TWO_TIME_UUID,
								name: '1842'
							},
							place: {
								model: 'PLACE',
								uuid: KABUL_PLACE_UUID,
								name: 'Kabul'
							},
							locale: {
								model: 'LOCALE',
								uuid: PRISON_CELL_LOCALE_UUID,
								name: 'Prison cell'
							}
						}
					]
				}
			];

			const { materials } = prisonCellLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Bar (character)', () => {
		it('includes materials in which character was depicted, including the sur-material and sur-sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					depictions: []
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					depictions: []
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = barCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('The Great Game: Afghanistan at Tricycle Theatre (production)', () => {
		it('includes the material (but with no sur-material as does not apply)', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
				name: 'The Great Game: Afghanistan',
				format: 'collection of plays',
				year: 2009,
				surMaterial: null,
				writingCredits: []
			};

			const { material } = theGreatGameAfghanistanTricycleProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('Part One — Invasions and Independence (1842-1930) at Tricycle Theatre (production)', () => {
		it('includes the material and its sur-material', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
				name: 'Part One — Invasions and Independence (1842-1930)',
				format: 'sub-collection of plays',
				year: 2009,
				surMaterial: {
					model: 'MATERIAL',
					uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
					name: 'The Great Game: Afghanistan',
					surMaterial: null
				},
				writingCredits: []
			};

			const { material } = partOneInvasionsAndIndependenceTricycleProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('Bugles at the Gates of Jalalabad at Tricycle Theatre (production)', () => {
		it('includes the material and its sur-material and sur-sur-material', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
				name: 'Bugles at the Gates of Jalalabad',
				format: 'play',
				year: 2009,
				surMaterial: {
					model: 'MATERIAL',
					uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
					name: 'Part One — Invasions and Independence (1842-1930)',
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
						name: 'The Great Game: Afghanistan'
					}
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: FERDINAND_FOO_PERSON_UUID,
								name: 'Ferdinand Foo'
							},
							{
								model: 'COMPANY',
								uuid: FICTIONEERS_LTD_COMPANY_UUID,
								name: 'Fictioneers Ltd'
							}
						]
					}
				]
			};

			const { material } = buglesAtTheGateOfJalalabadTricycleProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('Ferdinand Foo (person)', () => {
		it('includes materials with corresponding sur-material and sur-sur-materials; will exclude sur-materials and sur-sur-materials when included via sub-material or sub-sub-material associations', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				}
			];

			const { materials } = ferdinandFooPerson.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Fictioneers Ltd (company)', () => {
		it('includes materials with corresponding sur-material and sur-sur-materials; will exclude sur-materials and sur-sur-materials when included via sub-material or sub-sub-material associations', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				}
			];

			const { materials } = fictioneersLtdCompany.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('materials list', () => {
		it('includes materials with corresponding sur-material and sur-sur-materials; will exclude sur-materials and sur-sur-materials as these will be included via sub-material and sub-sub-material associations', async () => {
			const response = await request(app).get('/materials');

			const expectedResponseBody = [
				{
					model: 'MATERIAL',
					uuid: ON_THE_SIDE_OF_THE_ANGELS_MATERIAL_UUID,
					name: 'On the Side of the Angels',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: RICHARD_BEAN_PERSON_UUID,
									name: 'Richard Bean'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_NIGHT_IS_DARKEST_BEFORE_THE_DAWN_MATERIAL_UUID,
					name: 'The Night Is Darkest Before the Dawn',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: HONEY_MATERIAL_UUID,
					name: 'Honey',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_THREE_ENDURING_FREEDOM_1996_2009_MATERIAL_UUID,
						name: 'Part Three — Enduring Freedom (1996-2009)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: BEN_OCKRENT_PERSON_UUID,
									name: 'Ben Ockrent'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: MINISKIRTS_OF_KABUL_MATERIAL_UUID,
					name: 'Miniskirts of Kabul',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BLOOD_AND_GIFTS_MATERIAL_UUID,
					name: 'Blood and Gifts',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: J_T_ROGERS_PERSON_UUID,
									name: 'J T Rogers'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BLACK_TULIPS_MATERIAL_UUID,
					name: 'Black Tulips',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_TWO_COMMUNISM_THE_MUJAHIDEEN_AND_THE_TALIBAN_1979_1996_MATERIAL_UUID,
						name: 'Part Two — Communism, the Mujahideen and the Taliban (1979-1996)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: DAVID_EDGAR_PERSON_UUID,
									name: 'David Edgar'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: CAMPAIGN_MATERIAL_UUID,
					name: 'Campaign',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AMIT_GUPTA_PERSON_UUID,
									name: 'Amit Gupta'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: DURANDS_LINE_MATERIAL_UUID,
					name: "Durand's Line",
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: RON_HUTCHINSON_PERSON_UUID,
									name: 'Ron Hutchinson'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: BUGLES_AT_THE_GATES_OF_JALALABAD_MATERIAL_UUID,
					name: 'Bugles at the Gates of Jalalabad',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: PART_ONE_INVASIONS_AND_INDEPENDENCE_1842_1930_MATERIAL_UUID,
						name: 'Part One — Invasions and Independence (1842-1930)',
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_GREAT_GAME_AFGHANISTAN_MATERIAL_UUID,
							name: 'The Great Game: Afghanistan'
						}
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: FERDINAND_FOO_PERSON_UUID,
									name: 'Ferdinand Foo'
								},
								{
									model: 'COMPANY',
									uuid: FICTIONEERS_LTD_COMPANY_UUID,
									name: 'Fictioneers Ltd'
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
