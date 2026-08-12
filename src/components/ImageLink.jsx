import { useSettings } from '../context/SettingsContext';

const ImageLink = () => {
    const settings = useSettings();
    return (
        <img 
            src={"/codemy-logo-transparent.png"} 
            className="w-full h-full object-contain" 
            alt={`${settings.platform_name || 'Codemy'} Logo`} 
        />
    ); 
};

export default ImageLink;