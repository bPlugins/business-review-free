
import { getBoxValue } from '../../utils/functions';
import { getBackgroundCSS, getShadowCSS } from '../../../../bpl-tools/utils/getCSS';

// Block attributes are untrusted: a value may not end the declaration or the rule it is put in.
const clean = value => {
	if ('string' === typeof value) {
		return value.replace(/[;{}<>\\]/g, '').replace(/@import|expression\s*\(/gi, '');
	}
	if (Array.isArray(value)) {
		return value.map(clean);
	}
	if (value && 'object' === typeof value) {
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]));
	}
	return value;
};

// The free plugin has no typography controls: it always uses these (the block.json defaults), and
// never loads a font. Typography saved with Business Reviews Pro is ignored here.
const typoCSS = (selector, [desktop, tablet, mobile], fontWeight, lineHeight) => `
	${selector} { font-size: ${desktop}px; font-weight: ${fontWeight}; line-height: ${lineHeight}; }
	@media only screen and (max-width: 1024px) { ${selector} { font-size: ${tablet}px; } }
	@media only screen and (max-width: 640px) { ${selector} { font-size: ${mobile}px; } }
`;

const Style = ({ attributes, id }) => {
	const { wrapperBgColor, wrapperPadding, cardBackground, cardPadding, cardBorder, cardRadius, cardShadow, cardHoverShadow, secondaryBg, quoteIconColor, nameColor, nameHoverColor, imgBgColor, imgBorder, imgPadding, imgRadius, imgShadow, timeColor, reviewTextColor, columnGap, rowGap, postedTextColor, postedAuthorColor } = clean(attributes);

	const mainEle = `#${String(id).replace(/[^A-Za-z0-9_-]/g, '')}`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${typoCSS(`${mainEle} .singleWrap .authorName`, [14, 15, 15], 600, '135%')}
		${typoCSS(`${mainEle} .singleWrap .reviewText p`, [14, 14, 14], 400, '133%')}
		${typoCSS(`${mainEle} .singleWrap .reviewTime`, [12, 12, 12], 400, '135%')}
		${typoCSS(`${mainEle} .singleWrap .providedBy p`, [12, 12, 12], 400, '135%')}
		${typoCSS(`${mainEle} .singleWrap .providedBy a`, [14, 13, 13], 400, '135%')}

		${mainEle} {
			${getBackgroundCSS(wrapperBgColor)};
			padding: ${getBoxValue(wrapperPadding)};
		}
		${mainEle} .grbbBusinessReview{
			grid-gap: ${rowGap} ${columnGap};
		}
		${mainEle} .reviewCard {
			${getBackgroundCSS(cardBackground)};
			padding: ${getBoxValue(cardPadding)};
			border: ${getBoxValue(cardBorder)};
			border-radius: ${cardRadius};
			box-shadow: ${getShadowCSS(cardShadow)};
			transition: 0.3s;
		}
		${mainEle} .reviewCard:hover {
			box-shadow: ${getShadowCSS(cardHoverShadow)};
			transition: 0.3s;
		}
		${mainEle} .grid2Single .reviewCard .angel {
			${getBackgroundCSS(cardBackground)}
		}
		${mainEle} .grid2Single .reviewCard::after {
			left: calc(40px - ${cardBorder?.width});
			border: calc(8px + ${cardBorder?.width}) solid transparent;
			border-top: calc(14px + ${cardBorder?.width}) solid ${cardBorder?.color};
		}
		${mainEle} .singleWrap .grid3Heading {
			${getBackgroundCSS(secondaryBg)};
		}
		${mainEle} .singleWrap .grid3Heading:before{
			color:${quoteIconColor}
		}
		${mainEle} .singleWrap .authorName{
			color:${nameColor};
		}
		${mainEle} .singleWrap .authorName:hover{
			color:${nameHoverColor};
		}
		${mainEle} .singleWrap .img img{
			background:${imgBgColor};
			border:${getBoxValue(imgBorder)};
			border-radius: ${imgRadius};
			box-shadow: ${getShadowCSS(imgShadow)};
			padding:${getBoxValue(imgPadding)};
		}
		${mainEle} .singleWrap .reviewTime{
			color:${timeColor};
		}
		${mainEle} .singleWrap .reviewText p{
			color:${reviewTextColor};
		}
		${mainEle} .singleWrap .providedBy p{
			color:${postedTextColor};
		}
		${mainEle} .singleWrap .providedBy a{
			color:${postedAuthorColor};
		}
		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;
