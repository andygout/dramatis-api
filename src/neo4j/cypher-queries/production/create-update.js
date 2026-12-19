import { getEditQuery } from './index.js';
import { ACTIONS } from '../../../utils/constants.js';

const getCreateUpdateQuery = (action) => {
	const createUpdateQueryOpeningMap = {
		[ACTIONS.CREATE]: `
			CREATE (production:Production {
				uuid: $uuid,
				name: $name,
				subtitle: $subtitle,
				startDate: date($startDate),
				pressDate: date($pressDate),
				endDate: date($endDate)
			})
		`,
		[ACTIONS.UPDATE]: `
			MATCH (production:Production { uuid: $uuid })

			OPTIONAL MATCH (production)-[:HAS_CREDIT]->(credit:CreativeCredit|CrewCredit)

			DETACH DELETE credit

			WITH production

			OPTIONAL MATCH (production)-[:HAS_REVIEW]-(review:Review)

			DETACH DELETE review

			WITH production

			OPTIONAL MATCH (production)-[relationship]-()
				WHERE NOT EXISTS((production)<-[relationship:HAS_SUB_PRODUCTION]-(:Production))

			DELETE relationship

			WITH DISTINCT production

			SET
				production.name = $name,
				production.subtitle = $subtitle,
				production.startDate = date($startDate),
				production.pressDate = date($pressDate),
				production.endDate = date($endDate)
		`
	};

	return `
		${createUpdateQueryOpeningMap[action]}

		WITH production

		OPTIONAL MATCH (existingMaterial:Material { name: $material.name })
			WHERE
				($material.differentiator IS NULL AND existingMaterial.differentiator IS NULL) OR
				$material.differentiator = existingMaterial.differentiator

		OPTIONAL CALL (existingMaterial, production) {
			WITH existingMaterial, production
			WHERE NOT ($material.name IS NULL)

			MERGE (material:Material {
				uuid: COALESCE(existingMaterial.uuid, $material.uuid),
				name: $material.name
			})
				ON CREATE SET material.differentiator = $material.differentiator

			CREATE (production)-[:PRODUCTION_OF]->(material)

			RETURN material
		}

		WITH production

		OPTIONAL MATCH (existingVenue:Venue { name: $venue.name })
			WHERE
				($venue.differentiator IS NULL AND existingVenue.differentiator IS NULL) OR
				$venue.differentiator = existingVenue.differentiator

		OPTIONAL CALL (existingVenue, production) {
			WITH existingVenue, production
			WHERE NOT ($venue.name IS NULL)

			MERGE (venue:Venue {
				uuid: COALESCE(existingVenue.uuid, $venue.uuid),
				name: $venue.name
			})
				ON CREATE SET venue.differentiator = $venue.differentiator

			CREATE (production)-[:PLAYS_AT]->(venue)

			RETURN venue
		}

		WITH production

		OPTIONAL MATCH (existingSeason:Season { name: $season.name })
			WHERE
				($season.differentiator IS NULL AND existingSeason.differentiator IS NULL) OR
				$season.differentiator = existingSeason.differentiator

		OPTIONAL CALL (existingSeason, production) {
			WITH existingSeason, production
			WHERE NOT ($season.name IS NULL)

			MERGE (season:Season {
				uuid: COALESCE(existingSeason.uuid, $season.uuid),
				name: $season.name
			})
				ON CREATE SET season.differentiator = $season.differentiator

			CREATE (production)-[:PART_OF_SEASON]->(season)

			RETURN season
		}

		WITH production

		OPTIONAL MATCH (existingFestival:Festival { name: $festival.name })
			WHERE
				($festival.differentiator IS NULL AND existingFestival.differentiator IS NULL) OR
				$festival.differentiator = existingFestival.differentiator

		OPTIONAL CALL (existingFestival, production) {
			WITH existingFestival, production
			WHERE NOT ($festival.name IS NULL)

			MERGE (festival:Festival {
				uuid: COALESCE(existingFestival.uuid, $festival.uuid),
				name: $festival.name
			})
				ON CREATE SET festival.differentiator = $festival.differentiator

			CREATE (production)-[:PART_OF_FESTIVAL]->(festival)

			RETURN festival
		}

		WITH DISTINCT production

		UNWIND (CASE $subProductions WHEN [] THEN [null] ELSE $subProductions END) AS subProductionParam

			OPTIONAL MATCH (existingSubProduction:Production { uuid: subProductionParam.uuid })

			OPTIONAL CALL (existingSubProduction, production, subProductionParam) {
				WITH existingSubProduction, production, subProductionParam
				WHERE NOT (existingSubProduction IS NULL)

				CREATE (production)-[subProductionRel:HAS_SUB_PRODUCTION { position: subProductionParam.position }]->
					(existingSubProduction)

				RETURN subProductionRel
			}

		WITH DISTINCT production

		UNWIND (CASE $producerCredits WHEN [] THEN [{ entities: [] }] ELSE $producerCredits END) AS producerCredit

			UNWIND
				CASE SIZE([entity IN producerCredit.entities WHERE entity.model = 'PERSON']) WHEN 0
					THEN [null]
					ELSE [entity IN producerCredit.entities WHERE entity.model = 'PERSON']
				END AS producerPersonParam

				OPTIONAL MATCH (existingProducerPerson:Person { name: producerPersonParam.name })
					WHERE
						(
							producerPersonParam.differentiator IS NULL AND
							existingProducerPerson.differentiator IS NULL
						) OR (
							producerPersonParam.differentiator = existingProducerPerson.differentiator
						)

				OPTIONAL CALL (existingProducerPerson, producerCredit, producerPersonParam, production) {
					WITH existingProducerPerson, producerCredit, producerPersonParam, production
					WHERE NOT (producerPersonParam IS NULL)

					MERGE (producerPerson:Person {
						uuid: COALESCE(existingProducerPerson.uuid, producerPersonParam.uuid),
						name: producerPersonParam.name
					})
						ON CREATE SET producerPerson.differentiator = producerPersonParam.differentiator

					CREATE (production)-
						[:HAS_PRODUCER_ENTITY {
							creditPosition: producerCredit.position,
							entityPosition: producerPersonParam.position,
							credit: producerCredit.name
						}]->(producerPerson)

					RETURN producerPerson
				}

			WITH DISTINCT production, producerCredit

			UNWIND
				CASE SIZE([entity IN producerCredit.entities WHERE entity.model = 'COMPANY']) WHEN 0
					THEN [null]
					ELSE [entity IN producerCredit.entities WHERE entity.model = 'COMPANY']
				END AS producerCompanyParam

				OPTIONAL MATCH (existingProducerCompany:Company { name: producerCompanyParam.name })
					WHERE
						(
							producerCompanyParam.differentiator IS NULL AND
							existingProducerCompany.differentiator IS NULL
						) OR (
							producerCompanyParam.differentiator = existingProducerCompany.differentiator
						)

				OPTIONAL CALL (existingProducerCompany, producerCompanyParam, producerCredit, production) {
					WITH existingProducerCompany, producerCompanyParam, producerCredit, production
					WHERE NOT (producerCompanyParam IS NULL)

					MERGE (producerCompany:Company {
						uuid: COALESCE(existingProducerCompany.uuid, producerCompanyParam.uuid),
						name: producerCompanyParam.name
					})
						ON CREATE SET producerCompany.differentiator = producerCompanyParam.differentiator

					CREATE (production)-
						[:HAS_PRODUCER_ENTITY {
							creditPosition: producerCredit.position,
							entityPosition: producerCompanyParam.position,
							credit: producerCredit.name
						}]->(producerCompany)

					RETURN producerCompany
				}

				WITH production, producerCredit, producerCompanyParam

				UNWIND
					CASE WHEN producerCompanyParam IS NOT NULL AND SIZE(producerCompanyParam.members) > 0
						THEN producerCompanyParam.members
						ELSE [null]
					END AS creditedMemberParam

					OPTIONAL MATCH (creditedCompany:Company { name: producerCompanyParam.name })
						WHERE
							(producerCompanyParam.differentiator IS NULL AND creditedCompany.differentiator IS NULL) OR
							producerCompanyParam.differentiator = creditedCompany.differentiator

					OPTIONAL MATCH (creditedCompany)<-[producerCompanyRel:HAS_PRODUCER_ENTITY]-(production)
						WHERE
							producerCredit.position IS NULL OR
							producerCredit.position = producerCompanyRel.creditPosition

					OPTIONAL MATCH (existingPerson:Person { name: creditedMemberParam.name })
						WHERE
							(creditedMemberParam.differentiator IS NULL AND existingPerson.differentiator IS NULL) OR
							creditedMemberParam.differentiator = existingPerson.differentiator

					OPTIONAL CALL (producerCompanyParam, producerCompanyRel) {
						WITH producerCompanyParam, producerCompanyRel
						WHERE SIZE(producerCompanyParam.members) > 0

						SET producerCompanyRel.creditedMemberUuids = []

						RETURN producerCompanyRel.creditedMemberUuids AS producerCreditedMemberUuids
					}

					OPTIONAL CALL (creditedCompany, creditedMemberParam, existingPerson, producerCompanyRel, producerCredit, production) {
						WITH creditedCompany, creditedMemberParam, existingPerson, producerCompanyRel, producerCredit, production
						WHERE NOT (creditedMemberParam IS NULL)

						MERGE (creditedMember:Person {
							uuid: COALESCE(existingPerson.uuid, creditedMemberParam.uuid),
							name: creditedMemberParam.name
						})
							ON CREATE SET creditedMember.differentiator = creditedMemberParam.differentiator

						CREATE (production)-
							[:HAS_PRODUCER_ENTITY {
								creditPosition: producerCredit.position,
								memberPosition: creditedMemberParam.position,
								creditedCompanyUuid: creditedCompany.uuid
							}]->(creditedMember)

						SET producerCompanyRel.creditedMemberUuids =
							producerCompanyRel.creditedMemberUuids + creditedMember.uuid

						RETURN creditedMember
					}

		WITH DISTINCT production

		UNWIND (CASE $cast WHEN [] THEN [null] ELSE $cast END) AS castMemberParam

			OPTIONAL MATCH (existingPerson:Person { name: castMemberParam.name })
				WHERE
					(castMemberParam.differentiator IS NULL AND existingPerson.differentiator IS NULL) OR
					castMemberParam.differentiator = existingPerson.differentiator

			OPTIONAL CALL (castMemberParam, existingPerson, production) {
				WITH castMemberParam, existingPerson, production
				WHERE NOT (castMemberParam IS NULL)

				MERGE (castMember:Person {
					uuid: COALESCE(existingPerson.uuid, castMemberParam.uuid),
					name: castMemberParam.name
				})
					ON CREATE SET castMember.differentiator = castMemberParam.differentiator

				FOREACH (role IN CASE castMemberParam.roles WHEN [] THEN [{}] ELSE castMemberParam.roles END |
					CREATE (production)
						-[:HAS_CAST_MEMBER {
							castMemberPosition: castMemberParam.position,
							rolePosition: role.position,
							roleName: role.name,
							characterName: role.characterName,
							characterDifferentiator: role.characterDifferentiator,
							qualifier: role.qualifier,
							isAlternate: role.isAlternate
						}]->(castMember)
					)

				RETURN castMember
			}

		WITH DISTINCT production

		UNWIND (CASE $creativeCredits WHEN [] THEN [{ entities: [] }] ELSE $creativeCredits END) AS creativeCreditParam

			OPTIONAL CALL (production, creativeCreditParam) {
				WITH production, creativeCreditParam
				WHERE SIZE(creativeCreditParam.entities) > 0

				CREATE (production)-[:HAS_CREDIT]->(creativeCredit:CreativeCredit {
					name: creativeCreditParam.name,
					position: creativeCreditParam.position
				})

				RETURN creativeCredit
			}

			UNWIND
				CASE SIZE([entity IN creativeCreditParam.entities WHERE entity.model = 'PERSON']) WHEN 0
					THEN [null]
					ELSE [entity IN creativeCreditParam.entities WHERE entity.model = 'PERSON']
				END AS creativePersonParam

				OPTIONAL MATCH (existingCreativePerson:Person { name: creativePersonParam.name })
					WHERE
						(
							creativePersonParam.differentiator IS NULL AND
							existingCreativePerson.differentiator IS NULL
						) OR (
							creativePersonParam.differentiator = existingCreativePerson.differentiator
						)

				OPTIONAL CALL (creativeCredit, creativePersonParam, existingCreativePerson) {
					WITH creativeCredit, creativePersonParam, existingCreativePerson
					WHERE NOT (creativePersonParam IS NULL)

					MERGE (creativePerson:Person {
						uuid: COALESCE(existingCreativePerson.uuid, creativePersonParam.uuid),
						name: creativePersonParam.name
					})
						ON CREATE SET creativePerson.differentiator = creativePersonParam.differentiator

					CREATE (creativeCredit)-
						[:HAS_CREDITED_ENTITY { entityPosition: creativePersonParam.position }]->(creativePerson)

					RETURN creativePerson
				}

			WITH DISTINCT production, creativeCreditParam, creativeCredit

			UNWIND
				CASE SIZE([entity IN creativeCreditParam.entities WHERE entity.model = 'COMPANY']) WHEN 0
					THEN [null]
					ELSE [entity IN creativeCreditParam.entities WHERE entity.model = 'COMPANY']
				END AS creativeCompanyParam

				OPTIONAL MATCH (existingCreativeCompany:Company { name: creativeCompanyParam.name })
					WHERE
						(
							creativeCompanyParam.differentiator IS NULL AND
							existingCreativeCompany.differentiator IS NULL
						) OR (
							creativeCompanyParam.differentiator = existingCreativeCompany.differentiator
						)

				OPTIONAL CALL (creativeCompanyParam, creativeCredit, existingCreativeCompany) {
					WITH creativeCompanyParam, creativeCredit, existingCreativeCompany
					WHERE NOT (creativeCompanyParam IS NULL)

					MERGE (creativeCompany:Company {
						uuid: COALESCE(existingCreativeCompany.uuid, creativeCompanyParam.uuid),
						name: creativeCompanyParam.name
					})
						ON CREATE SET creativeCompany.differentiator = creativeCompanyParam.differentiator

					CREATE (creativeCredit)-[:HAS_CREDITED_ENTITY { entityPosition: creativeCompanyParam.position }]->
						(creativeCompany)

					RETURN creativeCompany
				}

				WITH production, creativeCompanyParam, creativeCredit

				UNWIND
					CASE WHEN creativeCompanyParam IS NOT NULL AND SIZE(creativeCompanyParam.members) > 0
						THEN creativeCompanyParam.members
						ELSE [null]
					END AS creditedMemberParam

					OPTIONAL MATCH (creditedCompany:Company { name: creativeCompanyParam.name })
						<-[creativeCompanyRel:HAS_CREDITED_ENTITY]-(creativeCredit)
						WHERE
							(creativeCompanyParam.differentiator IS NULL AND creditedCompany.differentiator IS NULL) OR
							creativeCompanyParam.differentiator = creditedCompany.differentiator

					OPTIONAL MATCH (existingPerson:Person { name: creditedMemberParam.name })
						WHERE
							(creditedMemberParam.differentiator IS NULL AND existingPerson.differentiator IS NULL) OR
							creditedMemberParam.differentiator = existingPerson.differentiator

					OPTIONAL CALL (creativeCompanyParam, creativeCompanyRel) {
						WITH creativeCompanyParam, creativeCompanyRel
						WHERE SIZE(creativeCompanyParam.members) > 0

						SET creativeCompanyRel.creditedMemberUuids = []

						RETURN creativeCompanyRel.creditedMemberUuids AS creativeCreditedMemberUuids
					}

					OPTIONAL CALL (creditedCompany, creditedMemberParam, creativeCompanyRel, creativeCredit, existingPerson) {
						WITH creditedCompany, creditedMemberParam, creativeCompanyRel, creativeCredit, existingPerson
						WHERE NOT (creditedMemberParam IS NULL)

						MERGE (creditedMember:Person {
							uuid: COALESCE(existingPerson.uuid, creditedMemberParam.uuid),
							name: creditedMemberParam.name
						})
							ON CREATE SET creditedMember.differentiator = creditedMemberParam.differentiator

						CREATE (creativeCredit)-
							[:HAS_CREDITED_ENTITY {
								memberPosition: creditedMemberParam.position,
								creditedCompanyUuid: creditedCompany.uuid
							}]->(creditedMember)

						SET creativeCompanyRel.creditedMemberUuids =
							creativeCompanyRel.creditedMemberUuids + creditedMember.uuid

						RETURN creditedMember
					}

		WITH DISTINCT production

		UNWIND (CASE $crewCredits WHEN [] THEN [{ entities: [] }] ELSE $crewCredits END) AS crewCreditParam

			OPTIONAL CALL (production, crewCreditParam) {
				WITH production, crewCreditParam
				WHERE SIZE(crewCreditParam.entities) > 0

				CREATE (production)-[:HAS_CREDIT]->(crewCredit:CrewCredit {
					name: crewCreditParam.name,
					position: crewCreditParam.position
				})

				RETURN crewCredit
			}

			UNWIND
				CASE SIZE([entity IN crewCreditParam.entities WHERE entity.model = 'PERSON']) WHEN 0
					THEN [null]
					ELSE [entity IN crewCreditParam.entities WHERE entity.model = 'PERSON']
				END AS crewPersonParam

				OPTIONAL MATCH (existingCrewPerson:Person { name: crewPersonParam.name })
					WHERE
						(
							crewPersonParam.differentiator IS NULL AND
							existingCrewPerson.differentiator IS NULL
						) OR (
							crewPersonParam.differentiator = existingCrewPerson.differentiator
						)

				OPTIONAL CALL (crewCredit, crewPersonParam, existingCrewPerson) {
					WITH crewCredit, crewPersonParam, existingCrewPerson
					WHERE NOT (crewPersonParam IS NULL)

					MERGE (crewPerson:Person {
						uuid: COALESCE(existingCrewPerson.uuid, crewPersonParam.uuid),
						name: crewPersonParam.name
					})
						ON CREATE SET crewPerson.differentiator = crewPersonParam.differentiator

					CREATE (crewCredit)-[:HAS_CREDITED_ENTITY { entityPosition: crewPersonParam.position }]->
						(crewPerson)

					RETURN crewPerson
				}

			WITH DISTINCT production, crewCreditParam, crewCredit

			UNWIND
				CASE SIZE([entity IN crewCreditParam.entities WHERE entity.model = 'COMPANY']) WHEN 0
					THEN [null]
					ELSE [entity IN crewCreditParam.entities WHERE entity.model = 'COMPANY']
				END AS crewCompanyParam

				OPTIONAL MATCH (existingCrewCompany:Company { name: crewCompanyParam.name })
					WHERE
						(
							crewCompanyParam.differentiator IS NULL AND
							existingCrewCompany.differentiator IS NULL
						) OR (
							crewCompanyParam.differentiator = existingCrewCompany.differentiator
						)

				OPTIONAL CALL (crewCompanyParam, crewCredit, existingCrewCompany) {
					WITH crewCompanyParam, crewCredit, existingCrewCompany
					WHERE NOT (crewCompanyParam IS NULL)

					MERGE (crewCompany:Company {
						uuid: COALESCE(existingCrewCompany.uuid, crewCompanyParam.uuid),
						name: crewCompanyParam.name
					})
						ON CREATE SET crewCompany.differentiator = crewCompanyParam.differentiator

					CREATE (crewCredit)-[:HAS_CREDITED_ENTITY { entityPosition: crewCompanyParam.position }]->
						(crewCompany)

					RETURN crewCompany
				}

				WITH production, crewCompanyParam, crewCredit

				UNWIND
					CASE WHEN crewCompanyParam IS NOT NULL AND SIZE(crewCompanyParam.members) > 0
						THEN crewCompanyParam.members
						ELSE [null]
					END AS creditedMemberParam

					OPTIONAL MATCH (creditedCompany:Company { name: crewCompanyParam.name })
						<-[crewCompanyRel:HAS_CREDITED_ENTITY]-(crewCredit)
						WHERE
							(crewCompanyParam.differentiator IS NULL AND creditedCompany.differentiator IS NULL) OR
							crewCompanyParam.differentiator = creditedCompany.differentiator

					OPTIONAL MATCH (existingPerson:Person { name: creditedMemberParam.name })
						WHERE
							(creditedMemberParam.differentiator IS NULL AND existingPerson.differentiator IS NULL) OR
							creditedMemberParam.differentiator = existingPerson.differentiator

					OPTIONAL CALL (crewCompanyParam, crewCompanyRel) {
						WITH crewCompanyParam, crewCompanyRel
						WHERE SIZE(crewCompanyParam.members) > 0

						SET crewCompanyRel.creditedMemberUuids = []

						RETURN crewCompanyRel.creditedMemberUuids AS crewCreditedMemberUuids
					}

					OPTIONAL CALL (creditedCompany, creditedMemberParam, crewCompanyRel, crewCredit, existingPerson) {
						WITH creditedCompany, creditedMemberParam, crewCompanyRel, crewCredit, existingPerson
						WHERE NOT (creditedMemberParam IS NULL)

						MERGE (creditedMember:Person {
							uuid: COALESCE(existingPerson.uuid, creditedMemberParam.uuid),
							name: creditedMemberParam.name
						})
							ON CREATE SET creditedMember.differentiator = creditedMemberParam.differentiator

						CREATE (crewCredit)-
							[:HAS_CREDITED_ENTITY {
								memberPosition: creditedMemberParam.position,
								creditedCompanyUuid: creditedCompany.uuid
							}]->(creditedMember)

						SET crewCompanyRel.creditedMemberUuids =
							crewCompanyRel.creditedMemberUuids + creditedMember.uuid

						RETURN creditedMember
					}

		WITH DISTINCT production

		UNWIND (CASE $reviews WHEN [] THEN [null] ELSE $reviews END) AS reviewParam

			OPTIONAL MATCH (existingCompany:Company { name: reviewParam.publication.name })
				WHERE
					(reviewParam.publication.differentiator IS NULL AND existingCompany.differentiator IS NULL) OR
					reviewParam.publication.differentiator = existingCompany.differentiator

			OPTIONAL MATCH (existingPerson:Person { name: reviewParam.critic.name })
				WHERE
					(reviewParam.critic.differentiator IS NULL AND existingPerson.differentiator IS NULL) OR
					reviewParam.critic.differentiator = existingPerson.differentiator

			OPTIONAL CALL (existingCompany, existingPerson, production, reviewParam) {
				WITH existingCompany, existingPerson, production, reviewParam
				WHERE NOT (reviewParam IS NULL)

				CREATE (production)-[:HAS_REVIEW { position: reviewParam.position }]->
					(review:Review { url: reviewParam.url, date: reviewParam.date })

				MERGE (publication:Company {
					uuid: COALESCE(existingCompany.uuid, reviewParam.publication.uuid),
					name: reviewParam.publication.name
				})
					ON CREATE SET publication.differentiator = reviewParam.publication.differentiator

				CREATE (review)-[:HAS_PUBLICATION]->(publication)

				MERGE (critic:Person {
					uuid: COALESCE(existingPerson.uuid, reviewParam.critic.uuid),
					name: reviewParam.critic.name
				})
					ON CREATE SET critic.differentiator = reviewParam.critic.differentiator

				CREATE (review)-[:HAS_CRITIC]->(critic)

				RETURN review
			}

		WITH DISTINCT production

		${getEditQuery()}
	`;
};

const getCreateQuery = () => getCreateUpdateQuery(ACTIONS.CREATE);

const getUpdateQuery = () => getCreateUpdateQuery(ACTIONS.UPDATE);

export { getCreateQuery, getUpdateQuery };
