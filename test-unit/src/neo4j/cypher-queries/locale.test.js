import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import * as cypherQueriesLocale from '../../../../src/neo4j/cypher-queries/locale/index.js';
import removeExcessWhitespace from '../../../test-helpers/remove-excess-whitespace.js';

describe('Cypher Queries Locale module', () => {
	describe('getCreateQuery function', () => {
		it('returns requisite query', () => {
			const result = cypherQueriesLocale.getCreateQuery();

			const compactedResult = removeExcessWhitespace(result);

			const startSegment = removeExcessWhitespace(`
				CREATE (locale:Locale {
					uuid: $uuid,
					name: $name,
					differentiator: $differentiator
				})
			`);

			const middleSegment = removeExcessWhitespace(`WITH locale`);

			const endSegment = removeExcessWhitespace(`
				RETURN
					locale.uuid AS uuid,
					locale.name AS name,
					locale.differentiator AS differentiator,
					{
						name: COALESCE(surLocale.name, ''),
						differentiator: COALESCE(surLocale.differentiator, '')
					} AS surLocale
			`);

			assert.equal(compactedResult.startsWith(startSegment), true);
			assert.equal(compactedResult.includes(middleSegment), true);
			assert.equal(compactedResult.endsWith(endSegment), true);
		});
	});

	describe('getUpdateQuery function', () => {
		it('returns requisite query', () => {
			const result = cypherQueriesLocale.getUpdateQuery();

			const compactedResult = removeExcessWhitespace(result);

			const startSegment = removeExcessWhitespace(`
				MATCH (locale:Locale { uuid: $uuid })

				OPTIONAL MATCH (:Locale)-[surLocaleRel:CONTAINS]->(locale)

				DELETE surLocaleRel

				WITH DISTINCT locale

				SET
					locale.name = $name,
					locale.differentiator = $differentiator
			`);

			const middleSegment = removeExcessWhitespace(`WITH locale`);

			const endSegment = removeExcessWhitespace(`
				RETURN
					locale.uuid AS uuid,
					locale.name AS name,
					locale.differentiator AS differentiator,
					{
						name: COALESCE(surLocale.name, ''),
						differentiator: COALESCE(surLocale.differentiator, '')
					} AS surLocale
			`);

			assert.equal(compactedResult.startsWith(startSegment), true);
			assert.equal(compactedResult.includes(middleSegment), true);
			assert.equal(compactedResult.endsWith(endSegment), true);
		});
	});
});
