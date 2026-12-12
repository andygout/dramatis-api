export default () => `
	MATCH (production:Production { uuid: $uuid })

	OPTIONAL MATCH (production)-[:PRODUCTION_OF]->(material:Material)

	OPTIONAL MATCH (production)-[:PLAYS_AT]->(venue:Venue)

	OPTIONAL MATCH (production)-[:PART_OF_SEASON]->(season:Season)

	OPTIONAL MATCH (production)-[:PART_OF_FESTIVAL]->(festival:Festival)

	OPTIONAL MATCH (production)-[subProductionRel:HAS_SUB_PRODUCTION]->(subProduction:Production)

	WITH production, material, venue, season, festival, subProductionRel, subProduction
		ORDER BY subProductionRel.position

	WITH production, material, venue, season, festival,
		COLLECT(CASE WHEN subProduction IS NULL THEN null ELSE subProduction { .uuid } END) + [{}] AS subProductions

	OPTIONAL MATCH (production)-[:HAS_PRODUCER_CREDIT]->
		(producerCredit:Credit)-[producerEntityRel:HAS_PRODUCER_ENTITY]->(producerEntity)
		WHERE
			(producerEntity:Person AND producerEntityRel.creditedCompanyUuid IS NULL) OR
			producerEntity:Company

	WITH production, material, venue, season, festival, subProductions, producerEntityRel, producerCredit,
		COLLECT(producerEntity {
			model: TOUPPER(HEAD(LABELS(producerEntity))),
			.name,
			.differentiator,
			creditedMemberUuids: producerEntityRel.creditedMemberUuids
		}) AS producerEntities

	UNWIND (CASE producerEntities WHEN [] THEN [null] ELSE producerEntities END) AS producerEntity

		UNWIND (COALESCE(producerEntity.creditedMemberUuids, [null])) AS creditedMemberUuid

			OPTIONAL MATCH (production)-[:HAS_PRODUCER_CREDIT]->
				(producerCredit)-[creditedMemberRel:HAS_PRODUCER_ENTITY]->
				(creditedMember:Person { uuid: creditedMemberUuid })
				WHERE
					producerEntityRel.creditPosition IS NULL OR
					producerEntityRel.creditPosition = creditedMemberRel.creditPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerEntityRel, producerCredit,
				producerEntity,
				creditedMember
				ORDER BY creditedMemberRel.memberPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerEntityRel,
				producerCredit,
				producerEntity,
				COLLECT(creditedMember { .name, .differentiator }) + [{}] AS creditedMembers

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerEntityRel, producerCredit,
		producerEntity,
		creditedMembers
		ORDER BY producerEntityRel.creditPosition, producerEntityRel.entityPosition

	WITH production, material, venue, season, festival, subProductions, producerCredit.name AS producerCreditName,
		COLLECT(
			CASE WHEN producerEntity IS NULL
				THEN null
				ELSE producerEntity { .model, .name, .differentiator, members: creditedMembers }
			END
		) AS producerEntities

	WITH production, material, venue, season, festival, subProductions, producerCreditName,
		[producerEntity IN producerEntities | CASE producerEntity.model WHEN 'COMPANY'
			THEN producerEntity
			ELSE producerEntity { .model, .name, .differentiator }
		END] + [{}] AS producerEntities

	WITH production, material, venue, season, festival, subProductions,
		COLLECT(
			CASE WHEN producerCreditName IS NULL AND SIZE(producerEntities) = 1
				THEN null
				ELSE { name: producerCreditName, entities: producerEntities }
			END
		) + [{ entities: [{}] }] AS producerCredits

	OPTIONAL MATCH (production)-[role:HAS_CAST_MEMBER]->(castMember:Person)

	WITH production, material, venue, season, festival, subProductions, producerCredits, role, castMember
		ORDER BY role.castMemberPosition, role.rolePosition

	WITH production, material, venue, season, festival, subProductions, producerCredits, castMember,
		COLLECT(
			CASE WHEN role.roleName IS NULL
				THEN null
				ELSE {
					name: role.roleName,
					characterName: COALESCE(role.characterName, ''),
					characterDifferentiator: COALESCE(role.characterDifferentiator, ''),
					qualifier: COALESCE(role.qualifier, ''),
					isAlternate: COALESCE(role.isAlternate, false)
				}
			END
		) + [{}] AS roles

	WITH production, material, venue, season, festival, subProductions, producerCredits,
		COLLECT(
			CASE WHEN castMember IS NULL
				THEN null
				ELSE castMember { .name, .differentiator, roles: roles }
			END
		) + [{ roles: [{}] }] AS cast

	OPTIONAL MATCH (production)-[:HAS_CREATIVE_CREDIT]->
		(creativeCredit:Credit)-[creativeEntityRel:HAS_CREATIVE_ENTITY]->(creativeEntity)
		WHERE
			(creativeEntity:Person AND creativeEntityRel.creditedCompanyUuid IS NULL) OR
			creativeEntity:Company

	WITH production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeEntityRel,
		creativeCredit,
		COLLECT(creativeEntity {
			model: TOUPPER(HEAD(LABELS(creativeEntity))),
			.name,
			.differentiator,
			creditedMemberUuids: creativeEntityRel.creditedMemberUuids
		}) AS creativeEntities

	UNWIND (CASE creativeEntities WHEN [] THEN [null] ELSE creativeEntities END) AS creativeEntity

		UNWIND (COALESCE(creativeEntity.creditedMemberUuids, [null])) AS creditedMemberUuid

			OPTIONAL MATCH (production)-[:HAS_CREATIVE_CREDIT]->
				(creativeCredit)-[creditedMemberRel:HAS_CREATIVE_ENTITY]->
				(creditedMember:Person { uuid: creditedMemberUuid })
				WHERE
					creativeEntityRel.creditPosition IS NULL OR
					creativeEntityRel.creditPosition = creditedMemberRel.creditPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerCredits,
				cast,
				creativeEntityRel, creativeCredit,
				creativeEntity,
				creditedMember
				ORDER BY creditedMemberRel.memberPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerCredits,
				cast,
				creativeEntityRel, creativeCredit,
				creativeEntity,
				COLLECT(creditedMember { .name, .differentiator }) + [{}] AS creditedMembers

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeEntityRel, creativeCredit,
		creativeEntity,
		creditedMembers
		ORDER BY creativeEntityRel.creditPosition, creativeEntityRel.entityPosition

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredit.name AS creativeCreditName,
		COLLECT(
			CASE WHEN creativeEntity IS NULL
				THEN null
				ELSE creativeEntity { .model, .name, .differentiator, members: creditedMembers }
			END
		) AS creativeEntities

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCreditName,
		[creativeEntity IN creativeEntities | CASE creativeEntity.model WHEN 'COMPANY'
			THEN creativeEntity
			ELSE creativeEntity { .model, .name, .differentiator }
		END] + [{}] AS creativeEntities

	WITH production, material, venue, season, festival, subProductions, producerCredits, cast,
		COLLECT(
			CASE WHEN creativeCreditName IS NULL AND SIZE(creativeEntities) = 1
				THEN null
				ELSE { name: creativeCreditName, entities: creativeEntities }
			END
		) + [{ entities: [{}] }] AS creativeCredits

	OPTIONAL MATCH (production)-[:HAS_CREW_CREDIT]->(crewCredit:Credit)-[crewEntityRel:HAS_CREW_ENTITY]->(crewEntity)
		WHERE
			(crewEntity:Person AND crewEntityRel.creditedCompanyUuid IS NULL) OR
			crewEntity:Company

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewEntityRel, crewCredit,
		COLLECT(crewEntity {
			model: TOUPPER(HEAD(LABELS(crewEntity))),
			.name,
			.differentiator,
			creditedMemberUuids: crewEntityRel.creditedMemberUuids
		}) AS crewEntities

	UNWIND (CASE crewEntities WHEN [] THEN [null] ELSE crewEntities END) AS crewEntity

		UNWIND (COALESCE(crewEntity.creditedMemberUuids, [null])) AS creditedMemberUuid

			OPTIONAL MATCH (production)-[:HAS_CREW_CREDIT]->(crewCredit)-[creditedMemberRel:HAS_CREW_ENTITY]->
				(creditedMember:Person { uuid: creditedMemberUuid })
				WHERE
					crewEntityRel.creditPosition IS NULL OR
					crewEntityRel.creditPosition = creditedMemberRel.creditPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerCredits,
				cast,
				creativeCredits,
				crewEntityRel, crewCredit,
				crewEntity,
				creditedMember
				ORDER BY creditedMemberRel.memberPosition

			WITH
				production,
				material,
				venue,
				season,
				festival,
				subProductions,
				producerCredits,
				cast,
				creativeCredits,
				crewEntityRel, crewCredit,
				crewEntity,
				COLLECT(creditedMember { .name, .differentiator }) + [{}] AS creditedMembers

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewEntityRel, crewCredit,
		crewEntity,
		creditedMembers
		ORDER BY crewEntityRel.creditPosition, crewEntityRel.entityPosition

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewCredit.name AS crewCreditName,
		COLLECT(
			CASE WHEN crewEntity IS NULL
				THEN null
				ELSE crewEntity { .model, .name, .differentiator, members: creditedMembers }
			END
		) AS crewEntities

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewCreditName,
		[crewEntity IN crewEntities | CASE crewEntity.model WHEN 'COMPANY'
			THEN crewEntity
			ELSE crewEntity { .model, .name, .differentiator }
		END] + [{}] AS crewEntities

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		COLLECT(
			CASE WHEN crewCreditName IS NULL AND SIZE(crewEntities) = 1
				THEN null
				ELSE { name: crewCreditName, entities: crewEntities }
			END
		) + [{ entities: [{}] }] AS crewCredits

	OPTIONAL MATCH (production)-[reviewRel:HAS_REVIEW]->(review:Review)

	OPTIONAL MATCH (publication:Company)<-[:HAS_PUBLICATION]-(review)-[:HAS_CRITIC]->(critic:Person)

	WITH
		production,
		material,
		venue,
		season,
		festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewCredits,
		review,
		publication,
		critic
		ORDER BY reviewRel.position

	RETURN
		production.uuid AS uuid,
		production.name AS name,
		production.subtitle AS subtitle,
		production.startDate AS startDate,
		production.pressDate AS pressDate,
		production.endDate AS endDate,
		{ name: COALESCE(material.name, ''), differentiator: COALESCE(material.differentiator, '') } AS material,
		{ name: COALESCE(venue.name, ''), differentiator: COALESCE(venue.differentiator, '') } AS venue,
		{ name: COALESCE(season.name, ''), differentiator: COALESCE(season.differentiator, '') } AS season,
		{ name: COALESCE(festival.name, ''), differentiator: COALESCE(festival.differentiator, '') } AS festival,
		subProductions,
		producerCredits,
		cast,
		creativeCredits,
		crewCredits,
		COLLECT(
			CASE WHEN review IS NULL
				THEN null
				ELSE {
					url: review.url,
					date: review.date,
					publication: publication { .name, .differentiator },
					critic: critic { .name, .differentiator }
				}
			END
		) + [{}] AS reviews
`;
