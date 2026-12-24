<?php
namespace BusinessReview;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Removes what 1.0.23 and earlier left in the database and nothing reads any more. It never touches the
// saved reviews (`grbb` posts), the API keys (`grbb_apis`) or this plugin's own settings.
class LegacyData {

	const VERSION_OPTION = 'business_review_db_version';
	const VERSION        = '1';

	// Once per version. Running it again changes nothing.
	public static function upgrade() {
		if ( self::VERSION === get_option( self::VERSION_OPTION ) ) {
			return;
		}
		self::delete();
		// Reviews cached before they were cleaned on arrival are fetched again.
		Api::deleteCache();
		update_option( self::VERSION_OPTION, self::VERSION );
	}

	public static function delete() {
		foreach ( [ 'grbb_api_errors', 'grbb_is_premium', 'business-review-opt_in', 'business-review-marketing-allowed', 'business-review-redirect' ] as $option ) {
			delete_option( $option );
		}
		delete_metadata( 'user', 0, 'grbb_bfcm_2026_dismissed', '', true );
		self::deleteOptIn();
	}

	// Other bPlugins plugins keep their entries in the same option, and share the site ID.
	private static function deleteOptIn() {
		$accounts = get_option( 'fs_lite_accounts' );
		if ( ! is_array( $accounts ) ) {
			return;
		}

		$left = $accounts;
		foreach ( $left as $type => $entries ) {
			if ( is_array( $entries ) ) {
				unset( $left[ $type ]['business-review'] );
			}
		}
		if ( $left === $accounts ) {
			return;
		}

		if ( array_filter( $left ) ) {
			update_option( 'fs_lite_accounts', $left, false );
		} else {
			delete_option( 'fs_lite_accounts' );
			delete_option( 'fs_lite_unique_id' );
		}
	}
}
