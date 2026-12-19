/** @type {import('@markuplint/ml-config').Config} */
export default {
	extends: ['@w0s/markuplint-config'],
	overrideMode: 'merge',
	overrides: {
		'demo/**/*.html': {
			rules: {
				'require-adjacent-popover': false, // 非表示ボタンはトリガー要素と離れていても問題ない
			},
			nodeRules: [
				{
					selector: 'dl',
					rules: {
						'require-element': false,
					},
				},
				{
					selector: 'div',
					rules: {
						'require-attr': false,
					},
				},
				{
					selector: 'abbr',
					rules: {
						'no-restricted-attr': {
							options: {
								disallowAttrs: false,
							},
						},
					},
				},
				{
					selector: 'iframe',
					rules: {
						'require-attr': false,
					},
				},
				{
					selector: 'thead th',
					rules: {
						'require-attr': false,
					},
				},
				{
					selector: 'tbody th',
					rules: {
						'require-attr': false,
					},
				},
			],
		},
		'demo/reset-iframe.html': {
			rules: {
				'require-h1': false,
			},
		},
		'demo/reset.html': {
			rules: {
				'no-duplicate-h1': false,
				'no-skipped-heading-level': false,
			},
		},
	},
};
