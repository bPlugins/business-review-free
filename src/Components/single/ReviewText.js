
// The whole review text. (Shortening long reviews is a Business Reviews Pro feature.)
const ReviewText = ({ isDescription, review_text }) => {
    return (isDescription && review_text) ? <div className="grbbReviewText">
        <p>{review_text}</p>
    </div> : <span></span>
}
export default ReviewText;
