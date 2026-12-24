const Rating = ({ isRatting, stars }) => {
    return isRatting && <div className="grbbRating">
        {stars}
    </div>
}
export default Rating;
