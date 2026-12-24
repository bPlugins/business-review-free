import avatar from '../../img/avatar.svg';
import { safeUrl } from '../../utils/functions';

const Image = ({ isProfileImg, url, name }) => {
    return isProfileImg && <div className="grbbImg">
        <img decoding="async" loading="lazy" src={safeUrl(url).replaceAll('amp;', '') || avatar} alt={name}></img>
    </div>
}
export default Image;
