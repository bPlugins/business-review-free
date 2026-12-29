import { timeAgo } from '../../utils/timeAgo';

// Facebook and Yelp send a date. Google sends a ready text in the review language ("2 months ago", "hace 2 meses").
const Time = ({ isTime, time }) => {
    return isTime && <div className="grbbReviewTime">
        {/^\d{4}-\d{2}-\d{2}/.test(time || '') ? timeAgo(time) : time}
    </div>
}
export default Time;
