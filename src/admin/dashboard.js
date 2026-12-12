import { createRoot } from '@wordpress/element';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute.
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('businessReviewDashboard');
    if (!el) {
        return;
    }

    let info = {};
    try {
        info = JSON.parse(el.dataset.info || '{}');
    } catch (e) {
        // eslint-disable-next-line no-console
        console.warn('Business Reviews: Invalid data JSON', e);
    }

    createRoot(el).render(<App {...dashboardInfo(info)} />);
    el.removeAttribute('data-info');
});
