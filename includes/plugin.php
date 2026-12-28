<?php
namespace BusinessReview;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Plugin {

	private static $instance;

	public static function get_instance() {
		if ( ! self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	private function __construct() {
		new CustomPost();

		add_action( 'init', [ $this, 'onInit' ] );
		add_action( 'init', [ $this, 'registerSetting' ] );
		add_action( 'admin_init', [ LegacyData::class, 'upgrade' ] );
		// New keys: the reviews fetched with the old ones are no longer shown.
		add_action( 'update_option_grbb_apis', [ Api::class, 'deleteCache' ], 10, 0 );
		add_action( 'enqueue_block_assets', [ $this, 'enqueueBlockAssets' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueSidebar' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		add_filter( 'render_block_data', [ $this, 'checkAlign' ] );
		add_filter( 'plugin_action_links', [ $this, 'pluginActionLinks' ], 10, 2 );
		add_filter( 'plugin_row_meta', [ $this, 'pluginRowMeta' ], 10, 2 );
	}

	public function onInit() {
		register_block_type( BUSINESS_REVIEW_DIR_PATH . 'build' );
	}

	// WordPress prints the saved alignment as a class. Older versions (6.5) do not check it against block.json's list.
	public function checkAlign( $block ) {
		if ( 'grbb/business-review' === ( $block['blockName'] ?? '' ) && ! in_array( $block['attrs']['align'] ?? null, [ 'wide', 'full' ], true ) ) {
			unset( $block['attrs']['align'] );
		}
		return $block;
	}

	// The API keys and the Facebook connection. Kept under its old name: Business Reviews Pro reads it too.
	// Only administrators can read or change it through the REST API (/wp/v2/settings).
	public function registerSetting() {
		register_setting( 'grbb_apis', 'grbb_apis', [
			'show_in_rest'      => [
				'name'   => 'grbb_apis',
				'schema' => [ 'type' => 'string' ],
			],
			'type'              => 'string',
			'default'           => '',
			'sanitize_callback' => [ $this, 'sanitizeApis' ],
		] );
	}

	// A JSON object of plain values. Keys this plugin does not use are kept (cleaned), because
	// Business Reviews Pro keeps its settings in the same option.
	public function sanitizeApis( $value ) {
		$data = json_decode( (string) $value, true );
		if ( ! is_array( $data ) ) {
			return '';
		}
		return wp_json_encode( self::sanitizeApiValues( $data ) );
	}

	private static function sanitizeApiValues( array $data ) {
		$clean = [];
		foreach ( $data as $key => $item ) {
			$key = preg_replace( '/[^A-Za-z0-9_\-]/', '', (string) $key );
			if ( '' === $key ) {
				continue;
			}
			if ( is_array( $item ) ) {
				$clean[ $key ] = self::sanitizeApiValues( $item );
			} elseif ( 'fbAccessToken' === $key || 'fbPageAccessToken' === $key ) {
				$clean[ $key ] = Api::cleanToken( $item );
			} elseif ( 'pageID' === $key ) {
				$clean[ $key ] = Api::cleanPageId( $item );
			} elseif ( is_bool( $item ) || is_int( $item ) || is_float( $item ) ) {
				$clean[ $key ] = $item;
			} elseif ( 'yelpBusinessURL' === $key ) {
				$clean[ $key ] = esc_url_raw( (string) $item, [ 'http', 'https' ] );
			} elseif ( null !== $item ) {
				$clean[ $key ] = sanitize_text_field( (string) $item );
			}
		}
		return $clean;
	}

	// What the block's editor and front-end scripts need: the AJAX URL, and a nonce for logged-in users.
	public static function scriptData() {
		return [
			'ajaxUrl' => admin_url( 'admin-ajax.php' ),
			'nonce'   => is_user_logged_in() ? wp_create_nonce( Api::NONCE_ACTION ) : '',
		];
	}

	// The "Business Review" sidebar opens in the post editor and the site editor, for administrators only:
	// it saves the site's API keys. The widgets screen and the Customizer have no place for it.
	private static function hasSidebar() {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		return $screen && in_array( $screen->base, [ 'post', 'site-editor' ], true ) && current_user_can( 'manage_options' );
	}

	// Its own script, so that the block's script does not load the post editor's packages everywhere.
	public function enqueueSidebar() {
		if ( ! self::hasSidebar() ) {
			return;
		}
		$asset = require BUSINESS_REVIEW_DIR_PATH . 'build/sidebar.asset.php';
		$deps  = array_merge( $asset['dependencies'], [ generate_block_asset_handle( 'grbb/business-review', 'editorScript' ), 'wp-api', 'wp-editor' ] );
		if ( ! is_wp_version_compatible( '6.6' ) ) {
			// Before WordPress 6.6 each editor has its own sidebar component.
			$deps[] = 'site-editor' === get_current_screen()->base ? 'wp-edit-site' : 'wp-edit-post';
		}
		wp_enqueue_script( 'business-review-sidebar', BUSINESS_REVIEW_DIR . 'build/sidebar.js', array_unique( $deps ), $asset['version'], true );
		wp_set_script_translations( 'business-review-sidebar', 'business-review', BUSINESS_REVIEW_DIR_PATH . 'languages' );
	}

	public function enqueueBlockAssets() {
		static $done = false;
		if ( $done ) {
			return;
		}
		$done = true;

		foreach ( [ 'editorScript', 'viewScript' ] as $field ) {
			$handle = generate_block_asset_handle( 'grbb/business-review', $field );
			if ( ! wp_script_is( $handle, 'registered' ) ) {
				continue;
			}
			$data = self::scriptData();
			if ( 'editorScript' === $field ) {
				$data['hasSidebar'] = self::hasSidebar();
				if ( ! $data['hasSidebar'] && current_user_can( 'manage_options' ) && ! Api::hasKeys() ) {
					// Where to add the keys, on screens without the sidebar.
					$data['setupUrl'] = admin_url( 'post-new.php?post_type=grbb' );
				}
			}
			wp_add_inline_script( $handle, 'window.businessReviewData = ' . wp_json_encode( $data ) . ';', 'before' );
		}
	}

	// The "Copy shortcode" field in the All Reviews list.
	public function adminEnqueueScripts( $hook ) {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( 'edit.php' !== $hook || ! $screen || CustomPost::POST_TYPE !== $screen->post_type ) {
			return;
		}
		wp_enqueue_style( 'business-review-admin', BUSINESS_REVIEW_ASSETS_DIR . 'css/admin.css', [], BUSINESS_REVIEW_VERSION );
		wp_enqueue_script( 'business-review-admin', BUSINESS_REVIEW_ASSETS_DIR . 'js/admin.js', [ 'wp-i18n' ], BUSINESS_REVIEW_VERSION, true );
		wp_set_script_translations( 'business-review-admin', 'business-review', BUSINESS_REVIEW_DIR_PATH . 'languages' );
	}

	public function pluginActionLinks( $links, $file ) {
		if ( plugin_basename( BUSINESS_REVIEW_FILE ) === $file ) {
			$links['business-review-dashboard'] = sprintf(
				'<a href="%s">%s</a>',
				esc_url( admin_url( 'edit.php?post_type=grbb&page=business-review' ) ),
				esc_html__( 'Help & Demos', 'business-review' )
			);
			$links['business-review-pro'] = sprintf(
				'<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>',
				esc_url( 'https://bplugins.com/products/business-reviews/pricing/' ),
				esc_html__( 'Business Reviews Pro', 'business-review' )
			);
		}
		return $links;
	}

	public function pluginRowMeta( $links, $file ) {
		if ( plugin_basename( BUSINESS_REVIEW_FILE ) === $file ) {
			$links[] = sprintf( '<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>', esc_url( 'https://bplugins.com/docs/business-reviews/' ), esc_html__( 'Docs & FAQs', 'business-review' ) );
			$links[] = sprintf( '<a href="%s">%s</a>', esc_url( admin_url( 'edit.php?post_type=grbb&page=business-review#/demos' ) ), esc_html__( 'Demos', 'business-review' ) );
		}
		return $links;
	}
}
