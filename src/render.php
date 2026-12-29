<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$business_review_id = wp_unique_id( 'business-review-' );
// Only what view.js reads. The other attributes in block.json belong to Business Reviews Pro and stay in the post.
$business_review_keys = [ 'layout', 'columns', 'columnGap', 'rowGap', 'isReviewType', 'reviewPosition', 'isProfileImg', 'isName', 'isTime', 'isIcon', 'isRatting', 'isDescription', 'wrapperBgColor', 'wrapperPadding', 'cardBackground', 'cardPadding', 'cardBorder', 'cardRadius', 'cardShadow', 'cardHoverShadow', 'secondaryBg', 'quoteIconColor', 'nameColor', 'nameHoverColor', 'imgBgColor', 'imgPadding', 'imgBorder', 'imgRadius', 'imgShadow', 'timeColor', 'reviewTextColor', 'ratingIconColors', 'postedTextColor', 'postedAuthorColor' ];
$business_review_json = wp_json_encode( array_intersect_key( $attributes, array_flip( $business_review_keys ) ), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_FORCE_OBJECT );
// Lists are written as objects, so every bracket left is text: escaped, so that WordPress does not run it as a shortcode.
$business_review_json = str_replace( [ '[', ']' ], [ '\\u005B', '\\u005D' ], (string) $business_review_json );
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id="<?php echo esc_attr( $business_review_id ); ?>" data-attributes="<?php echo esc_attr( $business_review_json ); ?>"></div>
