// Each unit, and how many of it make the next one.
const UNITS = [['second', 60], ['minute', 60], ['hour', 24], ['day', 7], ['week', 365 / 7 / 12], ['month', 12], ['year', Infinity]];

// The page's language, or English when the browser does not know it.
const getFormatter = () => {
	try {
		return new Intl.RelativeTimeFormat([document.documentElement.lang, 'en'].filter(Boolean));
	} catch (e) {
		return new Intl.RelativeTimeFormat('en');
	}
};

// '2026-10-01 10:00:00' or '2026-09-01T10:00:00+0000' → '2 months ago', in the language of the page.
export const timeAgo = time => {
	const date = new Date(time.trim().replace(' ', 'T').replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
	if (isNaN(date)) {
		return '';
	}

	let amount = (Date.now() - date) / 1000;
	const isPast = amount >= 0;
	amount = Math.abs(amount);

	const [unit] = UNITS.find(([, next]) => {
		if (amount < next) {
			return true;
		}
		amount /= next;
		return false;
	});
	return getFormatter().format(isPast ? -Math.floor(amount) : Math.floor(amount), unit);
};
