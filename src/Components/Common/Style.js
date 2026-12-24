import metadata from '../../block.json';
import { getBackground, getBorder, getBox, getColor, getLength, getShadow } from '../../utils/css';
import { getBackgroundCSS } from '../../../../bpl-tools/utils/getCSS';

// The free plugin has no typography controls: it always uses these (the block.json defaults), and
// never loads a font. Typography saved with Business Reviews Pro is ignored here.
const typoCSS = (selector, [desktop, tablet, mobile], fontWeight, lineHeight) => `
	${selector} { font-size: ${desktop}px; font-weight: ${fontWeight}; line-height: ${lineHeight}; }
	@media only screen and (max-width: 1024px) { ${selector} { font-size: ${tablet}px; } }
	@media only screen and (max-width: 640px) { ${selector} { font-size: ${mobile}px; } }
`;

const Style = ({ attributes, id }) => {
	// Each value is validated; an invalid one is replaced by the block.json default.
	const byDefault = key => metadata.attributes[key].default;
	const color = key => getColor(attributes[key], byDefault(key));
	const length = key => getLength(attributes[key], byDefault(key));
	const box = key => getBox(attributes[key], byDefault(key));
	const border = key => getBorder(attributes[key], byDefault(key));
	const background = key => getBackgroundCSS(getBackground(attributes[key], byDefault(key)));

	// Grid 2's arrow follows the card's border.
	const cardBorderWidth = getLength(attributes.cardBorder?.width, '0px').replace(/^0?$/, '0px');
	const cardBorderColor = getColor(attributes.cardBorder?.color, byDefault('cardBorder').color);

	const mainEle = `#${String(id).replace(/[^A-Za-z0-9_-]/g, '')}`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${typoCSS(`${mainEle} .grbbSingleWrap .grbbAuthorName`, [14, 15, 15], 600, '135%')}
		${typoCSS(`${mainEle} .grbbSingleWrap .grbbReviewText p`, [14, 14, 14], 400, '133%')}
		${typoCSS(`${mainEle} .grbbSingleWrap .grbbReviewTime`, [12, 12, 12], 400, '135%')}
		${typoCSS(`${mainEle} .grbbSingleWrap .grbbProvidedBy p`, [12, 12, 12], 400, '135%')}
		${typoCSS(`${mainEle} .grbbSingleWrap .grbbProvider`, [14, 13, 13], 400, '135%')}

		${mainEle} {
			${background('wrapperBgColor')};
			padding: ${box('wrapperPadding')};
		}
		${mainEle} .grbbBusinessReview{
			grid-gap: ${length('rowGap')} ${length('columnGap')};
		}
		${mainEle} .grbbReviewCard {
			${background('cardBackground')};
			padding: ${box('cardPadding')};
			border: ${border('cardBorder')};
			border-radius: ${length('cardRadius')};
			box-shadow: ${getShadow(attributes.cardShadow)};
			transition: 0.3s;
		}
		${mainEle} .grbbReviewCard:hover {
			box-shadow: ${getShadow(attributes.cardHoverShadow)};
			transition: 0.3s;
		}
		${mainEle} .grbbGrid2Single .grbbReviewCard .grbbAngel {
			${background('cardBackground')}
		}
		${mainEle} .grbbGrid2Single .grbbReviewCard::after {
			left: calc(40px - ${cardBorderWidth});
			border: calc(8px + ${cardBorderWidth}) solid transparent;
			border-top: calc(14px + ${cardBorderWidth}) solid ${cardBorderColor};
		}
		${mainEle} .grbbSingleWrap .grbbGrid3Heading {
			${background('secondaryBg')};
		}
		${mainEle} .grbbSingleWrap .grbbGrid3Heading:before{
			color:${color('quoteIconColor')}
		}
		${mainEle} .grbbSingleWrap .grbbAuthorName{
			color:${color('nameColor')};
		}
		${mainEle} .grbbSingleWrap .grbbAuthorName:hover{
			color:${color('nameHoverColor')};
		}
		${mainEle} .grbbSingleWrap .grbbImg img{
			background:${color('imgBgColor')};
			border:${border('imgBorder')};
			border-radius: ${length('imgRadius')};
			box-shadow: ${getShadow(attributes.imgShadow)};
			padding:${box('imgPadding')};
		}
		${mainEle} .grbbSingleWrap .grbbReviewTime{
			color:${color('timeColor')};
		}
		${mainEle} .grbbSingleWrap .grbbReviewText p{
			color:${color('reviewTextColor')};
		}
		${mainEle} .grbbSingleWrap .grbbProvidedBy p{
			color:${color('postedTextColor')};
		}
		${mainEle} .grbbSingleWrap .grbbProvider{
			color:${color('postedAuthorColor')};
		}
		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;
