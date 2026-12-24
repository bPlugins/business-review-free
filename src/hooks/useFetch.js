import { useEffect, useRef, useState } from 'react';

import { ajaxUrl } from '../utils/functions';

const PLATFORMS = ['facebook', 'google', 'yelp'];

// Asks this site for the reviews of the platforms the block shows, each one once.
const useFetch = (isReviewType) => {
	const enabled = PLATFORMS.filter(platform => isReviewType?.[platform]);

	const [reviews, setReviews] = useState({});
	const [loading, setLoading] = useState(enabled.length > 0);

	const requested = useRef([]);
	const pending = useRef(0);
	const round = useRef(0);

	const load = async (platforms) => {
		const current = round.current;
		requested.current = [...requested.current, ...platforms];
		pending.current++;
		setLoading(true);

		try {
			const res = await fetch(ajaxUrl('business_review_get_reviews', { platform: platforms.join(',') }), { credentials: 'same-origin' });
			const data = await res.json();
			// An answer from before a re-fetch is out of date.
			if (res.ok && data && 'object' === typeof data && false !== data.success && current === round.current) {
				setReviews(prev => ({ ...prev, ...data }));
			}
		} catch (error) {
			// No reviews are shown.
		} finally {
			pending.current--;
			if (!pending.current) {
				setLoading(false);
			}
		}
	};

	useEffect(() => {
		const missing = enabled.filter(platform => !requested.current.includes(platform));
		if (missing.length) {
			load(missing);
		}
	}, [enabled.join()]);

	// After the keys change.
	const reFetchData = () => {
		round.current++;
		requested.current = [];
		setReviews({});
		if (enabled.length) {
			load(enabled);
		}
	};

	return { reviews, reFetchData, loading };
};
export default useFetch;
