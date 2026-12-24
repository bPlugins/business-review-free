import { useEffect } from '@wordpress/element';
import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from "@wordpress/data";

// Settings Components
import { tabController } from '../../../../bpl-tools/utils/functions';

import Style from '../Common/Style';
import Reviews from '../../Reviews';
import useFetch from '../../hooks/useFetch';
import Settings from './Settings/Settings';
import CopyShortcode from './CopyShortcode';


const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected, CPTType, currentPostId } = props;

	const shortcode = `[business-review id=${currentPostId}]`;
	const { reviews, reFetchData, loading } = useFetch(attributes.isReviewType);

	useEffect(() => { clientId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]); // Set & Update clientId to cId

	useEffect(() => tabController(), [isSelected]);

	const id = `business-review-${clientId}`

	return <div {...useBlockProps()}>
		{CPTType === "grbb" && <CopyShortcode shortcode={shortcode} />}
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div id={id}>
			<Style attributes={attributes} id={id} />

			<Reviews reviews={reviews} loading={loading} reFetchData={reFetchData} attributes={attributes} isBackend={true} />
		</div>
	</div>;
};
export default withSelect((select) => {
	// The widgets screen and the Customizer have no post.
	const editor = select('core/editor');
	const currentPostId = editor?.getCurrentPostId?.();
	const CPTType = editor?.getCurrentPostType?.();
	return {
		currentPostId,
		CPTType
	};
})(Edit);