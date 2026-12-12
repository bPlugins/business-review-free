// bpl-tools strings get this plugin's text domain, and every JS string goes to languages/business-review-js.pot while it builds (see ../bpl-tools/i18n/readme.md).
// languages/ is not in git, so a fresh clone needs it made before makepot writes there.
require('fs').mkdirSync(require('path').join(__dirname, 'languages'), { recursive: true });

module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'business-review' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/business-review-js.pot' }]
	]
};
