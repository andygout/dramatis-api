import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import request from '../test-helpers/model-interaction-request.js';
import { purgeDatabase } from '../test-helpers/neo4j/index.js';

const EIGHTEEN_THIRTIES_TIME_UUID = '1830S_TIME_UUID';
const EIGHTEEN_THIRTY_THREE_TIME_UUID = '1833_TIME_UUID';
const RUSSIA_PLACE_UUID = 'RUSSIA_PLACE_UUID';
const MOSCOW_PLACE_UUID = 'MOSCOW_PLACE_UUID';
const VOYAGE_MATERIAL_UUID = 'VOYAGE_MATERIAL_UUID';
const TOM_STOPPARD_PERSON_UUID = 'TOM_STOPPARD_PERSON_UUID';
const THE_STRÄUSSLER_GROUP_COMPANY_UUID = 'THE_STRAUSSLER_GROUP_COMPANY_UUID';
const COUNTRY_HOUSE_LOCALE_UUID = 'COUNTRY_HOUSE_LOCALE_UUID';
const ALEXANDER_HERZEN_CHARACTER_UUID = 'ALEXANDER_HERZEN_CHARACTER_UUID';
const SHIPWRECK_MATERIAL_UUID = 'SHIPWRECK_MATERIAL_UUID';
const SALVAGE_MATERIAL_UUID = 'SALVAGE_MATERIAL_UUID';
const THE_COAST_OF_UTOPIA_MATERIAL_UUID = 'THE_COAST_OF_UTOPIA_MATERIAL_UUID';
const COUNTRY_ESTATE_LOCALE_UUID = 'COUNTRY_ESTATE_LOCALE_UUID';
const IVAN_TURGENEV_CHARACTER_UUID = 'IVAN_TURGENEV_CHARACTER_UUID';
const VOYAGE_OLIVIER_PRODUCTION_UUID = 'VOYAGE_PRODUCTION_UUID';
const THE_COAST_OF_UTOPIA_OLIVIER_PRODUCTION_UUID = 'THE_COAST_OF_UTOPIA_PRODUCTION_UUID';
const GARPLY_MATERIAL_UUID = 'GARPLY_MATERIAL_UUID';
const CONOR_CORGE_PERSON_UUID = 'CONOR_CORGE_PERSON_UUID';
const SCRIBES_LTD_COMPANY_UUID = 'SCRIBES_LTD_COMPANY_UUID';
const SUB_GARPLY_WYNDHAMS_PRODUCTION_UUID = 'SUB_GARPLY_PRODUCTION_UUID';
const WYNDHAMS_THEATRE_VENUE_UUID = 'WYNDHAMS_THEATRE_VENUE_UUID';
const SUR_GARPLY_WYNDHAMS_PRODUCTION_UUID = 'SUR_GARPLY_PRODUCTION_UUID';

let theCoastOfUtopiaMaterial;
let voyageMaterial;
let eighteenThirtiesTime;
let eighteenThirtyThreeTime;
let russiaPlace;
let moscowPlace;
let countryEstateLocale;
let countryHouseLocale;
let alexanderHerzenCharacter;
let ivanTurgunevCharacter;
let theCoastOfUtopiaOlivierProduction;
let voyageOlivierProduction;
let tomStoppardPerson;
let theSträusslerGroupCompany;
let garplyMaterial;
let conorCorgePerson;
let scribesLtdCompany;

describe('Material with sub-materials', () => {
	before(async () => {
		stubUuidToCountMapClient.clear();

		await purgeDatabase();

		await request(app).post('/times').send({
			name: '1830s',
			fromDate: '1830-01-01',
			toDate: '1839-12-31'
		});

		await request(app).post('/times').send({
			name: '1833',
			fromDate: '1833-01-01',
			toDate: '1833-12-31'
		});

		await request(app).post('/places').send({
			name: 'Russia'
		});

		await request(app)
			.post('/places')
			.send({
				name: 'Moscow',
				surPlace: {
					name: 'Russia'
				}
			});

		await request(app).post('/locales').send({
			name: 'Country estate'
		});

		await request(app)
			.post('/locales')
			.send({
				name: 'Country house',
				surLocale: {
					name: 'Country estate'
				}
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Voyage',
				subtitle: 'In the Thrall of German Idealistic Philosophy',
				format: 'play',
				year: '2002',
				writingCredits: [
					{
						entities: [
							{
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								name: 'The Sträussler Group'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1833'
						},
						place: {
							name: 'Moscow'
						},
						locale: {
							name: 'Country house'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Alexander Herzen'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Shipwreck',
				subtitle: 'In the Year of European Revolution',
				format: 'play',
				year: '2002',
				writingCredits: [
					{
						entities: [
							{
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								name: 'The Sträussler Group'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1833'
						},
						place: {
							name: 'Moscow'
						},
						locale: {
							name: 'Country house'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Alexander Herzen'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Salvage',
				subtitle: 'The Emancipation of the Serfs',
				format: 'play',
				year: '2002',
				writingCredits: [
					{
						entities: [
							{
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								name: 'The Sträussler Group'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1833'
						},
						place: {
							name: 'Moscow'
						},
						locale: {
							name: 'Country house'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Alexander Herzen'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Coast of Utopia',
				subtitle: 'Romantics and Revolutionaries in an Age of Emperors',
				format: 'trilogy of plays',
				year: '2002',
				writingCredits: [
					{
						entities: [
							{
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								name: 'The Sträussler Group'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Voyage'
					},
					{
						name: 'Shipwreck'
					},
					{
						name: 'Salvage'
					}
				],
				settings: [
					{
						time: {
							name: '1830s'
						},
						place: {
							name: 'Russia'
						},
						locale: {
							name: 'Country estate'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Ivan Turgenev'
							}
						]
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Voyage',
				startDate: '2002-06-27',
				pressDate: '2002-08-03',
				endDate: '2002-11-23',
				material: {
					name: 'Voyage'
				},
				venue: {
					name: 'Olivier Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'The Coast of Utopia',
				startDate: '2002-06-27',
				pressDate: '2002-08-03',
				endDate: '2002-11-23',
				material: {
					name: 'The Coast of Utopia'
				},
				venue: {
					name: 'Olivier Theatre'
				},
				subProductions: [
					{
						uuid: VOYAGE_OLIVIER_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Garply',
				format: 'play',
				year: '2019',
				writingCredits: [
					{
						entities: [
							{
								name: 'Conor Corge'
							},
							{
								model: 'COMPANY',
								name: 'Scribes Ltd'
							}
						]
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sub-Garply',
				startDate: '2007-11-01',
				endDate: '2007-11-30',
				material: {
					name: 'Garply'
				},
				venue: {
					name: "Wyndham's Theatre"
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sur-Garply',
				startDate: '2007-11-01',
				endDate: '2007-11-30',
				material: {
					name: 'Garply'
				},
				venue: {
					name: "Wyndham's Theatre"
				},
				subProductions: [
					{
						uuid: SUB_GARPLY_WYNDHAMS_PRODUCTION_UUID
					}
				]
			});

		theCoastOfUtopiaMaterial = await request(app).get(`/materials/${THE_COAST_OF_UTOPIA_MATERIAL_UUID}`);

		voyageMaterial = await request(app).get(`/materials/${VOYAGE_MATERIAL_UUID}`);

		eighteenThirtiesTime = await request(app).get(`/times/${EIGHTEEN_THIRTIES_TIME_UUID}`);

		eighteenThirtyThreeTime = await request(app).get(`/times/${EIGHTEEN_THIRTY_THREE_TIME_UUID}`);

		russiaPlace = await request(app).get(`/places/${RUSSIA_PLACE_UUID}`);

		moscowPlace = await request(app).get(`/places/${MOSCOW_PLACE_UUID}`);

		countryEstateLocale = await request(app).get(`/locales/${COUNTRY_ESTATE_LOCALE_UUID}`);

		countryHouseLocale = await request(app).get(`/locales/${COUNTRY_HOUSE_LOCALE_UUID}`);

		alexanderHerzenCharacter = await request(app).get(`/characters/${ALEXANDER_HERZEN_CHARACTER_UUID}`);

		ivanTurgunevCharacter = await request(app).get(`/characters/${IVAN_TURGENEV_CHARACTER_UUID}`);

		theCoastOfUtopiaOlivierProduction = await request(app).get(
			`/productions/${THE_COAST_OF_UTOPIA_OLIVIER_PRODUCTION_UUID}`
		);

		voyageOlivierProduction = await request(app).get(`/productions/${VOYAGE_OLIVIER_PRODUCTION_UUID}`);

		tomStoppardPerson = await request(app).get(`/people/${TOM_STOPPARD_PERSON_UUID}`);

		theSträusslerGroupCompany = await request(app).get(`/companies/${THE_STRÄUSSLER_GROUP_COMPANY_UUID}`);

		garplyMaterial = await request(app).get(`/materials/${GARPLY_MATERIAL_UUID}`);

		conorCorgePerson = await request(app).get(`/people/${CONOR_CORGE_PERSON_UUID}`);

		scribesLtdCompany = await request(app).get(`/companies/${SCRIBES_LTD_COMPANY_UUID}`);
	});

	describe('The Coast of Utopia (material with sub-materials)', () => {
		it('includes its sub-materials', () => {
			const expectedSubMaterials = [
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					subtitle: 'In the Thrall of German Idealistic Philosophy',
					format: 'play',
					year: 2002,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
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
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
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
									uuid: ALEXANDER_HERZEN_CHARACTER_UUID,
									name: 'Alexander Herzen',
									qualifier: null
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					subtitle: 'In the Year of European Revolution',
					format: 'play',
					year: 2002,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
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
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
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
									uuid: ALEXANDER_HERZEN_CHARACTER_UUID,
									name: 'Alexander Herzen',
									qualifier: null
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					subtitle: 'The Emancipation of the Serfs',
					format: 'play',
					year: 2002,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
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
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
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
									uuid: ALEXANDER_HERZEN_CHARACTER_UUID,
									name: 'Alexander Herzen',
									qualifier: null
								}
							]
						}
					]
				}
			];

			const { subMaterials } = theCoastOfUtopiaMaterial.body;

			assert.deepEqual(subMaterials, expectedSubMaterials);
		});
	});

	describe('Voyage (material with sur-material)', () => {
		it('includes The Coast of Utopia as its sur-material', () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
				name: 'The Coast of Utopia',
				subtitle: 'Romantics and Revolutionaries in an Age of Emperors',
				format: 'trilogy of plays',
				year: 2002,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: TOM_STOPPARD_PERSON_UUID,
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
								name: 'The Sträussler Group'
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
							uuid: EIGHTEEN_THIRTIES_TIME_UUID,
							name: '1830s'
						},
						place: {
							model: 'PLACE',
							uuid: RUSSIA_PLACE_UUID,
							name: 'Russia'
						},
						locale: {
							model: 'LOCALE',
							uuid: COUNTRY_ESTATE_LOCALE_UUID,
							name: 'Country estate'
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
								uuid: IVAN_TURGENEV_CHARACTER_UUID,
								name: 'Ivan Turgenev',
								qualifier: null
							}
						]
					}
				]
			};

			const { surMaterial } = voyageMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});
	});

	describe('1830s (time)', () => {
		it('includes materials for which it and its contained sub-times were a setting, including the sur-material where applicable', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
					name: 'The Coast of Utopia',
					format: 'trilogy of plays',
					year: 2002,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTIES_TIME_UUID,
								name: '1830s'
							},
							place: {
								model: 'PLACE',
								uuid: RUSSIA_PLACE_UUID,
								name: 'Russia'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_ESTATE_LOCALE_UUID,
								name: 'Country estate'
							}
						}
					]
				}
			];

			const { materials } = eighteenThirtiesTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('1833 (time)', () => {
		it('includes materials for which it was a setting, including the sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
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

			const { materials } = eighteenThirtyThreeTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Russia (place)', () => {
		it('includes materials for which it and its contained sub-places were a setting, including the sur-material where applicable', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
					name: 'The Coast of Utopia',
					format: 'trilogy of plays',
					year: 2002,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTIES_TIME_UUID,
								name: '1830s'
							},
							place: {
								model: 'PLACE',
								uuid: RUSSIA_PLACE_UUID,
								name: 'Russia'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_ESTATE_LOCALE_UUID,
								name: 'Country estate'
							}
						}
					]
				}
			];

			const { materials } = russiaPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Moscow (place)', () => {
		it('includes materials for which it was a setting, including the sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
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

			const { materials } = moscowPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Country estate (locale)', () => {
		it('includes materials for which it and its contained sub-locales were a setting, including the sur-material where applicable', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
					name: 'The Coast of Utopia',
					format: 'trilogy of plays',
					year: 2002,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTIES_TIME_UUID,
								name: '1830s'
							},
							place: {
								model: 'PLACE',
								uuid: RUSSIA_PLACE_UUID,
								name: 'Russia'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_ESTATE_LOCALE_UUID,
								name: 'Country estate'
							}
						}
					]
				}
			];

			const { materials } = countryEstateLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Country house (locale)', () => {
		it('includes materials for which it was a setting, including the sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
							},
							locale: {
								model: 'LOCALE',
								uuid: COUNTRY_HOUSE_LOCALE_UUID,
								name: 'Country house'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: EIGHTEEN_THIRTY_THREE_TIME_UUID,
								name: '1833'
							},
							place: {
								model: 'PLACE',
								uuid: MOSCOW_PLACE_UUID,
								name: 'Moscow'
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

	describe('Alexander Herzen (character)', () => {
		it('includes materials in which character was depicted, including the sur-material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					depictions: []
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					depictions: []
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = alexanderHerzenCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Ivan Turgenev (character)', () => {
		it('includes materials in which character was depicted, but with no sur-material as does not apply', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
					name: 'The Coast of Utopia',
					format: 'trilogy of plays',
					year: 2002,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = ivanTurgunevCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('The Coast of Utopia at Olivier Theatre (production)', () => {
		it('includes the material (but with no sur-material as does not apply)', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
				name: 'The Coast of Utopia',
				format: 'trilogy of plays',
				year: 2002,
				surMaterial: null,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: TOM_STOPPARD_PERSON_UUID,
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
								name: 'The Sträussler Group'
							}
						]
					}
				]
			};

			const { material } = theCoastOfUtopiaOlivierProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('Voyage at Olivier Theatre (production)', () => {
		it('includes the material and its sur-material', () => {
			const expectedMaterial = {
				model: 'MATERIAL',
				uuid: VOYAGE_MATERIAL_UUID,
				name: 'Voyage',
				format: 'play',
				year: 2002,
				surMaterial: {
					model: 'MATERIAL',
					uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
					name: 'The Coast of Utopia',
					surMaterial: null
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: TOM_STOPPARD_PERSON_UUID,
								name: 'Tom Stoppard'
							},
							{
								model: 'COMPANY',
								uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
								name: 'The Sträussler Group'
							}
						]
					}
				]
			};

			const { material } = voyageOlivierProduction.body;

			assert.deepEqual(material, expectedMaterial);
		});
	});

	describe('Tom Stoppard (person)', () => {
		it('includes materials with corresponding sur-material; will exclude sur-materials when included via sub-material association', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				}
			];

			const { materials } = tomStoppardPerson.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('The Sträussler Group (company)', () => {
		it('includes materials with corresponding sur-material; will exclude sur-materials when included via sub-material association', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				}
			];

			const { materials } = theSträusslerGroupCompany.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Garply (material): single material is attached to multiple tiers of a production', () => {
		it('includes productions of materials that used it as source material, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_GARPLY_WYNDHAMS_PRODUCTION_UUID,
					name: 'Sub-Garply',
					startDate: '2007-11-01',
					endDate: '2007-11-30',
					venue: {
						model: 'VENUE',
						uuid: WYNDHAMS_THEATRE_VENUE_UUID,
						name: "Wyndham's Theatre",
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_GARPLY_WYNDHAMS_PRODUCTION_UUID,
						name: 'Sur-Garply',
						surProduction: null
					}
				}
			];

			const { productions } = garplyMaterial.body;

			assert.deepEqual(productions, expectedProductions);
		});
	});

	describe('Conor Corge (person): single instance of their work is attached to multiple tiers of a production', () => {
		it('includes materials, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_GARPLY_WYNDHAMS_PRODUCTION_UUID,
					name: 'Sub-Garply',
					startDate: '2007-11-01',
					endDate: '2007-11-30',
					venue: {
						model: 'VENUE',
						uuid: WYNDHAMS_THEATRE_VENUE_UUID,
						name: "Wyndham's Theatre",
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_GARPLY_WYNDHAMS_PRODUCTION_UUID,
						name: 'Sur-Garply',
						surProduction: null
					}
				}
			];

			const { materialProductions } = conorCorgePerson.body;

			assert.deepEqual(materialProductions, expectedMaterialProductions);
		});
	});

	describe('Scribes Ltd (company): single instance of their work is attached to multiple tiers of a production', () => {
		it('includes materials, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_GARPLY_WYNDHAMS_PRODUCTION_UUID,
					name: 'Sub-Garply',
					startDate: '2007-11-01',
					endDate: '2007-11-30',
					venue: {
						model: 'VENUE',
						uuid: WYNDHAMS_THEATRE_VENUE_UUID,
						name: "Wyndham's Theatre",
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_GARPLY_WYNDHAMS_PRODUCTION_UUID,
						name: 'Sur-Garply',
						surProduction: null
					}
				}
			];

			const { materialProductions } = scribesLtdCompany.body;

			assert.deepEqual(materialProductions, expectedMaterialProductions);
		});
	});

	describe('materials list', () => {
		it('includes materials and, where applicable, corresponding sur-material; will exclude sur-materials as these will be included via sub-material association', async () => {
			const response = await request(app).get('/materials');

			const expectedResponseBody = [
				{
					model: 'MATERIAL',
					uuid: GARPLY_MATERIAL_UUID,
					name: 'Garply',
					format: 'play',
					year: 2019,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: CONOR_CORGE_PERSON_UUID,
									name: 'Conor Corge'
								},
								{
									model: 'COMPANY',
									uuid: SCRIBES_LTD_COMPANY_UUID,
									name: 'Scribes Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SALVAGE_MATERIAL_UUID,
					name: 'Salvage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SHIPWRECK_MATERIAL_UUID,
					name: 'Shipwreck',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: VOYAGE_MATERIAL_UUID,
					name: 'Voyage',
					format: 'play',
					year: 2002,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_COAST_OF_UTOPIA_MATERIAL_UUID,
						name: 'The Coast of Utopia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: TOM_STOPPARD_PERSON_UUID,
									name: 'Tom Stoppard'
								},
								{
									model: 'COMPANY',
									uuid: THE_STRÄUSSLER_GROUP_COMPANY_UUID,
									name: 'The Sträussler Group'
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
