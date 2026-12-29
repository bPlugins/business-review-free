import { __ } from '@wordpress/i18n';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'business-review';

// Set by admin-menu.php: the plugin's own assets/images/ folder.
const imagesUrl = ('undefined' !== typeof window && window.businessReviewImagesUrl) || '';

// The Welcome page prints these texts as HTML. A translation may hold <strong> and <code>; any other tag shows as text.
const toHtml = text => text.replace(/<(?!\/?(?:strong|code)>)/g, '&lt;');

export const dashboardInfo = (info) => {
    const { version, adminUrl, deleteDataOnUninstall = false, uninstallNonce = '' } = info;

    return {
        name: __('Business Reviews', 'business-review'),
        displayName: __('Business Reviews - Display Customer Reviews from Popular Sites', 'business-review'),
        description: __('Business Reviews helps you display Google, Facebook, and Yelp reviews easily on your WordPress site to build trust and boost your business reputation.', 'business-review'),
        slug,
        version,
        displayOurPlugins: false,
        media: {
            logo: `${imagesUrl}dashboard-icon.png`,
            thumbnail: `${imagesUrl}dashboard-thumbnail.jpg`,
            video: 'https://www.youtube.com/watch?v=izJKf8Lj1xE'
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            docs: 'https://bplugins.com/docs/business-reviews/',
            pricing: 'https://bplugins.com/products/business-reviews/pricing/',
        },
        freemius: {
            product_id: 12846,
            plan_id: 34409
        },
        adminUrl,
        deleteDataOnUninstall,
        uninstallNonce,
        startButton: {
            label: __('Start Now', 'business-review'),
            url: `${adminUrl}post-new.php?post_type=grbb`
        }
    }
}

// The Settings page: "Delete data on uninstall" (saved by admin-menu.php, used by uninstall.php).
export const settingsInfo = {
    ajaxAction: 'business_review_save_uninstall_option',
    cleanupItems: [
        __('All reviews saved under Business Reviews → All Reviews (their shortcodes stop showing anything)', 'business-review'),
        __('The Google, Facebook and Yelp keys and connections', 'business-review'),
        __('Cached reviews', 'business-review')
    ]
};

// Each demo opens on the demo site in a new tab.
export const demoInfo = {
    demos: [
        {
            title: __('Free', 'business-review'),
            children: [
                { title: __('Default', 'business-review'), url: 'https://bblockswp.com/demo/business-review-default/' },
                { title: __('Grid 1', 'business-review'), url: 'https://bblockswp.com/demo/business-review-grid-1/' },
                { title: __('Grid 2', 'business-review'), url: 'https://bblockswp.com/demo/business-review-grid-2/' },
                { title: __('Grid 3', 'business-review'), url: 'https://bblockswp.com/demo/business-review-grid-3/' }
            ]
        },
        {
            title: __('Pro', 'business-review'),
            children: [
                { title: __('Grid 4 (Pro)', 'business-review'), url: 'https://bblockswp.com/demo/business-review-grid-4/' },
                { title: __('Masonry (Pro)', 'business-review'), url: 'https://bblockswp.com/demo/business-review-masonry/' },
                { title: __('Toast (Pro)', 'business-review'), url: 'https://bblockswp.com/demo/business-review-toastify/' }
            ]
        }
    ]
}

export const welcomeInfo = (adminUrl) => ({
    keywords: ['Facebook', 'Google', 'Yelp'],
    keywordsLabel: __('Business Review Type', 'business-review'),
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: __('Gutenberg', 'business-review'),
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Add the business reviews block', 'business-review'),
                        body: toHtml(__('Open the block editor on any post or page. Click the <strong>+</strong> icon in the top-left corner or type <strong>/business-review</strong> to find and insert the business review block.', 'business-review')),
                        link: { url: `${adminUrl}post-new.php`, label: __('Open Editor', 'business-review') }
                    },
                    {
                        num: 2,
                        title: __('Connect your review sources', 'business-review'),
                        body: toHtml(__('Open the <strong>Business Review</strong> sidebar in the editor and add your Google, Facebook or Yelp details.', 'business-review'))
                    },
                    {
                        num: 3,
                        title: __('Publish', 'business-review'),
                        body: toHtml(__('Choose the layout and design in the block settings, then click Publish.', 'business-review'))
                    }
                ]
            },
            {
                key: 'shortcode',
                label: __('ShortCode', 'business-review'),
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Add a review', 'business-review'),
                        body: toHtml(__('Go to <strong>Business Reviews &rsaquo; Add New</strong> in your WordPress admin.', 'business-review')),
                        link: { url: `${adminUrl}post-new.php?post_type=grbb`, label: __('Add New', 'business-review') }
                    },
                    {
                        num: 2,
                        title: __('Configure and Publish', 'business-review'),
                        body: toHtml(__('Choose the review sources, layout and design, then publish.', 'business-review'))
                    },
                    {
                        num: 3,
                        title: __('Paste Anywhere', 'business-review'),
                        body: toHtml(__('Copy the shortcode from <strong>Business Reviews &rsaquo; All Reviews</strong> (e.g. <code>[business-review id=2465]</code>) and paste it into any post, page, widget area, or the <strong>Shortcode</strong> block.', 'business-review'))
                    }
                ]
            },
            {
                key: 'elementor',
                label: __('Elementor', 'business-review'),
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create a review', 'business-review'),
                        body: toHtml(__('Go to <strong>Business Reviews &rsaquo; Add New</strong>, configure it and publish. Copy its shortcode from the All Reviews list.', 'business-review')),
                        link: { url: `${adminUrl}edit.php?post_type=grbb`, label: __('All Reviews', 'business-review') }
                    },
                    {
                        num: 2,
                        title: __('Add a Shortcode Widget', 'business-review'),
                        body: toHtml(__('Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired location on the canvas.', 'business-review'))
                    },
                    {
                        num: 3,
                        title: __('Enter & Preview', 'business-review'),
                        body: toHtml(__('Paste the shortcode (e.g. <code>[business-review id=2465]</code>) into the widget\'s Shortcode field and click <strong>Preview</strong>.', 'business-review'))
                    }
                ]
            },
            {
                key: 'php',
                label: __('Theme / PHP', 'business-review'),
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: __('Create a review', 'business-review'),
                        body: toHtml(__('Go to <strong>Business Reviews &rsaquo; Add New</strong>, configure it and publish. Note the post ID shown in its shortcode.', 'business-review')),
                        link: { url: `${adminUrl}edit.php?post_type=grbb`, label: __('All Reviews', 'business-review') }
                    },
                    {
                        num: 2,
                        title: __('Open Your Template', 'business-review'),
                        body: toHtml(__('Open the theme template file where you want to show the reviews — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.', 'business-review'))
                    },
                    {
                        num: 3,
                        title: __('Render via do_shortcode', 'business-review'),
                        body: toHtml(__('Add <code>&lt;?php echo do_shortcode(\'[business-review id=2465]\'); ?&gt;</code> to your template, with your own post ID.', 'business-review'))
                    }
                ]
            }
        ]
    },

    changelogsLimit: 6,
    changelogsReadMoreLabel: __('View More Changelogs', 'business-review'),
    changelogs: [
        {
            version: '1.2.2 – 29 December, 2026',
            type: 'fix',
            list: [
                __('The dates of Facebook and Yelp reviews are shown in the language of the site.', 'business-review'),
                __('A block with square brackets in its settings is shown.', 'business-review'),
                __('Security and code-quality improvements.', 'business-review')
            ].map(toHtml)
        },
        {
            version: '1.2.1 – 28 December, 2026',
            type: 'update',
            list: [
                __('The block\'s CSS classes now start with "grbb": update any custom CSS written for the old names.', 'business-review'),
                __('The reset buttons of the color options give the default color.', 'business-review'),
                __('Choosing a position another platform already has swaps the two.', 'business-review'),
                __('Every text of the plugin can be translated.', 'business-review'),
                __('Security and code-quality improvements.', 'business-review')
            ].map(toHtml)
        },
        {
            version: '1.2.0 – 12 December, 2026',
            type: 'update',
            list: [
                __('Facebook reviews are no longer limited to six.', 'business-review'),
                __('The whole review text is shown.', 'business-review'),
                __('Removed the usage-data opt-in and the sale banners.', 'business-review'),
                __('Nothing is deleted on uninstall unless you turn it on under Settings.', 'business-review'),
                __('Security and code-quality improvements.', 'business-review')
            ].map(toHtml)
        },
        {
            version: '1.0.19 – 1 August, 2026',
            type: 'new',
            list: [
                __('Review Language option for Google reviews.', 'business-review'),
                __('Translate reviews option for Google reviews.', 'business-review')
            ].map(toHtml)
        },
        {
            version: '1.0.18 – 8 July, 2026',
            type: 'new',
            list: [
                __('A clear error message is shown when a review source fails.', 'business-review'),
                __('Fixed Yelp reviews not loading.', 'business-review'),
                __('Redesigned the shortcode and authorization areas.', 'business-review'),
                __('New dashboard.', 'business-review')
            ].map(toHtml)
        },
        {
            version: '1.0.17 – 12 April, 2026',
            type: 'new',
            list: [
                __('Shortcode feature added.', 'business-review')
            ].map(toHtml)
        }
    ]
})
