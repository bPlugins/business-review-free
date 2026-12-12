
import { withSelect } from '@wordpress/data';
import useWPOptionMutation from './utils/useWPOptionMutation';
import useWPOptionQuery from './utils/useWPOptionQuery';
import icons from './utils/icons';
import googleReviewLanguages from './utils/languages';
import { ajaxUrl, generateString, getScriptData } from './utils/functions';
import fb_prompt from './utils/fb_prompt';
import { Label } from '../../bpl-tools/Components';

// Using ESNext syntax
import { registerPlugin } from '@wordpress/plugins';
import { PluginSidebar, PluginSidebarMoreMenuItem } from '@wordpress/edit-post';
import { Fragment, useState, useEffect } from '@wordpress/element';
import { PanelBody, __experimentalInputControl as InputControl, Button, PanelRow, ComboboxControl, ToggleControl } from '@wordpress/components';
import { withDispatch } from '@wordpress/data';

import { compose } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';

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

    // set data to store after save on database
    useEffect(() => {
        if (!loading) {
            setData({ ...data });
        }
    }, [data]);

    const clearCache = () => fetch(ajaxUrl('business_review_clear_cache'), { credentials: 'same-origin' }).then(res => res.json()).catch(() => null);

    const handleClearCache = async () => {
        await clearCache();
        setConfig({ reFetch: true });
    }

    const handleSaveData = () => {
        if (!loading) {
            saveData(stateApiData);
            handleClearCache();
            // setTimeout(() => {
            //     setConfig({ reFetch: true });
            // }, 300);

        }
    }

    const handleRemoveAuthorization = async () => {
        if (!loading) {
            const { fbAccessToken, pageID, fbPageAccessToken, ...others } = stateApiData;
            saveData({ ...others });
            await clearCache();
            setTimeout(() => {
                removeToken();
                setConfig({ reFetch: true });
            }, 300);
        }
    }

    useEffect(() => {
        if (accessToken && !isLoading) {
            setAccessToken(false);
            saveData(stateApiData);
        }
    }, [accessToken, stateApiData]);

    useEffect(() => {
        if (!loading) {
            setConfig({ reFetch: true })
        }
    }, [loading])

    return (
        <Fragment>
            <PluginSidebarMoreMenuItem target="business-review">{__("Business Review", "business-review")}</PluginSidebarMoreMenuItem>
            <PluginSidebar name="business-review" title={__("Business Review", "business-review")}>
                <PanelBody className='bPlPanelBody grbbPanelBody' title={__('Facebook', 'business-review')} initialOpen={true}>

                    {fbPageAccessToken || fbAccessToken ? <div className='grbbAuthorization'><Button className='grbbFbLogout' disabled={loading} onClick={handleRemoveAuthorization}>{__('Remove Authorization', 'business-review')}</Button></div> : <>

                        <PanelRow className='grbbGetHelpButton'>
                            <Label className='mt0 mb0'>{__('Connect your Facebook Page by clicking the button below.', 'business-review')}</Label>
                            <a className='grbbTarget' href='https://bplugins.com/docs/business-reviews/guides/authorization-facebook/' rel='noreferrer' target="_blank">{__('Get Help', 'business-review')}</a>
                        </PanelRow>

                        <div className='grbbAuthorization mt15'><Button className='grbbFbAuthBtn' onClick={async () => {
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
                        <Label className='mt0 mb0'>{__('Google Place API Key', 'business-review')}</Label>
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
                        <Label className='mt0 mb0'>{__(' Yelp API Key', 'business-review')}</Label>
                        <a className='grbbTarget' href='https://bplugins.com/docs/business-reviews/guides/authorization-yelp/' rel='noreferrer' target="_blank">{__('Get Help', 'business-review')}</a>
                    </PanelRow>
                    <InputControl value={yelpKey} onChange={val => setData({ yelpKey: val })} />
                    <InputControl label={__('Yelp Business URL', 'business-review')} value={yelpBusinessURL} onChange={val => setData({ yelpBusinessURL: val })} />
                </PanelBody>

                <div className='grbbAuthorization'><Button className='grbbAuthBtn mt10' disabled={loading} onClick={handleSaveData}>{__('Save Information', 'business-review')}</Button></div>
            </PluginSidebar>
        </Fragment >
    );
};

// Only administrators can save the API keys, so only they get the sidebar and the Facebook login.
getScriptData().canConnect && registerPlugin("business-review", {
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

