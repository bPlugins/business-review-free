import { __ } from '@wordpress/i18n';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'business-review';

// Set by admin-menu.php: the plugin's own assets/images/ folder.
const imagesUrl = ('undefined' !== typeof window && window.businessReviewImagesUrl) || '';

export const dashboardInfo = (info) => {
    const { version, adminUrl, deleteDataOnUninstall = false, uninstallNonce = '' } = info;

    return {
        name: 'Business Reviews',
        displayName: 'Business Reviews - Display Customer Reviews from Popular Sites',
        description: 'Business Reviews helps you display Google, Facebook, and Yelp reviews easily on your WordPress site to build trust and boost your business reputation.',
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
            label: 'Start Now',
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
    allInOneLabel: 'See All Demos',
    allInOneLink: 'https://bplugins.com/products/business-reviews/#demos',
    demos: [
        {
            title: 'Free',
            children: [
                { title: 'Default', url: 'https://bblockswp.com/demo/business-review-default/' },
                { title: 'Grid 1', url: 'https://bblockswp.com/demo/business-review-grid-1/' },
                { title: 'Grid 2', url: 'https://bblockswp.com/demo/business-review-grid-2/' },
                { title: 'Grid 3', url: 'https://bblockswp.com/demo/business-review-grid-3/' }
            ]
        },
        {
            title: 'Pro',
            children: [
                { title: 'Grid 4 (Pro)', url: 'https://bblockswp.com/demo/business-review-grid-4/' },
                { title: 'Masonry (Pro)', url: 'https://bblockswp.com/demo/business-review-masonry/' },
                { title: 'Toast (Pro)', url: 'https://bblockswp.com/demo/business-review-toastify/' }
            ]
        }
    ]
}

export const welcomeInfo = (adminUrl) => ({
    keywords: ['Facebook', 'Google', 'Yelp'],
    keywordsLabel: 'Business Review Type',
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: 'Gutenberg',
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Add the business reviews block',
                        body: 'Open the block editor on any post or page. Click the <strong>+</strong> icon in the top-left corner or type <strong>/business-review</strong> to find and insert the business review block.',
                        link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' }
                    },
                    {
                        num: 2,
                        title: 'Connect your review sources',
                        body: 'Open the <strong>Business Review</strong> sidebar in the editor and add your Google, Facebook or Yelp details.'
                    },
                    {
                        num: 3,
                        title: 'Publish',
                        body: 'Choose the layout and design in the block settings, then click Publish.'
                    }
                ]
            },
            {
                key: 'shortcode',
                label: 'ShortCode',
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Add a review',
                        body: 'Go to <strong>Business Reviews &rsaquo; Add New</strong> in your WordPress admin.',
                        link: { url: `${adminUrl}post-new.php?post_type=grbb`, label: 'Add New' }
                    },
                    {
                        num: 2,
                        title: 'Configure and Publish',
                        body: 'Choose the review sources, layout and design, then publish.'
                    },
                    {
                        num: 3,
                        title: 'Paste Anywhere',
                        body: 'Copy the shortcode from <strong>Business Reviews &rsaquo; All Reviews</strong> (e.g. <code>[business-review id=2465]</code>) and paste it into any post, page, widget area, or the <strong>Shortcode</strong> block.'
                    }
                ]
            },
            {
                key: 'elementor',
                label: 'Elementor',
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a review',
                        body: 'Go to <strong>Business Reviews &rsaquo; Add New</strong>, configure it and publish. Copy its shortcode from the All Reviews list.',
                        link: { url: `${adminUrl}edit.php?post_type=grbb`, label: 'All Reviews' }
                    },
                    {
                        num: 2,
                        title: 'Add a Shortcode Widget',
                        body: 'Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired location on the canvas.'
                    },
                    {
                        num: 3,
                        title: 'Enter & Preview',
                        body: 'Paste the shortcode (e.g. <code>[business-review id=2465]</code>) into the widget\'s Shortcode field and click <strong>Preview</strong>.'
                    }
                ]
            },
            {
                key: 'php',
                label: 'Theme / PHP',
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a review',
                        body: 'Go to <strong>Business Reviews &rsaquo; Add New</strong>, configure it and publish. Note the post ID shown in its shortcode.',
                        link: { url: `${adminUrl}edit.php?post_type=grbb`, label: 'All Reviews' }
                    },
                    {
                        num: 2,
                        title: 'Open Your Template',
                        body: 'Open the theme template file where you want to show the reviews — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.'
                    },
                    {
                        num: 3,
                        title: 'Render via do_shortcode',
                        body: 'Add <code>&lt;?php echo do_shortcode(\'[business-review id=2465]\'); ?&gt;</code> to your template, with your own post ID.'
                    }
                ]
            }
        ]
    },

    changelogsLimit: 6,
    changelogsReadMoreLabel: 'View More Changelogs',
    changelogs: [
        {
            version: '1.2.0 – 12 December, 2026',
            type: 'update',
            list: [
                'Facebook reviews are no longer limited to six.',
                'The whole review text is shown.',
                'Removed the usage-data opt-in and the sale banners.',
                'Nothing is deleted on uninstall unless you turn it on under Settings.',
                'The block\'s CSS classes now start with "grbb": update any custom CSS written for the old names.',
                'Security and code-quality improvements.'
            ]
        },
        {
            version: '1.0.19 – 1 August, 2026',
            type: 'new',
            list: [
                'Review Language option for Google reviews.',
                'Translate reviews option for Google reviews.'
            ]
        },
        {
            version: '1.0.18 – 8 July, 2026',
            type: 'new',
            list: [
                'A clear error message is shown when a review source fails.',
                'Fixed Yelp reviews not loading.',
                'Redesigned the shortcode and authorization areas.',
                'New dashboard.'
            ]
        },
        {
            version: '1.0.17 – 12 April, 2026',
            type: 'new',
            list: [
                'Shortcode feature added.'
            ]
        }
    ]
})
