const ProviderLogo = ({ isIcon, icon }) => {
    return isIcon && <div className="grbbProviderLogo">
        {icon}
    </div>
}
export default ProviderLogo;
