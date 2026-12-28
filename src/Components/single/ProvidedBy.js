import { __ } from '@wordpress/i18n';

const ProvidedBy = ({ isIcon, name }) => {
    return isIcon && <div className="grbbProvidedBy">
        <p className='grbbText'>{__('Posted On', 'business-review')}</p>
        <a href="#" className='grbbProvider'>{name}</a>
    </div>
}
export default ProvidedBy;
