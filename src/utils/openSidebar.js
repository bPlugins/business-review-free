import { dispatch } from '@wordpress/data';

const SIDEBAR = 'business-review/business-review';

// Opens the Business Review sidebar. Which store does it depends on the editor and the WordPress version.
const openSidebar = () => {
	const editor = dispatch('core/edit-post') || dispatch('core/edit-site');

	if (editor?.openGeneralSidebar) {
		editor.openGeneralSidebar(SIDEBAR);
	} else {
		dispatch('core/interface')?.enableComplementaryArea('core', SIDEBAR);
	}
};
export default openSidebar;
