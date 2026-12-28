
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, PanelRow, TabPanel, ToggleControl, SelectControl, RangeControl, Notice as ProNotice, __experimentalUnitControl as UnitControl, __experimentalBorderControl as BorderControl, __experimentalBoxControl as BoxControl } from '@wordpress/components';

// Settings Components
import { Label, ColorControl, Background, HelpPanel } from '../../../../../bpl-tools/Components';
import { BDevice, ShadowControl } from '../../../../../bpl-tools/Components/Deprecated';
import { tabController } from '../../../../../bpl-tools/utils/functions';

import { checkLayout, getLayout } from '../../../utils/functions';
import { getColor } from '../../../utils/css';
import options from '../../../utils/options';
import metadata from '../../../block.json';

const { generalStyleTabs, pxUnit, perUnit, emUnit } = options;

// What a reset button goes back to.
const byDefault = key => metadata.attributes[key].default;

// The border control paints the saved color as it is: it gets a checked one.
const toBorder = border => ({ ...border, color: getColor(border?.color) || undefined });

const Settings = ({ attributes, setAttributes }) => {
    const [device, setDevice] = useState('desktop');

    const { isReviewType, reviewPosition, layout, wrapperBgColor, isProfileImg, isName, isTime, isIcon, isRatting, isDescription, cardBackground, cardPadding, cardBorder, cardRadius, cardShadow, cardHoverShadow, secondaryBg, quoteIconColor, imgBgColor, imgPadding, imgBorder, imgRadius, imgShadow, nameColor, nameHoverColor, timeColor, reviewTextColor, ratingIconColors, wrapperPadding, columnGap, rowGap, columns, postedTextColor, postedAuthorColor } = attributes;

    // Each platform has one place: picking one that is used elsewhere swaps the two.
    const setPosition = (place, platform) => {
        const other = Object.keys(reviewPosition).find(key => key !== place && reviewPosition[key] === platform);
        setAttributes({ reviewPosition: { ...reviewPosition, ...(other && { [other]: reviewPosition[place] }), [place]: platform } });
    };

    return <>
        <InspectorControls>
            {/* The shared library's styles are limited to this element (see webpack.config.js). */}
            <div className='grbbInspector'><TabPanel className='bPlTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={() => tabController()}>{tab => <>
                {'general' === tab.name && <>

                    <HelpPanel slug="business-review" docsLink="https://bplugins.com/docs/business-reviews" />

                    <PanelBody className='bPlPanelBody grbbPanelBody' title={__('Review Type', 'business-review')} initialOpen={false}>
                        <ToggleControl label={__('Google', 'business-review')} className='bPlMT20' labelPosition="side" checked={isReviewType.google}
                            onChange={(val) => { setAttributes({ isReviewType: ({ ...isReviewType, google: val }) }) }} />

                        <ToggleControl label={__('Facebook', 'business-review')} className='bPlMT20' checked={isReviewType.facebook} onChange={(val) => { setAttributes({ isReviewType: ({ ...isReviewType, facebook: val }) }) }} />

                        <ToggleControl label={__('Yelp', 'business-review')} className='bPlMT20' checked={isReviewType.yelp} onChange={(val) => { setAttributes({ isReviewType: ({ ...isReviewType, yelp: val }) }) }} />

                        <SelectControl label={__('Top Position', 'business-review')} value={reviewPosition.top}
                            options={options.reviewPositionSelect} labelPosition="side" onChange={val => setPosition('top', val)} />

                        <SelectControl label={__('Middle', 'business-review')} value={reviewPosition.middle} options={options.reviewPositionSelect} labelPosition="side" onChange={val => setPosition('middle', val)} />

                        <SelectControl label={__('Bottom', 'business-review')} value={reviewPosition.bottom}
                            options={options.reviewPositionSelect} labelPosition="side" onChange={val => setPosition('bottom', val)} />

                    </PanelBody>


                    <PanelBody className='bPlPanelBody' title={__('Elements', 'business-review')} initialOpen={false}>
                        <ToggleControl label={__('Image', 'business-review')} className='bPlMT20' checked={isProfileImg}
                            onChange={(val) => { setAttributes({ isProfileImg: val }); }}
                        />
                        <ToggleControl label={__('Name', 'business-review')} className='bPlMT20' checked={isName}
                            onChange={(val) => { setAttributes({ isName: val }); }}
                        />
                        <ToggleControl label={__('Time', 'business-review')} className='bPlMT20' checked={isTime}
                            onChange={(val) => { setAttributes({ isTime: val }); }}
                        />
                        <ToggleControl label={__('Icon', 'business-review')} className='bPlMT20' checked={isIcon}
                            onChange={(val) => { setAttributes({ isIcon: val }); }}
                        />
                        <ToggleControl label={__('Rating', 'business-review')} className='bPlMT20' checked={isRatting}
                            onChange={(val) => { setAttributes({ isRatting: val }); }}
                        />
                        <ToggleControl label={__('Review Text', 'business-review')} className='bPlMT20' checked={isDescription} onChange={(val) => { setAttributes({ isDescription: val }); }} />

                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Layouts', 'business-review')} initialOpen={false}>

                        <SelectControl label={__('Select Layout', 'business-review')} labelPosition="side" value={getLayout(layout)} options={options.layouts} onChange={(val) => {
                            setAttributes({ layout: val, ...checkLayout(val) })
                        }} />

                        {/* column define option  */}
                        <PanelRow className='bPlMT20'>
                            <Label mt='0'>{__('Columns:', 'business-review')}</Label>
                            <BDevice device={device} onChange={val => setDevice(val)} />
                        </PanelRow>
                        <RangeControl value={columns[device]} onChange={val => { setAttributes({ columns: { ...columns, [device]: val } }) }} min={1} max={6} step={1} beforeIcon='grid-view' />

                        {/* column Gap  */}
                        <UnitControl className='bPlMT20' label={__('Column Gap:', 'business-review')} labelPosition='left' value={columnGap} onChange={val => setAttributes({ columnGap: val })} units={[pxUnit(30), perUnit(3), emUnit(2)]} isResetValueOnUnitChange={true} />

                        {/* row Gap  */}
                        <UnitControl className='bPlMT20' label={__('Row Gap:', 'business-review')} labelPosition='left' value={rowGap} onChange={val => setAttributes({ rowGap: val })} units={[pxUnit(40), perUnit(3), emUnit(2.5)]} isResetValueOnUnitChange={true} />

                        <ProNotice status='info' isDismissible={false} className='bPlMT20'>{__('The Grid 4, Masonry and Carousel layouts, review pop-ups (toasts) and a review text limit are available in Business Reviews Pro, a separate plugin.', 'business-review')}</ProNotice>
                    </PanelBody>
                </>}

                {'style' === tab.name && <>
                    <PanelBody className='bPlPanelBody' title={__('Wrapper', 'business-review')} initialOpen={false}>
                        <Background className='bPlMB10' label={__('Background:', 'business-review')} value={wrapperBgColor} onChange={val => setAttributes({ wrapperBgColor: val })} />

                        <BoxControl label={__('Padding', 'business-review')} values={wrapperPadding} onChange={val => setAttributes({ wrapperPadding: val })} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} />

                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Card', 'business-review')} initialOpen={false}>
                        <Background className='bPlMB10' label={__('Background:', 'business-review')} value={cardBackground} onChange={val => setAttributes({ cardBackground: val })} />

                        {'grid3' === layout &&
                            <Background label={__('Header background:', 'business-review')} value={secondaryBg} onChange={val => setAttributes({ secondaryBg: val })} />
                        }

                        <BoxControl label={__('Padding', 'business-review')} values={cardPadding} onChange={val => setAttributes({ cardPadding: val })} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} />

                        <BorderControl className='bPlMT10' label={__('Border', 'business-review')} value={toBorder(cardBorder)} onChange={(val) => setAttributes({ cardBorder: val })} />

                        <UnitControl className='bPlMT20' label={__('Radius:', 'business-review')} labelPosition='left' value={cardRadius} onChange={val => setAttributes({ cardRadius: val })} units={[pxUnit(10), emUnit(2)]} isResetValueOnUnitChange={true} />

                        <ShadowControl label={__('Shadow:', 'business-review')} value={cardShadow} onChange={val => setAttributes({ cardShadow: val })} />

                        <ShadowControl label={__('Hover Shadow:', 'business-review')} value={cardHoverShadow} onChange={val => setAttributes({ cardHoverShadow: val })} />
                    </PanelBody>

                    {'grid3' === layout &&
                        <PanelBody className='bPlPanelBody' title={__('Quote Icon', 'business-review')} initialOpen={false}>
                            <ColorControl label={__('Color', 'business-review')} value={quoteIconColor}
                                onChange={val => setAttributes({ quoteIconColor: val })} defaultColor={byDefault('quoteIconColor')} />
                        </PanelBody>
                    }

                    <PanelBody className='bPlPanelBody' title={__('Image', 'business-review')} initialOpen={false}>

                        <ColorControl className='bPlMB10' label={__('Background Color', 'business-review')} value={imgBgColor} onChange={val => setAttributes({ imgBgColor: val })} defaultColor={byDefault('imgBgColor')} />

                        <BoxControl label={__('Padding', 'business-review')} values={imgPadding} onChange={val => setAttributes({ imgPadding: val })} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} />

                        <BorderControl className='bPlMT10' label={__('Border', 'business-review')} value={toBorder(imgBorder)} onChange={(val) => setAttributes({ imgBorder: val })} />

                        <UnitControl className='bPlMT10' label={__('Radius:', 'business-review')} labelPosition='left' value={imgRadius} onChange={val => setAttributes({ imgRadius: val })} units={[pxUnit(10), perUnit(100)]} isResetValueOnUnitChange={true} />

                        <ShadowControl label={__('Shadow:', 'business-review')} value={imgShadow} onChange={val => setAttributes({ imgShadow: val })} />
                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Name', 'business-review')} initialOpen={false}>
                        <ColorControl label={__('Color', 'business-review')} value={nameColor}
                            onChange={val => setAttributes({ nameColor: val })} defaultColor={byDefault('nameColor')} />

                        <ColorControl label={__('Hover Color', 'business-review')} value={nameHoverColor}
                            onChange={val => setAttributes({ nameHoverColor: val })} defaultColor={byDefault('nameHoverColor')} />

                        <ProNotice status='info' isDismissible={false}>{__('Typography controls are available in Business Reviews Pro, a separate plugin.', 'business-review')}</ProNotice>
                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Time', 'business-review')} initialOpen={false}>
                        <ColorControl label={__('Color', 'business-review')} value={timeColor}
                            onChange={val => setAttributes({ timeColor: val })} defaultColor={byDefault('timeColor')} />

                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Review Text', 'business-review')} initialOpen={false}>
                        <ColorControl label={__('Color', 'business-review')} value={reviewTextColor}
                            onChange={val => setAttributes({ reviewTextColor: val })} defaultColor={checkLayout(getLayout(layout)).reviewTextColor} />
                    </PanelBody>

                    <PanelBody className='bPlPanelBody' title={__('Rating Icon', 'business-review')} initialOpen={false}>
                        <ColorControl label={__('Google', 'business-review')} value={ratingIconColors.google}
                            onChange={val => setAttributes({ ratingIconColors: { ...ratingIconColors, google: val } })} defaultColor={byDefault('ratingIconColors').google} />
                        <ColorControl label={__('Facebook', 'business-review')} value={ratingIconColors.facebook}
                            onChange={val => setAttributes({ ratingIconColors: { ...ratingIconColors, facebook: val } })} defaultColor={byDefault('ratingIconColors').facebook} />
                        <ColorControl label={__('Yelp', 'business-review')} value={ratingIconColors.yelp}
                            onChange={val => setAttributes({ ratingIconColors: { ...ratingIconColors, yelp: val } })} defaultColor={byDefault('ratingIconColors').yelp} />
                    </PanelBody>

                    {(layout === 'grid1' || layout === 'grid2') && <>
                        <PanelBody className='bPlPanelBody' title={__('Posted On', 'business-review')} initialOpen={false}>
                            <ColorControl label={__('Text Color', 'business-review')} value={postedTextColor}
                                onChange={val => setAttributes({ postedTextColor: val })} defaultColor={byDefault('postedTextColor')} />


                            <ColorControl label={__('Author Color', 'business-review')} value={postedAuthorColor}
                                onChange={val => setAttributes({ postedAuthorColor: val })} defaultColor={byDefault('postedAuthorColor')} />

                            </PanelBody>
                    </>}

                </>}
            </>}</TabPanel></div>
        </InspectorControls>
    </>;
};

export default Settings;
