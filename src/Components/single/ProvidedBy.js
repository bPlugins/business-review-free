const ProvidedBy = ({ isIcon, name }) => {
    return isIcon && <div className="grbbProvidedBy">
        <p className='grbbText'>Posted On</p>
        <a href="#" className='grbbProvider'>{name}</a>
    </div>
}
export default ProvidedBy;
