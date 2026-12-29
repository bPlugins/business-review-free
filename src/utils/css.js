// Block attributes are untrusted: a value is printed only when it is what its option can produce.
// An invalid value gives the fallback, and an empty one gives '' (nothing is printed for it).
// url() and the other functions that load a file never match.

const VARIABLE = /^var\(\s*--[\w-]+\s*(?:,\s*(.+))?\)$/i;
const COLOR = /^(?:#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})|[a-z]+)$/i;
const COLOR_FUNCTION = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)$/i;
const LENGTH = /^-?(?:\d+\.?\d*|\.\d+)(?:px|em|rem|%|vh|vw|vmin|vmax|ch|ex|pt)?$/i;
const GRADIENT_FUNCTION = /^(?:repeating-)?(?:linear|radial|conic)-gradient$/i;
const MATH_FUNCTION = /^(?:var|calc)?$/i;
const BORDER_STYLES = ['none', 'hidden', 'solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'inset', 'outset'];

// Whether every bracket is closed and there is no comment: either would swallow the rules after the value.
const isClosed = value => {
	let open = 0;
	for (const character of value) {
		open += { '(': 1, ')': -1 }[character] || 0;
		if (open < 0) {
			return false;
		}
	}
	return 0 === open && !/\/\*|\*\//.test(value);
};

// Whether every function in the value (rgb, var…) is one of the allowed kinds.
const usesOnly = (value, ...allowed) => /^[\w\s.,%#()+*/-]+$/.test(value) && isClosed(value) && (value.match(/[\w-]*(?=\()/g) || []).every(name => allowed.some(kind => kind.test(name)));

const isColor = value => {
	const variable = value.match(VARIABLE);
	return variable ? !variable[1] || isColor(variable[1].trim()) :
		COLOR.test(value) || (/^[a-z-]+\(.+\)$/i.test(value) && usesOnly(value, COLOR_FUNCTION, MATH_FUNCTION));
};

const isLength = value => {
	const variable = value.match(VARIABLE);
	if (variable) {
		return !variable[1] || isLength(variable[1].trim());
	}
	return LENGTH.test(value) || (/^calc\(.+\)$/i.test(value) && usesOnly(value, MATH_FUNCTION));
};

const isGradient = value => /gradient/i.test(value) && usesOnly(value, GRADIENT_FUNCTION, COLOR_FUNCTION, MATH_FUNCTION);

const validate = isValid => (value, fallback = '') => {
	const text = 'number' === typeof value ? String(value) : value;
	if (undefined === text || null === text || '' === text) {
		return '';
	}
	return 'string' === typeof text && isValid(text.trim()) ? text.trim() : fallback;
};

export const getColor = validate(isColor);
export const getLength = validate(isLength);
export const getGradient = validate(isGradient);
const getBorderStyle = validate(value => BORDER_STYLES.includes(value));
const getWords = validate(value => /^[a-z\d\s.%-]+$/i.test(value));

// { top, right, bottom, left } → 'top right bottom left'
export const getBox = (box, fallback = {}) => {
	const sides = ['top', 'right', 'bottom', 'left'].map(side => getLength(box?.[side], fallback?.[side]));
	return sides.some(Boolean) ? sides.map(side => side || '0').join(' ') : '';
};

// { width, style, color } → 'width style color'
export const getBorder = (border, fallback = {}) => [
	getLength(border?.width, fallback?.width),
	getBorderStyle(border?.style, fallback?.style),
	getColor(border?.color, fallback?.color)
].filter(Boolean).join(' ');

export const getShadow = shadow => {
	const offsets = ['hOffset', 'vOffset', 'blur', 'spreed'].map(key => getLength(shadow?.[key]) || '0px');
	return `${offsets.join(' ')} ${getColor(shadow?.color) || '#7090b0'}${true === shadow?.isInset ? ' inset' : ''}`;
};

// A web address in the form a browser would request, or ''. Quotes, brackets and spaces are encoded by getBackgroundCSS().
const getImageUrl = url => {
	if ('string' !== typeof url || !/^(?:https?:)?\/{1,2}[^\s\\/]/i.test(url.trim()) || /[\\\r\n]/.test(url)) {
		return '';
	}
	try {
		const { protocol, href } = new URL(url.trim(), window.location.origin);
		return /^https?:$/.test(protocol) ? href : '';
	} catch (e) {
		return '';
	}
};

// A Background control's value, ready for getBackgroundCSS(). Only its image field may hold an address.
export const getBackground = (background, fallback = {}) => {
	const { type, color, gradient, image, position, attachment, repeat, size, overlayColor } = background || {};

	const clean = {
		type: ['solid', 'gradient', 'image'].includes(type) ? type : 'solid',
		color: getColor(color, fallback?.color),
		// Without a gradient, getBackgroundCSS() uses the control's own default.
		gradient: undefined === gradient ? undefined : getGradient(gradient, fallback?.gradient),
		image: { url: getImageUrl(image?.url) },
		attachment: getWords(attachment),
		size: getWords(size),
		overlayColor: getColor(overlayColor)
	};
	if (getWords(position)) {
		clean.position = getWords(position);
	}
	if (getWords(repeat)) {
		clean.repeat = getWords(repeat);
	}
	return clean;
};
