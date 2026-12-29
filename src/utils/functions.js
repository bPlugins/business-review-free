
import { cloneElement } from 'react';
import icons from './icons';
import { getColor } from './css';

// An http(s) address, or ''. A review's links come from another service.
export const safeUrl = url => 'string' === typeof url && /^https?:\/\//i.test(url) ? url : '';

export const getStar = (value, color) => {
    let rating = [];
    const fill = getColor(color, 'currentColor');
    for (let i = 1; i <= 5; i++) {
        if (i <= value) {
            rating.push(
                cloneElement(icons.star(fill), { key: i })
            );
        } else {
            rating.push(
                cloneElement(icons.outlineStar, { key: i })
            );
        }
    }
    return rating;
}

export const getGoogleFormattedData = (data, google) => {
    const { author_name, author_url, profile_photo_url, rating, relative_time_description, text } = data || {};

    return { name: author_name, photoUrl: profile_photo_url, reviewUrl: author_url, time: relative_time_description, ratingIcon: getStar(rating, google), reviewText: text, providedBy: "Google" }
}

export const getFBFormattedData = (data, facebook) => {

    const { created_time, recommendation_type, review_text, reviewer } = data || {};
    const { name, picture } = reviewer || {};
    const { url } = picture?.data || {};

    var rating = '';
    if (recommendation_type === "positive") {
        rating = 5;
    } else {
        rating = 1;
    }

    return { name, photoUrl: url, time: created_time, ratingIcon: getStar(rating, facebook), reviewText: review_text, providedBy: "facebook" }
}

export const getYelpFormattedData = (data, yelp) => {
    const { rating, text, time_created, user } = data || {};
    const { image_url, profile_url, name } = user || {};

    return { name, photoUrl: image_url, reviewUrl: profile_url, time: time_created, ratingIcon: getStar(rating, yelp), reviewText: text, providedBy: "Yelp" }
}

export const checkLayout = (val) => {

    if ('default' === val) {
        return {
            cardBorder: { "color": "#e1e1e1", "style": "solid", "width": "1px" },
            cardPadding: { "top": "20px", "right": "20px", "bottom": "20px", "left": "20px" },
            cardRadius: "5px",
            imgRadius: "50%",
            reviewTextColor: "#646464"
        }
    }

    if ('grid1' === val) {
        return {
            cardBorder: { "color": "#e1e1e1", "style": "solid", "width": "0px" },
            cardPadding: { "top": "20px", "right": "20px", "bottom": "20px", "left": "20px" },
            cardRadius: "30px",
            imgRadius: "50%",
            reviewTextColor: "#646464"
        }
    }

    if ('grid2' === val) {
        return {
            cardBorder: { "color": "#e1e1e1", "style": "solid", "width": "1px" },
            cardPadding: { "top": "20px", "right": "20px", "bottom": "20px", "left": "20px" },
            cardRadius: "35px",
            imgRadius: "50%",
            reviewTextColor: "#646464"

        }
    }

    if ('grid3' === val) {
        return {
            cardBorder: { "color": "#e1e1e1", "style": "solid", "width": "1px" },
            cardPadding: { "top": "20px", "right": "20px", "bottom": "20px", "left": "20px" },
            cardRadius: "5px",
            imgRadius: "50%",
            reviewTextColor: "#fff"
        }
    }

}

// A random value for the Facebook login's "state".
export const generateString = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const values = new Uint32Array(length);
    window.crypto.getRandomValues(values);
    return Array.from(values, v => characters.charAt(v % characters.length)).join('');
}


// The layouts this plugin draws. A block saved with another layout (made with Business Reviews Pro)
// is shown with the Default layout.
export const FREE_LAYOUTS = ['default', 'grid1', 'grid2', 'grid3'];
export const getLayout = layout => FREE_LAYOUTS.includes(layout) ? layout : 'default';

// Printed by the plugin before its scripts. Pages cached before 1.2.0 printed it as grbbData.
export const getScriptData = () => window.businessReviewData || window.grbbData || {};

export const ajaxUrl = (action, params = {}) => {
    const { ajaxUrl: url = '', nonce = '' } = getScriptData();
    const query = new URLSearchParams({ action, nonce, ...params });
    return `${url}?${query.toString()}`;
}

// 1 to 6, as the Columns control allows.
const getColumns = value => Math.min(6, Math.max(1, parseInt(value, 10) || 1));

export const getWrapperClass = (layout, columns) => `grbbBusinessReview grbbLayout-${layout} grbbColumns-${getColumns(columns?.desktop)} grbbColumnsTablet-${getColumns(columns?.tablet)} grbbColumnsMobile-${getColumns(columns?.mobile)}`;
