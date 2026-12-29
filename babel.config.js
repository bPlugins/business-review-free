// bpl-tools strings get this plugin's text domain, and every JS string goes to languages/business-review-js.pot while it builds (see ../bpl-tools/i18n/readme.md).
// languages/ is not in git, so a fresh clone needs it made before makepot writes there.
require('fs').mkdirSync(require('path').join(__dirname, 'languages'), { recursive: true });

// The class of the library's dropdowns. They open outside the block's settings, so they get this plugin's own name
// (its styles are renamed in webpack.config.js).
const renameDropdown = () => ({
	visitor: {
		StringLiteral: ({ node }) => {
			if ('bPlDropdownPopover' === node.value) {
				node.value = 'grbbDropdownPopover';
				delete node.extra;
			}
		}
	}
});

// Marks JSX and the library's shared SVGSanitizer as free of side effects, so the minifier drops the icons and
// helpers this plugin imports with a library file but never uses.
const markPure = () => ({
	visitor: {
		Program: {
			exit: program => program.traverse({
				CallExpression: ({ node }) => {
					if ('createElement' === node.callee.name) {
						addPure(node);
					}
				},
				NewExpression: ({ node }) => {
					if ('SVGSanitizer' === node.callee.name) {
						addPure(node);
					}
				}
			})
		}
	}
});
const addPure = node => {
	node.leadingComments = [...(node.leadingComments || []), { type: 'CommentBlock', value: '#__PURE__' }];
};

module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		renameDropdown,
		markPure,
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'business-review' }],
		['@wordpress/babel-plugin-makepot', { output: 'languages/business-review-js.pot' }]
	]
};
