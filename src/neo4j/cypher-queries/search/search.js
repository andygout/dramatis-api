export default () => `
	CALL db.index.fulltext.queryNodes('names', $searchTerm)

	YIELD node, score

	RETURN
		TOUPPER(REPLACE(apoc.text.snakeCase(HEAD(LABELS(node))), '-', '_')) AS model,
		node.uuid AS uuid,
		node.name AS name

	LIMIT 10
`;
