import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        platform_name: 'Learners Platform', // Default while loading
        maintenance_mode: false
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get('/site-settings');
                setSettings(response.data);
                
                // Bonus: Update the Browser Tab Title dynamically
                document.title = response.data.platform_name || 'EduPath';
            } catch (error) {
                console.error("Failed to load site settings");
            }
        };
        fetchSettings();
    }, []);

    return (
        <SettingsContext.Provider value={settings}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => useContext(SettingsContext);