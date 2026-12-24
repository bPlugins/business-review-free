import icons from '../../utils/icons';
import { getFBFormattedData, getGoogleFormattedData, getYelpFormattedData } from '../../utils/functions';

import Image from '../single/Image';
import ProviderLogo from '../single/ProviderLogo';
import Name from '../single/Name';
import Rating from '../single/Rating';
import Time from '../single/Time';
import ReviewText from '../single/ReviewText';

const Structure = ({ attributes, review, logo }) => {
    const { isProfileImg, isName, isTime, isIcon, isRatting, isDescription } = attributes;
    const { name, photoUrl, reviewUrl, time, ratingIcon, reviewText } = review;

    return <div className='grbbSingleWrap grbbDefaultSingle'>
        <div className='grbbReviewCard'>
            <div className="grbbHeading">
                <div className='grbbProfile'>
                    <Image isProfileImg={isProfileImg} url={photoUrl} name={name} />
                    <div className='grbbNameTime'>
                        <Name isName={isName} url={reviewUrl} name={name} />
                        <Time isTime={isTime} time={time} />
                    </div>
                </div>
                <div className='grbbLogoRating'>
                    <ProviderLogo isIcon={isIcon} icon={logo} />
                    <Rating isRatting={isRatting} stars={ratingIcon} />
                </div>
            </div>

            <div className="grbbFooter">
                <ReviewText isDescription={isDescription} review_text={reviewText} />
            </div>
        </div>
    </div>
}

const Default = ({ attributes, reviews }) => {
    const { isReviewType, reviewPosition, ratingIconColors } = attributes;
    const { top, middle, bottom } = reviewPosition;

    const mainFunc = {

        facebook: (review, index) => <Structure key={index} attributes={attributes} review={getFBFormattedData(review, ratingIconColors.facebook)} logo={icons.facebook} />,

        google: (review, index) => <Structure key={index} attributes={attributes} review={getGoogleFormattedData(review, ratingIconColors.google)} logo={icons.google} />,

        yelp: (review, index) => <Structure key={index} attributes={attributes} review={getYelpFormattedData(review, ratingIconColors.yelp)} logo={icons.yelp} />
    }

    return <>
        {isReviewType[top] && reviews[top]?.map(mainFunc[top])}
        {isReviewType[middle] && reviews[middle]?.map(mainFunc[middle])}
        {isReviewType[bottom] && reviews[bottom]?.map(mainFunc[bottom])}
    </>
}
export default Default;
