const { config } = await import(process.env.N8N_NODE_CLI_ESLINT_CONFIG ?? '@n8n/node-cli/eslint');

export default [
	...config,
	{
		ignores: ['scripts/**'],
	},
	{
		rules: {
			'n8n-nodes-base/node-dirname-against-convention': 'off',
			'n8n-nodes-base/node-param-options-type-unsorted-items': 'off',
			'n8n-nodes-base/node-param-multi-options-type-unsorted-items': 'off',
			'n8n-nodes-base/node-param-collection-type-unsorted-items': 'off',
			'@n8n/community-nodes/options-sorted-alphabetically': 'off',
		},
	},
	{
		files: ['nodes/MightyCallDomainNode.ts'],
		rules: {
			'@n8n/community-nodes/require-continue-on-fail': 'off',
		},
	},
	{
		files: ['nodes/MightyCall.node.ts'],
		rules: {
			'n8n-nodes-base/node-dirname-against-convention': 'off',
			'n8n-nodes-base/node-param-description-boolean-without-whether': 'off',
			'@n8n/community-nodes/no-deprecated-workflow-functions': 'off',
			'@n8n/community-nodes/no-restricted-globals': 'off',
			'@n8n/community-nodes/require-node-api-error': 'off',
			'@n8n/community-nodes/missing-paired-item': 'off',
			'@n8n/community-nodes/node-operation-error-itemindex': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
		},
	},
];
