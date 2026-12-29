
import { createRoot } from '@wordpress/element';

import ReviewsFrontEnd from './ReviewsFrontEnd';
import Style from './Components/Common/Style';
import './style.scss';

// The block's styles are printed for its id. A copy of the markup typed into a post can carry the id of a real block, so
// an id that is missing, used twice or not a plain name is replaced: a block's styles only ever reach that block.
const setOwnId = (element, index) => {
	const { id } = element;
	if (!/^[A-Za-z][\w-]*$/.test(id) || document.querySelectorAll(`[id="${id}"]`).length > 1) {
		let number = index + 1;
		while (document.getElementById(`business-review-block-${number}`)) {
			number++;
		}
		element.id = `business-review-block-${number}`;
	}
	return element.id;
};

// Business Review
document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.wp-block-grbb-business-review').forEach((reviews, index) => {
		let attributes = {};
		try {
			attributes = JSON.parse(reviews.dataset.attributes || '{}');
		} catch (e) {
			return;
		}

		// Not a block's data (a copy typed into a post, for example): leave it, and go on with the others.
		if (!attributes?.reviewPosition || !attributes.isReviewType || !attributes.ratingIconColors) {
			return;
		}

		const id = setOwnId(reviews, index);

		createRoot(reviews).render(<>
			<Style attributes={attributes} id={id} />
			<ReviewsFrontEnd elId={id} attributes={attributes} />
		</>);
		reviews?.removeAttribute('data-attributes');
	});
});
