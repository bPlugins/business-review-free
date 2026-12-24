<?php
namespace BusinessReview;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Business Reviews Pro (1.0.20) looks for grbb_fs() to tell that this plugin is loaded. When Pro is
// activated while this plugin is active, Pro calls grbb_fs()->set_basename(): this plugin then
// deactivates itself (never Pro), as earlier versions did. It does nothing else.
class ProHandoff {
	public function set_basename( $is_premium = true, $file = '' ) {
		if ( ! function_exists( 'deactivate_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		deactivate_plugins( plugin_basename( BUSINESS_REVIEW_FILE ) );
	}

	public function can_use_premium_code() {
		return false;
	}
}
