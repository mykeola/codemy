// src/utils/imageHelper.js

// You can change this single variable when you deploy
export const API_BASE_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const getImageUrl = (path) => {
    if (!path) return null;

    // 2. CRITICAL FIX: Ensure path is a string. 
    // If an object is passed by mistake, this prevents the "startsWith" error.
    if (typeof path !== 'string') {
        return null;
    }
    
    // If it's already a full web URL (e.g. Google Auth avatar or Unsplash), return as is
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    // Otherwise, append our backend storage path
    // Remove leading slash if present to avoid double slashes
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    
    return `${API_BASE_URL}/storage/${cleanPath}`;
};