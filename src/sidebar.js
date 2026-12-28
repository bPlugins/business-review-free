
import { withSelect } from '@wordpress/data';
import useWPOptionMutation from './utils/useWPOptionMutation';
import useWPOptionQuery from './utils/useWPOptionQuery';
import icons from './utils/icons';
import googleReviewLanguages from './utils/languages';
import { ajaxUrl, generateString } from './utils/functions';
import fb_prompt from './utils/fb_prompt';
import Label from '../../bpl-tools/Components/Label/Label';

// Using ESNext syntax
import { registerPlugin } from '@wordpress/plugins';
import { Fragment, useState, useEffect } from '@wordpress/element';
import { PanelBody, __experimentalInputControl as InputControl, Button, PanelRow, ComboboxControl, ToggleControl } from '@wordpress/components';
import { withDispatch } from '@wordpress/data';

import { compose } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';

// WordPress 6.6+ has one component for every editor; before that each editor has its own.
const { PluginSidebar, PluginSidebarMoreMenuItem } = wp.editor?.PluginSidebar ? wp.editor : (wp.editPost || wp.editSite);

const Component = (props) => {
    const { setData, stateApiData, setConfig, removeToken } = props;
    const [accessToken, setAccessToken] = useState(null);

    const { data, isLoading: loading, saveData } = useWPOptionMutation('grbb_apis', { dataType: 'object' });
    const { data: apisData = {}, isLoading } = useWPOptionQuery('grbb_apis');
    const { googlePlaceKey, googlePlaceID, googleReviewLanguage, googleTranslate, yelpKey, yelpBusinessURL, fbAccessToken, fbPageAccessToken } = stateApiData || {};

    // set data to store after get data from database first-time
    useEffect(() => {
        if (!isLoading) {
            setData({ ...apisData });
            setConfig({ isLoading: false });
        }
    }, [isLoading]);

    const clearCache = () => fetch(ajaxUrl('business_review_clear_cache'), { credentials: 'same-origin' }).then(res => res.json()).catch(() => null);

    // After each save: show what was saved, and fetch the reviews again.
    useEffect(() => {
        if (data) {
            setData({ ...data });
            clearCache().then(() => setConfig({ reFetch: true }));
        }
    }, [data]);

    const handleSaveData = () => {
        if (!loading) {
            saveData(stateApiData);
        }
    }

    const handleRemoveAuthorization = () => {
        if (!loading) {
            // eslint-disable-next-line no-unused-vars
            const { fbAccessToken: user, pageID, fbPageAccessToken: page, ...others } = stateApiData;
            removeToken();
            saveData(others);
        }
    }

    useEffect(() => {
        if (accessToken && !isLoading) {
            setAccessToken(false);
            saveData(stateApiData);
        }
    }, [accessToken, stateApiData]);

    return (
        <Fragment>
            <PluginSidebarMoreMenuItem target="business-review">{__("Business Review", "business-review")}</PluginSidebarMoreMenuItem>
            <PluginSidebar name="business-review" title={__("Business Review", "business-review")}>
                <div className='grbbInspector'>
                <PanelBody className='bPlPanelBody grbbPanelBody' title={__('Facebook', 'business-review')} initialOpen={true}>

                    {fbPageAccessToken || fbAccessToken ? <div className='grbbAuthorization'><Button className='grbbFbLogout' disabled={loading} onClick={handleRemoveAuthorization}>{__('Remove Authorization', 'business-review')}</Button></div> : <>

                        <PanelRow className='grbbGetHelpButton'>
                            <Label className='bPlMT0 bPlMB0'>{__('Connect your Facebook Page by clicking the button below.', 'business-review')}</Label>
                            <a className='grbbTarget' href='https://bplugins.com/docs/business-reviews/guides/authorization-facebook/' rel='noreferrer' target="_blank">{__('Get Help', 'business-review')}</a>
                        </PanelRow>

                        <div className='grbbAuthorization bPlMT15'><Button className='grbbFbAuthBtn' onClick={async () => {
                            const state = generateString(15);
                            // Facebook's login opens in a pop-up on bPlugins' connector (see the readme's External Services).
                            const url = `https://api.bplugins.com/facebook-auth/?state=${encodeURIComponent(state)}`
                            fb_prompt(url, 670, 520, function () {
                                fetch(ajaxUrl('business_review_get_access_token', { state }), { credentials: 'same-origin' }).then(res => res.json()).then((data) => {
                                    const { access_token, page_access_token, page_id } = data || {};
                                    if (!access_token) {
                                        return;
                                    }
                                    setData({ fbAccessToken: access_token, fbPageAccessToken: page_access_token, pageID: page_id });
                                    setConfig({ isLoading: false });
                                    setAccessToken(access_token);
                                }).catch(() => null);
                            });

                        }} > {__('Login with facebook', 'business-review')}</Button></div> </>}

                </PanelBody>

                <PanelBody className='bPlPanelBody grbbPanelBody' title={__('Google', 'business-review')} initialOpen={true}>
                    <PanelRow className='grbbGetHelpButton'>
                        <Label className='bPlMT0 bPlMB0'>{__('Google Place API Key', 'business-review')}</Label>
                        <a className='grbbTarget' href='https://bplugins.com/docs/business-reviews/guides/authorization-google/' rel='noreferrer' target="_blank">{__('Get Help', 'business-review')}</a>
                    </PanelRow>
                    <InputControl value={googlePlaceKey} onChange={val => setData({ googlePlaceKey: val })} />
                    <InputControl label={__('Google Place ID', 'business-review')} value={googlePlaceID} onChange={(val) => setData({ googlePlaceID: val })} />
                    <ComboboxControl
                        className='grbbLangCombobox'
                        label={__('Review Language', 'business-review')}
                        help={googleTranslate
                            ? __('Reviews will be translated into this language by Google.', 'business-review')
                            : __('Google returns reviews written in this language, untranslated. Leave as Default to let Google decide, which usually shows the English reviews.', 'business-review')}
                        value={googleReviewLanguage || ''}
                        options={googleReviewLanguages}
                        onChange={val => setData({ googleReviewLanguage: val || '' })}
                    />
                    <ToggleControl
                        label={__('Translate reviews to the selected language', 'business-review')}
                        help={__('When on, Google translates every review into the language chosen above. When off, reviews are shown in their original language.', 'business-review')}
                        checked={!!googleTranslate}
                        onChange={val => setData({ googleTranslate: val })}
                    />
                </PanelBody>

                <PanelBody className='bPlPanelBody grbbPanelBody' title={__('Yelp', 'business-review')} initialOpen={true}>
                    <PanelRow className='grbbGetHelpButton'>
                        <Label className='bPlMT0 bPlMB0'>{__(' Yelp API Key', 'business-review')}</Label>
                        <a className='grbbTarget' href='https://bplugins.com/docs/business-reviews/guides/authorization-yelp/' rel='noreferrer' target="_blank">{__('Get Help', 'business-review')}</a>
                    </PanelRow>
                    <InputControl value={yelpKey} onChange={val => setData({ yelpKey: val })} />
                    <InputControl label={__('Yelp Business URL', 'business-review')} value={yelpBusinessURL} onChange={val => setData({ yelpBusinessURL: val })} />
                </PanelBody>

                <div className='grbbAuthorization'><Button className='grbbAuthBtn bPlMT10' disabled={loading} onClick={handleSaveData}>{__('Save Information', 'business-review')}</Button></div>
                </div>
            </PluginSidebar>
        </Fragment >
    );
};

// The plugin loads this script for administrators only: only they can save the API keys.
registerPlugin("business-review", {
    icon: icons.businessReview,

    render: compose(
        withDispatch((dispatch) => {
            const { setData, setConfig, removeToken } = dispatch('business-review') || {}
            return {
                setData, setConfig, removeToken
            }
        }),
        withSelect((select) => {
            const stateApiData = select('business-review').getData();
            const { fbAuthorized } = select('business-review').getConfig();
            return {
                stateApiData,
                fbAuthorized
            }
        })
    )(Component)
});

