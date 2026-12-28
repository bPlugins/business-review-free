import { __ } from '@wordpress/i18n';
import { useState } from "react";

const CopyShortcode = ({ shortcode }) => {
    const [hasCopied, setHasCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortcode);
            setHasCopied(true);
            setTimeout(() => setHasCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <section className="grbbClipBoard">
            <div className="grbbClipBtnWrapper">
                <p className="grbbClipBoard__label">{__('Copy this shortcode and paste it into your post, page, or text widget content', 'business-review')}</p>
                <button className={`grbbClipBoard__btn${hasCopied ? " is-copied" : ""}`} onClick={handleCopy}>
                    <code className="grbbClipBoard__code">{shortcode}</code>
                    <span className="grbbClipBoard__action">
                        {hasCopied ? (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                {__('Copied!', 'business-review')}
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
                                    <path d="M5 15V5a2 2 0 0 1 2-2h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                                {__('Copy', 'business-review')}
                            </>
                        )}
                    </span>
                </button>
            </div>
        </section>
    );
};

export default CopyShortcode;
