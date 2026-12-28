import { registerBlockType } from '@wordpress/blocks';

import './store';
import Edit from './Components/Backend/Edit';
import './editor.scss';
import metadata from './block.json';
import icons from './utils/icons';

// block.json keeps the attributes of Business Reviews Pro (sliderSettings, showText, isToast, toast*, *Typo,
// *CacheT and others) and cId, which 1.2.0 and earlier wrote, although this plugin does not use them: blocks saved with Pro hold them.
registerBlockType(metadata, {
	icon: icons.businessReview,
	// Build in Functions
	edit: Edit,
	save: () => null
});