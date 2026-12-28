<?php
/**
 * Plugin Name: Business Reviews – build trust with real customer feedback
 * Plugin URI: https://bplugins.com/products/business-reviews/
 * Description: Display your Google, Facebook and Yelp business reviews in your posts and pages.
 * Version: 1.2.1
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv2 or later
 * License URI: http://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: business-review
 */

namespace BusinessReview;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Business Reviews Pro is a separate plugin that loads before this one and has everything this one has.
// While Pro is loaded, this plugin stands aside, so the two never clash.
if ( function_exists( 'grbb_fs' ) ) {
	return;
}

define( 'BUSINESS_REVIEW_VERSION', '1.2.1' );
define( 'BUSINESS_REVIEW_FILE', __FILE__ );
define( 'BUSINESS_REVIEW_DIR', plugin_dir_url( __FILE__ ) );
define( 'BUSINESS_REVIEW_DIR_PATH', plugin_dir_path( __FILE__ ) );
define( 'BUSINESS_REVIEW_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );

// The classes are in their own files: PHP would declare a class written here even when the check above returns.
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/pro-handoff.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/grbb-fs.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/legacy-data.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/api/BusinessReviewAPI.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/custom-post.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/admin-menu.php';
require_once BUSINESS_REVIEW_DIR_PATH . 'includes/plugin.php';

Plugin::get_instance();
