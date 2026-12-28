
import { createRoot } from '@wordpress/element';

import ReviewsFrontEnd from './ReviewsFrontEnd';
import Style from './Components/Common/Style';
import './style.scss';

// Business Review
document.addEventListener('DOMContentLoaded', () => {
	document.querySelectorAll('.wp-block-grbb-business-review').forEach(reviews => {
		let attributes = {};
		try {
			attributes = JSON.parse(reviews.dataset.attributes || '{}');
		} catch (e) {
			return;
		}

		// Not printed by this plugin (a copy typed into a post, for example): leave it, and go on with the others.
		if (!attributes || 'object' !== typeof attributes || Array.isArray(attributes)) {
			return;
		}

		createRoot(reviews).render(<>
			<Style attributes={attributes} id={reviews?.id} />
			<ReviewsFrontEnd elId={reviews?.id} attributes={attributes} />
		</>);
		reviews?.removeAttribute('data-attributes');
	});
});
