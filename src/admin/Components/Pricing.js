import { __, sprintf } from '@wordpress/i18n';
import { useState } from 'react';

import '../../../../bpl-tools/Admin/Pricing/style.scss';

import { pricing, proOnlyFeatures, moneyBackDays, checkoutUrl, formatPrice, planLabels, checkIcon, chevronIcon, shieldIcon, refreshIcon, chatIcon, lockIcon } from '../utils/plans';

// The Pricing page, drawn from the data bundled with the plugin (no remote request).
const Pricing = () => {
	const [openFaq, setOpenFaq] = useState(0);

	const faqs = [
		{ q: __('Can I upgrade my plan later?', 'business-review'), a: __('Yes - you can upgrade any time from your account. We prorate the difference automatically.', 'business-review') },
		{ q: __('Will I receive updates if I purchase a lifetime license?', 'business-review'), a: __('Yes, a lifetime license holds lifetime updates and never expires, ensuring you always have access to the latest features and bug fixes without recurring fees.', 'business-review') },
		{
			q: __('Do you offer refunds?', 'business-review'),
			/* translators: %d: Number of days. */
			a: sprintf(__('Absolutely. Every plan is backed by a %d days no-questions-asked money-back guarantee.', 'business-review'), moneyBackDays)
		}
	];

	const trust = [
		/* translators: %d: Number of days. */
		{ icon: shieldIcon, title: sprintf(__('%d days money back', 'business-review'), moneyBackDays), text: __('Risk-free purchase', 'business-review') },
		{ icon: refreshIcon, title: __('Lifetime updates', 'business-review'), text: __('On every plan', 'business-review') },
		{ icon: chatIcon, title: __('Priority support', 'business-review'), text: __('Get help when you need it', 'business-review') },
		{ icon: lockIcon, title: __('Secure checkout', 'business-review'), text: __('Powered by Freemius', 'business-review') }
	];

	return <div className='bPlDashboardPricing'>
		<header className='pricingHero'>
			<span className='pricingEyebrow'>{__('Pricing', 'business-review')}</span>
			<h1>{__('Pick the plan that fits your project', 'business-review')}</h1>
			<p>{__('Same powerful features on every plan — just choose how many sites you need. Upgrade or downgrade any time.', 'business-review')}</p>
		</header>

		<div className='pricingPlans'>
			{pricing.map(({ licenses, price, featured }) => {
				const { title, audience } = planLabels(licenses);

				return <div key={licenses || 'unlimited'} className={`pricingPlan ${featured ? 'isFeatured' : ''}`}>
					{featured && <div className='pricingBadge'>{__('Most Popular', 'business-review')}</div>}
					<div className='pricingPlanHead'>
						<h3>{title}</h3>
						<p>{audience}</p>
					</div>
					<div className='pricingPriceWrap'>
						<div className='pricingPrice'>
							<span className='pricingCurrency'>$</span>
							<span className='pricingAmount'>{formatPrice(price)}</span>
						</div>
						<p className='pricingEquiv'>{licenses
							? sprintf(
								/* translators: %s: Price per site. */
								__('≈ $%s per site', 'business-review'),
								formatPrice(price / licenses)
							)
							: __('Use on every site you build.', 'business-review')}</p>
						<p className='pricingEquiv'>{__('One-time payment, pay once forever.', 'business-review')}</p>
					</div>
					<a href={checkoutUrl(licenses)} target='_blank' rel='noopener noreferrer' className='bPlButton variant-primary pricingCta'>{__('Buy Now ➜', 'business-review')}</a>
				</div>;
			})}
		</div>

		<section className='pricingIncluded'>
			<header className='pricingIncludedHead'>
				<span className='pricingIncludedTag'>{__('Same on every plan', 'business-review')}</span>
				<h2>{__('Everything you get, on every license', 'business-review')}</h2>
				<p>{__('Every feature is available on every license tier. The only difference is how many sites you can activate the plugin on.', 'business-review')}</p>
			</header>
			<ul className='pricingIncludedGrid'>
				{proOnlyFeatures.map(title => <li key={title}>
					<span className='pricingIncludedCheck'>{checkIcon}</span>
					<span>{title}</span>
				</li>)}
			</ul>
		</section>

		<section className='pricingTrust'>
			{trust.map(({ icon, title, text }) => <div key={title} className='pricingTrustItem'>
				<span className='pricingTrustIcon'>{icon}</span>
				<div>
					<strong>{title}</strong>
					<span>{text}</span>
				</div>
			</div>)}
		</section>

		<section className='pricingFaq'>
			<h2>{__('Frequently asked questions', 'business-review')}</h2>
			<div className='pricingFaqList'>
				{faqs.map(({ q, a }, i) => <div key={q} className={`pricingFaqItem ${openFaq === i ? 'isOpen' : ''}`}>
					<button type='button' className='pricingFaqQ' aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
						<span>{q}</span>
						{chevronIcon}
					</button>
					{openFaq === i && <div className='pricingFaqA'>{a}</div>}
				</div>)}
			</div>
		</section>
	</div>;
};

export default Pricing;
