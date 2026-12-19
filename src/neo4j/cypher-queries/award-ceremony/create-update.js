import { getEditQuery } from './index.js';
import { ACTIONS } from '../../../utils/constants.js';

const getCreateUpdateQuery = (action) => {
	const createUpdateQueryOpeningMap = {
		[ACTIONS.CREATE]: `
			CREATE (ceremony:AwardCeremony { uuid: $uuid, name: $name })
		`,
		[ACTIONS.UPDATE]: `
			MATCH (ceremony:AwardCeremony { uuid: $uuid })

			OPTIONAL MATCH (ceremony)-[:PRESENTS_CATEGORY]->
				(:AwardCeremonyCategory)-[:HAS_NOMINATION]->(nomination:Nomination)

			DETACH DELETE nomination

			WITH ceremony

			OPTIONAL MATCH (ceremony)-[:PRESENTS_CATEGORY]->(category:AwardCeremonyCategory)

			DETACH DELETE category

			WITH ceremony

			OPTIONAL MATCH (ceremony)<-[awardRel:PRESENTED_AT]-(:Award)

			DELETE awardRel

			WITH DISTINCT ceremony

			SET ceremony.name = $name
		`
	};

	return `
		${createUpdateQueryOpeningMap[action]}

		WITH ceremony

		OPTIONAL MATCH (existingAward:Award { name: $award.name })
			WHERE
				($award.differentiator IS NULL AND existingAward.differentiator IS NULL) OR
				$award.differentiator = existingAward.differentiator

		OPTIONAL CALL (existingAward, ceremony) {
			WITH existingAward, ceremony
			WHERE NOT ($award.name IS NULL)

			MERGE (award:Award {
				uuid: COALESCE(existingAward.uuid, $award.uuid),
				name: $award.name
			})
				ON CREATE SET award.differentiator = $award.differentiator

			CREATE (ceremony)<-[:PRESENTED_AT]-(award)

			RETURN award
		}

		WITH DISTINCT ceremony

		UNWIND (CASE $categories WHEN [] THEN [{ nominations: [] }] ELSE $categories END) AS categoryParam

			OPTIONAL CALL (ceremony, categoryParam) {
				WITH ceremony, categoryParam
				WHERE categoryParam.name IS NOT NULL

				CREATE (category:AwardCeremonyCategory { name: categoryParam.name })
					<-[:PRESENTS_CATEGORY { position: categoryParam.position }]-(ceremony)

				RETURN category
			}

			UNWIND (CASE categoryParam.nominations WHEN []
				THEN [{ entities: [], productions: [], materials: [] }]
				ELSE categoryParam.nominations
			END) AS nominationParam

				OPTIONAL CALL (category, nominationParam) {
					WITH category, nominationParam
					WHERE
						category IS NOT NULL AND
						(
							SIZE(nominationParam.entities) > 0 OR
							SIZE(nominationParam.productions) > 0 OR
							SIZE(nominationParam.materials) > 0
						)

					CREATE (category)-[:HAS_NOMINATION]->(nomination:Nomination {
						isWinner: nominationParam.isWinner,
						customType: nominationParam.customType,
						position: nominationParam.position
					})

					RETURN nomination
				}

				WITH ceremony, categoryParam, category, nominationParam, nomination

				UNWIND
					CASE SIZE([entity IN nominationParam.entities WHERE entity.model = 'PERSON']) WHEN 0
						THEN [null]
						ELSE [entity IN nominationParam.entities WHERE entity.model = 'PERSON']
					END AS nomineePersonParam

					OPTIONAL MATCH (existingNomineePerson:Person { name: nomineePersonParam.name })
						WHERE
							(
								nomineePersonParam.differentiator IS NULL AND
								existingNomineePerson.differentiator IS NULL
							) OR (
								nomineePersonParam.differentiator = existingNomineePerson.differentiator
							)

					OPTIONAL CALL (existingNomineePerson, nomination, nomineePersonParam) {
						WITH existingNomineePerson, nomination, nomineePersonParam
						WHERE NOT (nomineePersonParam IS NULL)

						MERGE (nomineePerson:Person {
							uuid: COALESCE(existingNomineePerson.uuid, nomineePersonParam.uuid),
							name: nomineePersonParam.name
						})
							ON CREATE SET nomineePerson.differentiator = nomineePersonParam.differentiator

						CREATE (nomination)-
							[:HAS_NOMINEE {
								entityPosition: nomineePersonParam.position
							}]->(nomineePerson)

						RETURN nomineePerson
					}

				WITH DISTINCT ceremony, category, nominationParam, nomination

				UNWIND
					CASE SIZE([entity IN nominationParam.entities WHERE entity.model = 'COMPANY']) WHEN 0
						THEN [null]
						ELSE [entity IN nominationParam.entities WHERE entity.model = 'COMPANY']
					END AS nomineeCompanyParam

					OPTIONAL MATCH (existingNomineeCompany:Company { name: nomineeCompanyParam.name })
						WHERE
							(
								nomineeCompanyParam.differentiator IS NULL AND
								existingNomineeCompany.differentiator IS NULL
							) OR (
								nomineeCompanyParam.differentiator = existingNomineeCompany.differentiator
							)

					OPTIONAL CALL (existingNomineeCompany, nomination, nomineeCompanyParam) {
						WITH existingNomineeCompany, nomination, nomineeCompanyParam
						WHERE NOT (nomineeCompanyParam IS NULL)

						MERGE (nomineeCompany:Company {
							uuid: COALESCE(existingNomineeCompany.uuid, nomineeCompanyParam.uuid),
							name: nomineeCompanyParam.name
						})
							ON CREATE SET nomineeCompany.differentiator = nomineeCompanyParam.differentiator

						CREATE (nomination)-
							[:HAS_NOMINEE {
								entityPosition: nomineeCompanyParam.position
							}]->(nomineeCompany)

						RETURN nomineeCompany
					}

					WITH DISTINCT ceremony, category, nominationParam, nomination, nomineeCompanyParam

					UNWIND
						CASE WHEN nomineeCompanyParam IS NOT NULL AND SIZE(nomineeCompanyParam.members) > 0
							THEN nomineeCompanyParam.members
							ELSE [null]
						END AS nominatedMemberParam

						OPTIONAL MATCH (nominatedCompany:Company { name: nomineeCompanyParam.name })
							WHERE
								(
									nomineeCompanyParam.differentiator IS NULL AND
									nominatedCompany.differentiator IS NULL
								) OR (
									nomineeCompanyParam.differentiator = nominatedCompany.differentiator
								)

						OPTIONAL MATCH (nomination)-[nominatedCompanyRel:HAS_NOMINEE]->(nominatedCompany)

						OPTIONAL MATCH (existingPerson:Person { name: nominatedMemberParam.name })
							WHERE
								(
									nominatedMemberParam.differentiator IS NULL AND
									existingPerson.differentiator IS NULL
								) OR (
									nominatedMemberParam.differentiator = existingPerson.differentiator
								)

						OPTIONAL CALL (nomineeCompanyParam, nominatedCompanyRel) {
							WITH nomineeCompanyParam, nominatedCompanyRel
							WHERE SIZE(nomineeCompanyParam.members) > 0 SET nominatedCompanyRel.nominatedMemberUuids = []

							RETURN nominatedCompanyRel.nominatedMemberUuids AS nominatedMemberUuids
						}

						OPTIONAL CALL (existingPerson, nomination, nominatedCompany, nominatedCompanyRel, nominatedMemberParam) {
							WITH existingPerson, nomination, nominatedCompany, nominatedCompanyRel, nominatedMemberParam
							WHERE NOT (nominatedMemberParam IS NULL)

							MERGE (nominatedMember:Person {
								uuid: COALESCE(existingPerson.uuid, nominatedMemberParam.uuid),
								name: nominatedMemberParam.name
							})
								ON CREATE SET nominatedMember.differentiator = nominatedMemberParam.differentiator

							CREATE (nomination)-
								[:HAS_NOMINEE {
									memberPosition: nominatedMemberParam.position,
									nominatedCompanyUuid: nominatedCompany.uuid
								}]->(nominatedMember)

							SET nominatedCompanyRel.nominatedMemberUuids =
								nominatedCompanyRel.nominatedMemberUuids + nominatedMember.uuid

							RETURN nominatedMember
						}

				WITH DISTINCT ceremony, category, nominationParam, nomination

				UNWIND
					(CASE nominationParam.productions WHEN []
						THEN [null]
						ELSE nominationParam.productions
					END) AS nomineeProductionParam

					OPTIONAL MATCH (existingNomineeProduction:Production { uuid: nomineeProductionParam.uuid })

					OPTIONAL CALL (existingNomineeProduction, nomination, nomineeProductionParam) {
						WITH existingNomineeProduction, nomination, nomineeProductionParam
						WHERE NOT (existingNomineeProduction IS NULL)

						CREATE (nomination)-[nomineeProductionRel:HAS_NOMINEE {
								productionPosition: nomineeProductionParam.position
							}]->(existingNomineeProduction)

						RETURN nomineeProductionRel
					}

				WITH DISTINCT ceremony, category, nominationParam, nomination

				UNWIND
					(CASE nominationParam.materials WHEN []
						THEN [null]
						ELSE nominationParam.materials
					END) AS nomineeMaterialParam

					OPTIONAL MATCH (existingNomineeMaterial:Material { name: nomineeMaterialParam.name })
						WHERE
							(
								nomineeMaterialParam.differentiator IS NULL AND
								existingNomineeMaterial.differentiator IS NULL
							) OR (
								nomineeMaterialParam.differentiator = existingNomineeMaterial.differentiator
							)

					OPTIONAL CALL (existingNomineeMaterial, nomination, nomineeMaterialParam) {
						WITH existingNomineeMaterial, nomination, nomineeMaterialParam
						WHERE NOT (nomineeMaterialParam IS NULL)

						MERGE (nomineeMaterial:Material {
							uuid: COALESCE(existingNomineeMaterial.uuid, nomineeMaterialParam.uuid),
							name: nomineeMaterialParam.name
						})
							ON CREATE SET nomineeMaterial.differentiator = nomineeMaterialParam.differentiator

						CREATE (nomination)-
							[:HAS_NOMINEE { materialPosition: nomineeMaterialParam.position }]->(nomineeMaterial)

						RETURN nomineeMaterial
					}

		WITH DISTINCT ceremony

		${getEditQuery()}
	`;
};

const getCreateQuery = () => getCreateUpdateQuery(ACTIONS.CREATE);

const getUpdateQuery = () => getCreateUpdateQuery(ACTIONS.UPDATE);

export { getCreateQuery, getUpdateQuery };
