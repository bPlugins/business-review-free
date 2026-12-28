import { __, sprintf } from '@wordpress/i18n';

import data from '../data.json';

// Prices come from ../data.json, which is bundled with the plugin: these pages send no request.
export const { moneyBackDays, pricing } = data;

export const freeFeatures = [
	__('Reviews from Google, Facebook and Yelp', 'business-review'),
	__('Choose which platforms to show, and in which order', 'business-review'),
	__('Default, Grid 1, Grid 2 and Grid 3 layouts', 'business-review'),
	__('Columns for each device, column gap and row gap', 'business-review'),
	__('Wrapper background and padding', 'business-review'),
	__('Card colors, borders, radius and shadows', 'business-review'),
	__('Reviewer picture padding, border and background', 'business-review'),
	__('Name, time, review text and rating icon colors', 'business-review'),
	__('Show or hide the picture, name, time, icon, rating and review text', 'business-review'),
	__('Shortcode for any post, page or widget area', 'business-review'),
	__('Google review language and translation', 'business-review')
];

export const proOnlyFeatures = [
	__('Grid 4, Masonry and Carousel layouts', 'business-review'),
	__('Reviews as toast pop-ups, with position, duration and animation', 'business-review'),
	__('Typography controls for the name, time, review text and "Posted on" line', 'business-review'),
	__('Review text limit with a Show More button', 'business-review')
];

// A plain link to the checkout page; it opens only when the user clicks it.
export const checkoutUrl = (licenses = 1) => `https://checkout.freemius.com/product/${data.productId}/plan/${data.planId}/?billing_cycle=lifetime&licenses=${licenses || 'unlimited'}`;

export const lowestPrice = Math.min(...pricing.map(p => p.price));

export const formatPrice = n => Number.isInteger(n) ? String(n) : n.toFixed(2);

export const planLabels = licenses => {
	if (!licenses) {
		return { title: __('Unlimited Sites', 'business-review'), audience: __('For agencies & enterprise', 'business-review') };
	}
	if (1 === licenses) {
		return { title: __('Single Site', 'business-review'), audience: __('For solo creators', 'business-review') };
	}
	return {
		/* translators: %d: Number of sites. */
		title: sprintf(__('%d Sites', 'business-review'), licenses),
		audience: __('For freelancers', 'business-review')
	};
};

export const checkIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><polyline points='20 6 9 17 4 12' /></svg>;
export const crossIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='18' y1='6' x2='6' y2='18' /><line x1='6' y1='6' x2='18' y2='18' /></svg>;
export const searchIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><circle cx='11' cy='11' r='7' /><line x1='21' y1='21' x2='16.65' y2='16.65' /></svg>;
export const chevronIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='6 9 12 15 18 9' /></svg>;
export const shieldIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M12 2L4 6v6c0 5 3.5 9.6 8 10 4.5-.4 8-5 8-10V6l-8-4z' /><polyline points='9 12 11 14 15 10' /></svg>;
export const refreshIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='23 4 23 10 17 10' /><polyline points='1 20 1 14 7 14' /><path d='M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15' /></svg>;
export const chatIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z' /></svg>;
export const cardIcon = <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><rect x='2' y='5' width='20' height='14' rx='2' /><line x1='2' y1='10' x2='22' y2='10' /></svg>;
