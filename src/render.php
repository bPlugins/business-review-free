<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$business_review_id = wp_unique_id( 'business-review-' );
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id="<?php echo esc_attr( $business_review_id ); ?>" data-attributes="<?php echo esc_attr( wp_json_encode( $attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>"></div>
