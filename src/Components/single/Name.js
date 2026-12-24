import { safeUrl } from '../../utils/functions';

const Name = ({ isName, url, name }) => {
    const href = safeUrl(url);

    return isName && (href
        ? <a href={href} rel='nofollow noopener' className='grbbAuthorName'>{name}</a>
        : <span className='grbbAuthorName'>{name}</span>)
}
export default Name;
