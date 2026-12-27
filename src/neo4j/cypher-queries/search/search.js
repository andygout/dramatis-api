export default () => `
	MATCH (node)

	SEARCH node IN (
		FULLTEXT INDEX names
		FOR $searchTerm
		LIMIT 10
	)

	RETURN
		TOUPPER(REPLACE(apoc.text.snakeCase(HEAD(LABELS(node))), '-', '_')) AS model,
		node.uuid AS uuid,
		node.name AS name
`;
