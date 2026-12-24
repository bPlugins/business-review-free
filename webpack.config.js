const path = require('path');
const { NormalModuleReplacementPlugin } = require('webpack');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const DependencyExtractionWebpackPlugin = require('@wordpress/dependency-extraction-webpack-plugin');
const ESLintPlugin = require('eslint-webpack-plugin');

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

/**
 * Drops the rules of the shared styles (bpl-tools, read-only here) that no markup in this plugin uses:
 * sale notices, the video pop-up, the old date picker, and the block icon colour (this plugin's icon has
 * no `bPlBlockIcon` class, so the rule only reached other plugins' icons).
 */
class DropUnusedCss {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const postcss = require('postcss');
		const unused = /\.(?:onSale|bPlNowEditing|rateUs|pricingSave|fcSave|bPlVideoModal\w*|bPlBlockIcon|CalendarDay\w*|DayPickerNavigation\w*)(?![\w-])/;
		const unusedKeyframes = /^bPlVideo(?:FadeIn|Pop)$/;

		compiler.hooks.thisCompilation.tap('DropUnusedCss', compilation => {
			compilation.hooks.processAssets.tap({ name: 'DropUnusedCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 3 }, assets => {
				['index.css', 'admin-dashboard.css'].filter(name => assets[name]).forEach(name => {
					const root = postcss.parse(assets[name].source().toString());
					root.walkRules(rule => {
						const used = rule.selectors.filter(selector => !unused.test(selector));
						if (!used.length) {
							rule.remove();
						} else if (used.length < rule.selectors.length) {
							rule.selectors = used;
						}
					});
					root.walkAtRules(atRule => {
						if ((/keyframes$/.test(atRule.name) && unusedKeyframes.test(atRule.params)) || (atRule.nodes && !atRule.nodes.length)) {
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

// The dashboard's two upgrade links use a plain arrow, not the library's padlock and crown.
const neutralUpgradeIcons = new NormalModuleReplacementPlugin(/^(?:\.\.\/)+utils\/icons$/, resource => {
	if (/[\\/]bpl-tools[\\/]Admin[\\/](?:Header|Welcome[\\/]Overview)[\\/]index\.js$/.test(resource.contextInfo.issuer)) {
		resource.request = path.resolve(__dirname, 'src/admin/utils/upgradeIcons.js');
	}
});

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
		neutralUpgradeIcons,
		new AssetPhpAbspathGuard()
	],
	optimization: {}
};
