const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const DependencyExtractionWebpackPlugin = require('@wordpress/dependency-extraction-webpack-plugin');
const ESLintPlugin = require('eslint-webpack-plugin');

// The minifier wp-scripts uses.
const TerserPlugin = defaultConfig.optimization.minimizer[0].constructor;

// WordPress 6.6+ ships the JSX runtime as `react-jsx-runtime`; this wp-scripts version would bundle a copy.
const isJsxRuntime = request => 'react/jsx-runtime' === request || 'react/jsx-dev-runtime' === request;

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return 'DependencyExtractionWebpackPlugin' !== p?.constructor?.name;
});

plugins.push(new DependencyExtractionWebpackPlugin({
	requestToExternal: request => (isJsxRuntime(request) ? 'ReactJSXRuntime' : undefined),
	requestToHandle: request => (isJsxRuntime(request) ? 'react-jsx-runtime' : undefined),
}));

/**
 * Takes the Google Fonts `@import` out of the built CSS.
 *
 * The shared dashboard styles (bpl-tools, read-only here) import Lato and Roboto from
 * fonts.googleapis.com. The dashboard then uses the system font stack, and no admin page asks
 * Google for anything.
 */
class StripGoogleFontsImport {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('StripGoogleFontsImport', compilation => {
			compilation.hooks.processAssets.tap({ name: 'StripGoogleFontsImport', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, assets => {
				Object.keys(assets).filter(name => name.endsWith('.css')).forEach(name => {
					const css = assets[name].source().toString();
					const stripped = css.replace(/@import\s+url\(\s*["']?https?:\/\/fonts\.googleapis\.com[^)]*\)\s*;?/g, '');

					if (stripped !== css) {
						compilation.updateAsset(name, new sources.RawSource(stripped));
					}
				});
			});
		});
	}
}

// Classes of the shared styles (bpl-tools, read-only here) that no markup in this plugin has: sale notices, the video
// pop-up, date pickers, media areas, layout helpers, loading states and controls this plugin does not use.
const UNUSED_CLASSES = {
	'index.css': [
		'onSale', 'bPlNowEditing', 'rateUs', 'bPlBlockIcon', 'CalendarDay\\w*', 'DayPickerNavigation\\w*', 'components-datetime\\w*',
		'bPlGap\\d+', 'bPlM[LR]\\d+', 'bPlMT(?:3|30|35)', 'bPlMB(?:3|15|20|30|35)', 'flex[1-6]',
		'bPlAutoTab', 'mini', 'small', 'bPlInspectorInfo', 'bPlToolbar', 'bPlUrlInput', 'bPlColorPopover', 'bPlCustomPopover\\w+',
		'bPlMediaArea', 'bPlMediaPlaceholder', 'bplMediaAreaErrorMessage', 'media(?:Button|Delete|Image|AreaContainer|PlusBtn\\w+)',
		'addItem', 'duplicateItem', 'removeItem', 'itemAction', 'bplItemTitle', 'helpItem', 'helpTooltip',
		'components-(?:checkbox|radio)-control[\\w-]*', 'css-\\w+-\\w+'
	],
	'admin-dashboard.css': [
		'pricingSave', 'fcSave', 'bPlVideoModal\\w*', 'bPlDashboard(?:Buttons|Container|DemosGallery|FeatureCompareLoading|PricingLoading)',
		'(?:fc|pricing)Cycle(?:Wrap)?', 'fcSpinner', 'pricing(?:Empty|FeatureCheck|LicenseBtn|LicenseSwitcher|LoadingSpinner|MultiPlanFeatures|Suffix)',
		'size-(?:small|medium)', 'variant-(?:danger|secondary)', 'variant-primary\\.(?:outline|white)', 'toolbar \\.actions'
	]
};

/**
 * Drops the rules above, then any @keyframes that no remaining rule plays.
 */
class DropUnusedCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const postcss = require('postcss');

		compiler.hooks.thisCompilation.tap('DropUnusedCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'DropUnusedCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 3 }, assets => {
				Object.keys(UNUSED_CLASSES).filter(name => assets[name]).forEach(name => {
					const unused = new RegExp(`\\.(?:${UNUSED_CLASSES[name].join('|')})(?![\\w-])`);
					const root = postcss.parse(assets[name].source().toString());
					root.walkRules(rule => {
						// A class inside :not() is one the element does not have.
						const used = rule.selectors.filter(selector => !unused.test(selector.replace(/:not\([^)]*\)/g, '')));
						if (!used.length) {
							rule.remove();
						} else if (used.length < rule.selectors.length) {
							rule.selectors = used;
						}
					});

					const animations = [];
					root.walkDecls(/^(?:-webkit-)?animation(?:-name)?$/, decl => {
						animations.push(...decl.value.split(/[\s,]+/));
					});
					root.walkAtRules(atRule => {
						if ((/keyframes$/.test(atRule.name) && !animations.includes(atRule.params)) || (atRule.nodes && !atRule.nodes.length)) {
							atRule.remove();
						}
					});
					compilation.updateAsset(name, new sources.RawSource(root.toString()));
				});
			});
		});
	}
}

/**
 * Limits the shared editor styles to this plugin's own settings: its panels, inside `.grbbInspector`, and its dropdowns,
 * which WordPress prints elsewhere on the page (babel.config.js gives them the class `grbbDropdownPopover`).
 * `:where()` keeps each selector's weight. Other bPlugins blocks bring their own copy of these styles.
 */
class ScopeSharedEditorCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const postcss = require('postcss');

		compiler.hooks.thisCompilation.tap('ScopeSharedEditorCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'ScopeSharedEditorCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 4 }, assets => {
				if (!assets['index.css']) {
					return;
				}
				const root = postcss.parse(assets['index.css'].source().toString().replace(/\.bPlDropdownPopover(?![\w-])/g, '.grbbDropdownPopover'));
				root.walkRules(rule => {
					if (/keyframes$/.test(rule.parent.name || '')) {
						return;
					}
					rule.selectors = rule.selectors.map(selector => /grbb/.test(selector) ? selector : `:where(.grbbInspector,.grbbDropdownPopover) ${selector}`);
				});
				compilation.updateAsset('index.css', new sources.RawSource(root.toString()));
			});
		});
	}
}

/**
 * Gives the variables and animations of the shared dashboard styles this plugin's own names.
 */
class PrefixDashboardCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const postcss = require('postcss');

		compiler.hooks.thisCompilation.tap('PrefixDashboardCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'PrefixDashboardCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 5 }, assets => {
				if (!assets['admin-dashboard.css']) {
					return;
				}
				const css = assets['admin-dashboard.css'].source().toString();
				const root = postcss.parse(css.replace(/--bpl-dashboard-/g, '--grbb-dashboard-').replace(/--accent(?![\w-])/g, '--grbb-accent'));
				const names = {};
				root.walkAtRules(/keyframes$/, atRule => {
					names[atRule.params] = `grbb${atRule.params.replace(/^b[Pp]l/, '')}`;
					atRule.params = names[atRule.params];
				});
				root.walkDecls(/^(?:-webkit-)?animation(?:-name)?$/, decl => {
					decl.value = decl.value.replace(/[\w-]+/g, word => names[word] || word);
				});
				compilation.updateAsset('admin-dashboard.css', new sources.RawSource(root.toString()));
			});
		});
	}
}

/**
 * Puts the ABSPATH guard at the top of every generated `*.asset.php`.
 *
 * WordPress.org asks that no PHP file in a plugin can be opened directly by URL. wp-scripts writes these
 * files fresh on each build, so the guard is added here rather than by hand.
 */
class AssetPhpAbspathGuard {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const guard = "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ";

		compiler.hooks.thisCompilation.tap('AssetPhpAbspathGuard', compilation => {
			compilation.hooks.processAssets.tap({ name: 'AssetPhpAbspathGuard', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT }, assets => {
				Object.keys(assets).filter(name => name.endsWith('.asset.php')).forEach(name => {
					const php = assets[name].source().toString();

					if (php.startsWith('<?php ') && !php.includes("defined( 'ABSPATH' )")) {
						compilation.updateAsset(name, new sources.RawSource(guard + php.slice('<?php '.length)));
					}
				});
			});
		});
	}
}

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		sidebar: './src/sidebar.js',
		'admin-dashboard': './src/admin/dashboard.js',
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new StripGoogleFontsImport(),
		new DropUnusedCss(),
		new ScopeSharedEditorCss(),
		new PrefixDashboardCss(),
		new AssetPhpAbspathGuard()
	],
	optimization: {
		// Keeps the notes for translators, which `wp i18n make-pot` reads from build/. Licenses go to *.LICENSE.txt.
		minimizer: [new TerserPlugin({ terserOptions: { compress: { passes: 2 }, format: { comments: /translators:/i } } })]
	}
};
