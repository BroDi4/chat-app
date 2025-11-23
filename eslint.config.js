import antfu from '@antfu/eslint-config';

export default antfu({
	type: 'app',
	typescript: true,
	react: true,
	stylistic: false,
	rules: {
		'perfectionist/sort-imports': [
			'error',
			{
				order: 'asc',
				type: 'alphabetical',
				groups: [
					'type',
					'builtin',
					'react',
					'external',
					['internal', 'parent', 'sibling'],
					'object',
					'style',
					'side-effect',
					'side-effect-style',
					'index',
				],
				customGroups: [
					{
						groupName: 'react',
						elementNamePattern: ['^react$', '^react-.+'],
					},
				],
				newlinesBetween: 'always',
			},
		],
	},
	ignores: ['**/*.md'],
});
