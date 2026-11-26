import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';

import app from '../../src/app.js';
import { stubUuidToCountMapClient } from '../test-helpers/index.js';
import request from '../test-helpers/model-interaction-request.js';
import { purgeDatabase } from '../test-helpers/neo4j/index.js';

const TWELFTH_CENTURY_BCE_TIME_UUID = '12TH_CENTURY_BCE_TIME_UUID';
const TWELVE_HUNDRED_BCE_TIME_UUID = '1200_BCE_TIME_UUID';
const PELOPONNESE_PLACE_UUID = 'PELOPONNESE_PLACE_UUID';
const ARGOS_PLACE_UUID = 'ARGOS_PLACE_UUID';
const TRAFALGAR_STUDIOS_VENUE_UUID = 'TRAFALGAR_STUDIOS_VENUE_UUID';
const STUDIO_1_VENUE_UUID = 'STUDIO_1_VENUE_UUID';
const AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID = 'AGAMEMNON_MATERIAL_1_UUID';
const AESCHYLUS_PERSON_UUID = 'AESCHYLUS_PERSON_UUID';
const THE_FATHERS_OF_TRAGEDY_COMPANY_UUID = 'THE_FATHERS_OF_TRAGEDY_COMPANY_UUID';
const THRONE_ROOM_LOCALE_UUID = 'THRONE_ROOM_LOCALE_UUID';
const CLYTEMNESTRA_CHARACTER_UUID = 'CLYTEMNESTRA_CHARACTER_UUID';
const THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID = 'THE_ORESTEIA_MATERIAL_1_UUID';
const ROYAL_PALACE_LOCALE_UUID = 'ROYAL_PALACE_LOCALE_UUID';
const AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID = 'AGAMEMNON_MATERIAL_2_UUID';
const ROBERT_ICKE_PERSON_UUID = 'ROBERT_ICKE_PERSON_UUID';
const THE_GREAT_HOPE_COMPANY_UUID = 'THE_GREAT_HOPE_COMPANY_COMPANY_UUID';
const THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID = 'THE_ORESTEIA_MATERIAL_2_UUID';
const AGAMEMNON_ALMEIDA_PRODUCTION_UUID = 'AGAMEMNON_PRODUCTION_UUID';
const ALMEIDA_THEATRE_VENUE_UUID = 'ALMEIDA_THEATRE_VENUE_UUID';
const ORESTEIA_ALMEIDA_PRODUCTION_UUID = 'ORESTEIA_PRODUCTION_UUID';
const AGAMEMNON_TRAFALGAR_STUDIOS_PRODUCTION_UUID = 'AGAMEMNON_PRODUCTION_2_UUID';
const ORESTEIA_TRAFALGAR_STUDIOS_PRODUCTION_UUID = 'ORESTEIA_PRODUCTION_2_UUID';
const UR_PLUGH_ORIGINAL_VERSION_MATERIAL_UUID = 'UR_PLUGH_MATERIAL_UUID';
const FRANCIS_FLOB_PERSON_UUID = 'FRANCIS_FLOB_PERSON_UUID';
const CURTAIN_UP_LTD_COMPANY_UUID = 'CURTAIN_UP_LTD_COMPANY_UUID';
const SUB_PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID = 'SUB_PLUGH_MATERIAL_UUID';
const BEATRICE_BAR_I_PERSON_UUID = 'BEATRICE_BAR_I_PERSON_UUID';
const OLD_STAGECRAFT_LTD_COMPANY_UUID = 'OLD_STAGECRAFT_LTD_COMPANY_UUID';
const SUR_PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID = 'SUR_PLUGH_MATERIAL_UUID';
const PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID = 'PLUGH_MATERIAL_UUID';
const BEATRICE_BAR_II_PERSON_UUID = 'BEATRICE_BAR_II_PERSON_UUID';
const NEW_STAGECRAFT_LTD_COMPANY_UUID = 'NEW_STAGECRAFT_LTD_COMPANY_UUID';
const SUB_PLUGH_GIELGUD_PRODUCTION_UUID = 'SUB_PLUGH_PRODUCTION_UUID';
const GIELGUD_THEATRE_VENUE_UUID = 'GIELGUD_THEATRE_VENUE_UUID';
const SUR_PLUGH_GIELGUD_PRODUCTION_UUID = 'SUR_PLUGH_PRODUCTION_UUID';

let agamemnonOriginalVersionMaterial;
let agamemnonSubsequentVersionMaterial;
let theOresteiaSubsequentVersionMaterial;
let aeschylusPerson;
let theFathersOfTragedyCompany;
let twelfthCenturyBceTime;
let twelveHundredBceTime;
let peloponnesePlace;
let argosPlace;
let throneRoomLocale;
let royalPalaceLocale;
let clytemnestraCharacter;
let urPlughOriginalVersionMaterial;
let francisFlobPerson;
let curtainUpLtdCompany;

describe('Material with sub-materials and subsequent versions thereof', () => {
	before(async () => {
		stubUuidToCountMapClient.clear();

		await purgeDatabase();

		await request(app).post('/times').send({
			name: '12th century BCE',
			fromDate: '-1200-01-01',
			toDate: '-1101-12-31'
		});

		await request(app).post('/times').send({
			name: '1200 BCE',
			fromDate: '-1200-01-01',
			toDate: '-1200-12-31'
		});

		await request(app).post('/places').send({
			name: 'Peloponnese'
		});

		await request(app)
			.post('/places')
			.send({
				name: 'Argos',
				surPlace: {
					name: 'Peloponnese'
				}
			});

		await request(app).post('/locales').send({
			name: 'Royal palace'
		});

		await request(app)
			.post('/locales')
			.send({
				name: 'Throne room',
				surLocale: {
					name: 'Royal palace'
				}
			});

		await request(app)
			.post('/venues')
			.send({
				name: 'Trafalgar Studios',
				subVenues: [
					{
						name: 'Studio 1'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Agamemnon',
				differentiator: '1',
				format: 'play',
				year: '500',
				writingCredits: [
					{
						entities: [
							{
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								name: 'The Fathers of Tragedy'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1200 BCE'
						},
						place: {
							name: 'Argos'
						},
						locale: {
							name: 'Throne room'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Clytemnestra'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Oresteia',
				differentiator: '1',
				format: 'trilogy of plays',
				year: '500',
				writingCredits: [
					{
						entities: [
							{
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								name: 'The Fathers of Tragedy'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Agamemnon',
						differentiator: '1'
					}
				],
				settings: [
					{
						time: {
							name: '12th century BCE'
						},
						place: {
							name: 'Peloponnese'
						},
						locale: {
							name: 'Royal palace'
						}
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Agamemnon',
				differentiator: '2',
				format: 'play',
				year: '2015',
				originalVersionMaterial: {
					name: 'Agamemnon',
					differentiator: '1'
				},
				writingCredits: [
					{
						entities: [
							{
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								name: 'The Fathers of Tragedy'
							}
						]
					},
					{
						name: 'adapted by',
						entities: [
							{
								name: 'Robert Icke'
							},
							{
								model: 'COMPANY',
								name: 'The Great Hope Company'
							}
						]
					}
				],
				settings: [
					{
						time: {
							name: '1200 BCE'
						},
						place: {
							name: 'Argos'
						},
						locale: {
							name: 'Throne room'
						}
					}
				],
				characterGroups: [
					{
						characters: [
							{
								name: 'Clytemnestra'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'The Oresteia',
				differentiator: '2',
				format: 'trilogy of plays',
				year: '2015',
				originalVersionMaterial: {
					name: 'The Oresteia',
					differentiator: '1'
				},
				writingCredits: [
					{
						entities: [
							{
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								name: 'The Fathers of Tragedy'
							}
						]
					},
					{
						name: 'adapted by',
						entities: [
							{
								name: 'Robert Icke'
							},
							{
								model: 'COMPANY',
								name: 'The Great Hope Company'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Agamemnon',
						differentiator: '2'
					}
				],
				settings: [
					{
						time: {
							name: '12th century BCE'
						},
						place: {
							name: 'Peloponnese'
						},
						locale: {
							name: 'Royal palace'
						}
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Agamemnon',
				startDate: '2015-05-29',
				pressDate: '2015-06-05',
				endDate: '2015-07-18',
				material: {
					name: 'Agamemnon',
					differentiator: '2'
				},
				venue: {
					name: 'Almeida Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Oresteia',
				startDate: '2015-05-29',
				pressDate: '2015-06-05',
				endDate: '2015-07-18',
				material: {
					name: 'The Oresteia',
					differentiator: '2'
				},
				venue: {
					name: 'Almeida Theatre'
				},
				subProductions: [
					{
						uuid: AGAMEMNON_ALMEIDA_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Agamemnon',
				startDate: '2015-08-22',
				pressDate: '2015-09-07',
				endDate: '2015-11-07',
				material: {
					name: 'Agamemnon',
					differentiator: '2'
				},
				venue: {
					name: 'Studio 1'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Oresteia',
				startDate: '2015-08-22',
				pressDate: '2015-09-07',
				endDate: '2015-11-07',
				material: {
					name: 'The Oresteia',
					differentiator: '2'
				},
				venue: {
					name: 'Studio 1'
				},
				subProductions: [
					{
						uuid: AGAMEMNON_TRAFALGAR_STUDIOS_PRODUCTION_UUID
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Ur-Plugh',
				format: 'play',
				year: '1899',
				writingCredits: [
					{
						entities: [
							{
								name: 'Francis Flob'
							},
							{
								model: 'COMPANY',
								name: 'Curtain Up Ltd'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Sub-Plugh',
				format: 'play',
				year: '2009',
				originalVersionMaterial: {
					name: 'Ur-Plugh'
				},
				writingCredits: [
					{
						name: 'after',
						entities: [
							{
								name: 'Francis Flob'
							},
							{
								model: 'COMPANY',
								name: 'Curtain Up Ltd'
							}
						]
					},
					{
						name: 'version by',
						entities: [
							{
								name: 'Beatrice Bar I'
							},
							{
								model: 'COMPANY',
								name: 'Old Stagecraft Ltd'
							}
						]
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Sur-Plugh',
				format: 'play',
				year: '2009',
				originalVersionMaterial: {
					name: 'Ur-Plugh'
				},
				writingCredits: [
					{
						name: 'after',
						entities: [
							{
								name: 'Francis Flob'
							},
							{
								model: 'COMPANY',
								name: 'Curtain Up Ltd'
							}
						]
					},
					{
						name: 'version by',
						entities: [
							{
								name: 'Beatrice Bar I'
							},
							{
								model: 'COMPANY',
								name: 'Old Stagecraft Ltd'
							}
						]
					}
				],
				subMaterials: [
					{
						name: 'Sub-Plugh'
					}
				]
			});

		await request(app)
			.post('/materials')
			.send({
				name: 'Plugh',
				format: 'play',
				year: '2023',
				originalVersionMaterial: {
					name: 'Ur-Plugh'
				},
				writingCredits: [
					{
						name: 'after',
						entities: [
							{
								name: 'Francis Flob'
							},
							{
								model: 'COMPANY',
								name: 'Curtain Up Ltd'
							}
						]
					},
					{
						name: 'version by',
						entities: [
							{
								name: 'Beatrice Bar II'
							},
							{
								model: 'COMPANY',
								name: 'New Stagecraft Ltd'
							}
						]
					}
				]
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sub-Plugh',
				startDate: '2023-10-17',
				pressDate: '2023-10-26',
				endDate: '2023-12-23',
				material: {
					name: 'Plugh'
				},
				venue: {
					name: 'Gielgud Theatre'
				}
			});

		await request(app)
			.post('/productions')
			.send({
				name: 'Sur-Plugh',
				startDate: '2023-10-17',
				pressDate: '2023-10-26',
				endDate: '2023-12-23',
				material: {
					name: 'Plugh'
				},
				venue: {
					name: 'Gielgud Theatre'
				},
				subProductions: [
					{
						uuid: SUB_PLUGH_GIELGUD_PRODUCTION_UUID
					}
				]
			});

		agamemnonOriginalVersionMaterial = await request(app).get(
			`/materials/${AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID}`
		);

		agamemnonSubsequentVersionMaterial = await request(app).get(
			`/materials/${AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID}`
		);

		theOresteiaSubsequentVersionMaterial = await request(app).get(
			`/materials/${THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID}`
		);

		aeschylusPerson = await request(app).get(`/people/${AESCHYLUS_PERSON_UUID}`);

		theFathersOfTragedyCompany = await request(app).get(`/companies/${THE_FATHERS_OF_TRAGEDY_COMPANY_UUID}`);

		twelfthCenturyBceTime = await request(app).get(`/times/${TWELFTH_CENTURY_BCE_TIME_UUID}`);

		twelveHundredBceTime = await request(app).get(`/times/${TWELVE_HUNDRED_BCE_TIME_UUID}`);

		peloponnesePlace = await request(app).get(`/places/${PELOPONNESE_PLACE_UUID}`);

		argosPlace = await request(app).get(`/places/${ARGOS_PLACE_UUID}`);

		royalPalaceLocale = await request(app).get(`/locales/${ROYAL_PALACE_LOCALE_UUID}`);

		throneRoomLocale = await request(app).get(`/locales/${THRONE_ROOM_LOCALE_UUID}`);

		clytemnestraCharacter = await request(app).get(`/characters/${CLYTEMNESTRA_CHARACTER_UUID}`);

		urPlughOriginalVersionMaterial = await request(app).get(
			`/materials/${UR_PLUGH_ORIGINAL_VERSION_MATERIAL_UUID}`
		);

		francisFlobPerson = await request(app).get(`/people/${FRANCIS_FLOB_PERSON_UUID}`);

		curtainUpLtdCompany = await request(app).get(`/companies/${CURTAIN_UP_LTD_COMPANY_UUID}`);
	});

	describe('Agamemnon (original version) (material)', () => {
		it('includes subsequent versions of this material, with corresponding sur-material; will omit original version writers', () => {
			const expectedSubsequentVersionMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					]
				}
			];

			const { subsequentVersionMaterials } = agamemnonOriginalVersionMaterial.body;

			assert.deepEqual(subsequentVersionMaterials, expectedSubsequentVersionMaterials);
		});

		it('includes productions of subsequent versions, including the sur-production', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-08-22',
					endDate: '2015-11-07',
					venue: {
						model: 'VENUE',
						uuid: STUDIO_1_VENUE_UUID,
						name: 'Studio 1',
						surVenue: {
							model: 'VENUE',
							uuid: TRAFALGAR_STUDIOS_VENUE_UUID,
							name: 'Trafalgar Studios'
						}
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				},
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_ALMEIDA_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-05-29',
					endDate: '2015-07-18',
					venue: {
						model: 'VENUE',
						uuid: ALMEIDA_THEATRE_VENUE_UUID,
						name: 'Almeida Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_ALMEIDA_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = agamemnonOriginalVersionMaterial.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});

	describe('Agamemnon (subsequent version) (material)', () => {
		it('includes original version of this material, with corresponding sur-material; will omit original version writers', () => {
			const expectedOriginalVersionMaterial = {
				model: 'MATERIAL',
				uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
				name: 'Agamemnon',
				format: 'play',
				year: 500,
				surMaterial: {
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					surMaterial: null
				},
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: AESCHYLUS_PERSON_UUID,
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
								name: 'The Fathers of Tragedy'
							}
						]
					}
				]
			};

			const { originalVersionMaterial } = agamemnonSubsequentVersionMaterial.body;

			assert.deepEqual(originalVersionMaterial, expectedOriginalVersionMaterial);
		});

		it('includes its sur-material with its corresponding original version', () => {
			const expectedSurMaterial = {
				model: 'MATERIAL',
				uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
				name: 'The Oresteia',
				subtitle: null,
				format: 'trilogy of plays',
				year: 2015,
				writingCredits: [
					{
						model: 'WRITING_CREDIT',
						name: 'by',
						entities: [
							{
								model: 'PERSON',
								uuid: AESCHYLUS_PERSON_UUID,
								name: 'Aeschylus'
							},
							{
								model: 'COMPANY',
								uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
								name: 'The Fathers of Tragedy'
							}
						]
					},
					{
						model: 'WRITING_CREDIT',
						name: 'adapted by',
						entities: [
							{
								model: 'PERSON',
								uuid: ROBERT_ICKE_PERSON_UUID,
								name: 'Robert Icke'
							},
							{
								model: 'COMPANY',
								uuid: THE_GREAT_HOPE_COMPANY_UUID,
								name: 'The Great Hope Company'
							}
						]
					}
				],
				originalVersionMaterial: {
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 500,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					surMaterial: null
				},
				surMaterial: null,
				settings: [
					{
						model: 'SETTING',
						time: {
							model: 'TIME',
							uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
							name: '12th century BCE'
						},
						place: {
							model: 'PLACE',
							uuid: PELOPONNESE_PLACE_UUID,
							name: 'Peloponnese'
						},
						locale: {
							model: 'LOCALE',
							uuid: ROYAL_PALACE_LOCALE_UUID,
							name: 'Royal palace'
						}
					}
				],
				characterGroups: []
			};

			const { surMaterial } = agamemnonSubsequentVersionMaterial.body;

			assert.deepEqual(surMaterial, expectedSurMaterial);
		});
	});

	describe('The Oresteia (subsequent version) (material)', () => {
		it('includes its sub-materials with their corresponding original versions', () => {
			const expectedSubMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					subtitle: null,
					format: 'play',
					year: 2015,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					originalVersionMaterial: {
						model: 'MATERIAL',
						uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'Agamemnon',
						format: 'play',
						year: 500,
						writingCredits: [
							{
								model: 'WRITING_CREDIT',
								name: 'by',
								entities: [
									{
										model: 'PERSON',
										uuid: AESCHYLUS_PERSON_UUID,
										name: 'Aeschylus'
									},
									{
										model: 'COMPANY',
										uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
										name: 'The Fathers of Tragedy'
									}
								]
							}
						],
						surMaterial: {
							model: 'MATERIAL',
							uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
							name: 'The Oresteia',
							surMaterial: null
						}
					},
					subMaterials: [],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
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
									uuid: CLYTEMNESTRA_CHARACTER_UUID,
									name: 'Clytemnestra',
									qualifier: null
								}
							]
						}
					]
				}
			];

			const { subMaterials } = theOresteiaSubsequentVersionMaterial.body;

			assert.deepEqual(subMaterials, expectedSubMaterials);
		});
	});

	describe('Aeschylus (person)', () => {
		it('includes subsequent versions of materials they originally wrote, with corresponding sur-material; will exclude sur-materials when included via sub-material association; will omit original version writers', () => {
			const expectedSubsequentVersionMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					]
				}
			];

			const { subsequentVersionMaterials } = aeschylusPerson.body;

			assert.deepEqual(subsequentVersionMaterials, expectedSubsequentVersionMaterials);
		});

		it('includes productions of subsequent versions of materials they originally wrote, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-08-22',
					endDate: '2015-11-07',
					venue: {
						model: 'VENUE',
						uuid: STUDIO_1_VENUE_UUID,
						name: 'Studio 1',
						surVenue: {
							model: 'VENUE',
							uuid: TRAFALGAR_STUDIOS_VENUE_UUID,
							name: 'Trafalgar Studios'
						}
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				},
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_ALMEIDA_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-05-29',
					endDate: '2015-07-18',
					venue: {
						model: 'VENUE',
						uuid: ALMEIDA_THEATRE_VENUE_UUID,
						name: 'Almeida Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_ALMEIDA_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = aeschylusPerson.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});

	describe('The Fathers of Tragedy (company)', () => {
		it('includes subsequent versions of materials it originally wrote, with corresponding sur-material; will exclude sur-materials when included via sub-material association; will omit original version writers', () => {
			const expectedSubsequentVersionMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					]
				}
			];

			const { subsequentVersionMaterials } = theFathersOfTragedyCompany.body;

			assert.deepEqual(subsequentVersionMaterials, expectedSubsequentVersionMaterials);
		});

		it('includes productions of subsequent versions of materials they originally wrote, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-08-22',
					endDate: '2015-11-07',
					venue: {
						model: 'VENUE',
						uuid: STUDIO_1_VENUE_UUID,
						name: 'Studio 1',
						surVenue: {
							model: 'VENUE',
							uuid: TRAFALGAR_STUDIOS_VENUE_UUID,
							name: 'Trafalgar Studios'
						}
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_TRAFALGAR_STUDIOS_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				},
				{
					model: 'PRODUCTION',
					uuid: AGAMEMNON_ALMEIDA_PRODUCTION_UUID,
					name: 'Agamemnon',
					startDate: '2015-05-29',
					endDate: '2015-07-18',
					venue: {
						model: 'VENUE',
						uuid: ALMEIDA_THEATRE_VENUE_UUID,
						name: 'Almeida Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: ORESTEIA_ALMEIDA_PRODUCTION_UUID,
						name: 'Oresteia',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = theFathersOfTragedyCompany.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});

	describe('12th century BCE (time)', () => {
		it("includes in its and its contained sub-times' material data the writers and (for subsequent versions) original version writers of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 2015,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 500,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				}
			];

			const { materials } = twelfthCenturyBceTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('1200 BCE (time)', () => {
		it('includes in its material data the writers and (for subsequent versions) original version writers of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				}
			];

			const { materials } = twelveHundredBceTime.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Peloponnese (place)', () => {
		it("includes in its and its contained sub-places' material data the writers and (for subsequent versions) original version writers of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 2015,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 500,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				}
			];

			const { materials } = peloponnesePlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Argos (place)', () => {
		it('includes in its material data the writers and (for subsequent versions) original version writers of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				}
			];

			const { materials } = argosPlace.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Royal palace (locale)', () => {
		it("includes in its and its contained sub-locales' material data the writers and (for subsequent versions) original version writers of the material", () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 2015,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'The Oresteia',
					format: 'trilogy of plays',
					year: 500,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELFTH_CENTURY_BCE_TIME_UUID,
								name: '12th century BCE'
							},
							place: {
								model: 'PLACE',
								uuid: PELOPONNESE_PLACE_UUID,
								name: 'Peloponnese'
							},
							locale: {
								model: 'LOCALE',
								uuid: ROYAL_PALACE_LOCALE_UUID,
								name: 'Royal palace'
							}
						}
					]
				}
			];

			const { materials } = royalPalaceLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Throne room (locale)', () => {
		it('includes in its material data the writers and (for subsequent versions) original version writers of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					settings: [
						{
							model: 'SETTING',
							time: {
								model: 'TIME',
								uuid: TWELVE_HUNDRED_BCE_TIME_UUID,
								name: '1200 BCE'
							},
							place: {
								model: 'PLACE',
								uuid: ARGOS_PLACE_UUID,
								name: 'Argos'
							},
							locale: {
								model: 'LOCALE',
								uuid: THRONE_ROOM_LOCALE_UUID,
								name: 'Throne room'
							}
						}
					]
				}
			];

			const { materials } = throneRoomLocale.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Clytemnestra (character)', () => {
		it('includes in its material data the writers and (for subsequent versions) original version writers of the material', () => {
			const expectedMaterials = [
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 2015,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						},
						{
							model: 'WRITING_CREDIT',
							name: 'adapted by',
							entities: [
								{
									model: 'PERSON',
									uuid: ROBERT_ICKE_PERSON_UUID,
									name: 'Robert Icke'
								},
								{
									model: 'COMPANY',
									uuid: THE_GREAT_HOPE_COMPANY_UUID,
									name: 'The Great Hope Company'
								}
							]
						}
					],
					depictions: []
				},
				{
					model: 'MATERIAL',
					uuid: AGAMEMNON_ORIGINAL_VERSION_MATERIAL_UUID,
					name: 'Agamemnon',
					format: 'play',
					year: 500,
					surMaterial: {
						model: 'MATERIAL',
						uuid: THE_ORESTEIA_ORIGINAL_VERSION_MATERIAL_UUID,
						name: 'The Oresteia',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'by',
							entities: [
								{
									model: 'PERSON',
									uuid: AESCHYLUS_PERSON_UUID,
									name: 'Aeschylus'
								},
								{
									model: 'COMPANY',
									uuid: THE_FATHERS_OF_TRAGEDY_COMPANY_UUID,
									name: 'The Fathers of Tragedy'
								}
							]
						}
					],
					depictions: []
				}
			];

			const { materials } = clytemnestraCharacter.body;

			assert.deepEqual(materials, expectedMaterials);
		});
	});

	describe('Ur-Plugh (original version, 1899) (material): single original version is attached to multiple tiers of subsequent version, and a separate subsequent version is attached to multiple tiers of a production', () => {
		it('includes subsequent versions of this material, with corresponding sur-material; will exclude sur-materials when included via sub-material association', () => {
			const expectedSubsequentVersionMaterials = [
				{
					model: 'MATERIAL',
					uuid: PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Plugh',
					format: 'play',
					year: 2023,
					surMaterial: null,
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'version by',
							entities: [
								{
									model: 'PERSON',
									uuid: BEATRICE_BAR_II_PERSON_UUID,
									name: 'Beatrice Bar II'
								},
								{
									model: 'COMPANY',
									uuid: NEW_STAGECRAFT_LTD_COMPANY_UUID,
									name: 'New Stagecraft Ltd'
								}
							]
						}
					]
				},
				{
					model: 'MATERIAL',
					uuid: SUB_PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID,
					name: 'Sub-Plugh',
					format: 'play',
					year: 2009,
					surMaterial: {
						model: 'MATERIAL',
						uuid: SUR_PLUGH_SUBSEQUENT_VERSION_MATERIAL_UUID,
						name: 'Sur-Plugh',
						surMaterial: null
					},
					writingCredits: [
						{
							model: 'WRITING_CREDIT',
							name: 'version by',
							entities: [
								{
									model: 'PERSON',
									uuid: BEATRICE_BAR_I_PERSON_UUID,
									name: 'Beatrice Bar I'
								},
								{
									model: 'COMPANY',
									uuid: OLD_STAGECRAFT_LTD_COMPANY_UUID,
									name: 'Old Stagecraft Ltd'
								}
							]
						}
					]
				}
			];

			const { subsequentVersionMaterials } = urPlughOriginalVersionMaterial.body;

			assert.deepEqual(subsequentVersionMaterials, expectedSubsequentVersionMaterials);
		});

		it('includes productions of subsequent versions of material, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_PLUGH_GIELGUD_PRODUCTION_UUID,
					name: 'Sub-Plugh',
					startDate: '2023-10-17',
					endDate: '2023-12-23',
					venue: {
						model: 'VENUE',
						uuid: GIELGUD_THEATRE_VENUE_UUID,
						name: 'Gielgud Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_PLUGH_GIELGUD_PRODUCTION_UUID,
						name: 'Sur-Plugh',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = urPlughOriginalVersionMaterial.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});

	describe('Francis Flob (person): single subsequent version of their work is attached to multiple tiers of a production', () => {
		it('includes productions of subsequent versions of materials they originally wrote, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_PLUGH_GIELGUD_PRODUCTION_UUID,
					name: 'Sub-Plugh',
					startDate: '2023-10-17',
					endDate: '2023-12-23',
					venue: {
						model: 'VENUE',
						uuid: GIELGUD_THEATRE_VENUE_UUID,
						name: 'Gielgud Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_PLUGH_GIELGUD_PRODUCTION_UUID,
						name: 'Sur-Plugh',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = francisFlobPerson.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});

	describe('Curtain Up Ltd (company): single subsequent version of their work is attached to multiple tiers of a production', () => {
		it('includes productions of subsequent versions of materials they originally wrote, with corresponding sur-production; will exclude sur-productions when included via sub-production association', () => {
			const expectedSubsequentVersionMaterialProductions = [
				{
					model: 'PRODUCTION',
					uuid: SUB_PLUGH_GIELGUD_PRODUCTION_UUID,
					name: 'Sub-Plugh',
					startDate: '2023-10-17',
					endDate: '2023-12-23',
					venue: {
						model: 'VENUE',
						uuid: GIELGUD_THEATRE_VENUE_UUID,
						name: 'Gielgud Theatre',
						surVenue: null
					},
					surProduction: {
						model: 'PRODUCTION',
						uuid: SUR_PLUGH_GIELGUD_PRODUCTION_UUID,
						name: 'Sur-Plugh',
						surProduction: null
					}
				}
			];

			const { subsequentVersionMaterialProductions } = curtainUpLtdCompany.body;

			assert.deepEqual(subsequentVersionMaterialProductions, expectedSubsequentVersionMaterialProductions);
		});
	});
});
