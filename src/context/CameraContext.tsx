import React, { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

interface CameraFeed {
  id: string;
  url: string;
  name: string;
}

interface CameraContextType {
  feeds: CameraFeed[];
  addFeeds: (files: FileList) => void;
  clearFeeds: () => void;
}

const CameraContext = createContext<CameraContextType | undefined>(undefined);

export const CameraProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [feeds, setFeeds] = useState<CameraFeed[]>([]);

  const addFeeds = (files: FileList) => {
    const newFeeds: CameraFeed[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const url = URL.createObjectURL(file);
      newFeeds.push({
        id: `UPL-CAM-${Math.floor(Math.random() * 10000)}`,
        url,
        name: file.name
      });
    }
    setFeeds(prev => [...prev, ...newFeeds]);
  };

  const clearFeeds = () => {
    // Revoke object URLs to avoid memory leaks
    feeds.forEach(feed => URL.revokeObjectURL(feed.url));
    setFeeds([]);
  };

  return (
    <CameraContext.Provider value={{ feeds, addFeeds, clearFeeds }}>
      {children}
    </CameraContext.Provider>
  );
};

export const useCameras = () => {
  const context = useContext(CameraContext);
  if (context === undefined) {
    throw new Error('useCameras must be used within a CameraProvider');
  }
  return context;
};
