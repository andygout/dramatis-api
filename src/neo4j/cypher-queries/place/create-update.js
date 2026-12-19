import { getEditQuery } from './index.js';
import { ACTIONS } from '../../../utils/constants.js';

const getCreateUpdateQuery = (action) => {
	const createUpdateQueryOpeningMap = {
		[ACTIONS.CREATE]: `
			CREATE (place:Place {
				uuid: $uuid,
				name: $name,
				differentiator: $differentiator
			})
		`,
		[ACTIONS.UPDATE]: `
			MATCH (place:Place { uuid: $uuid })

			OPTIONAL MATCH (:Place)-[surPlaceRel:CONTAINS]->(place)

			DELETE surPlaceRel

			WITH DISTINCT place

			SET
				place.name = $name,
				place.differentiator = $differentiator
		`
	};

	return `
		${createUpdateQueryOpeningMap[action]}

		WITH place

		OPTIONAL MATCH (existingSurPlace:Place { name: $surPlace.name })
			WHERE
				(
					$surPlace.differentiator IS NULL AND
					existingSurPlace.differentiator IS NULL
				) OR (
					$surPlace.differentiator = existingSurPlace.differentiator
				)

		OPTIONAL CALL (existingSurPlace, place) {
			WITH existingSurPlace, place
			WHERE NOT ($surPlace.name IS NULL)

			MERGE (surPlace:Place {
				uuid: COALESCE(existingSurPlace.uuid, $surPlace.uuid),
				name: $surPlace.name
			})
				ON CREATE SET surPlace.differentiator = $surPlace.differentiator

			CREATE (surPlace)-[:CONTAINS]->(place)

			RETURN surPlace
		}

		WITH place

		${getEditQuery()}
	`;
};

const getCreateQuery = () => getCreateUpdateQuery(ACTIONS.CREATE);

const getUpdateQuery = () => getCreateUpdateQuery(ACTIONS.UPDATE);

export { getCreateQuery, getUpdateQuery };
