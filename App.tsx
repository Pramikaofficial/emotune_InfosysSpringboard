
import React, { useState, useCallback } from 'react';
import { CameraView } from './components/CameraView';
import { EmotionDisplay } from './components/EmotionDisplay';
import { MusicPlayer } from './components/MusicPlayer';
import { LogoIcon } from './components/icons';

type CameraPermissionStatus = 'idle' | 'granted' | 'denied';

const App: React.FC = () => {
  const [cameraPermission, setCameraPermission] = useState<CameraPermissionStatus>('idle');
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);

  const handleStartCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setWebcamStream(stream);
      setCameraPermission('granted');
    } catch (error) {
      console.error("Error accessing webcam:", error);
      setCameraPermission('denied');
    }
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans">
      <header className="w-full bg-gray-800/50 backdrop-blur-sm shadow-lg border-b border-gray-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <LogoIcon className="h-8 w-8 text-cyan-400" />
              <h1 className="text-xl font-bold tracking-tight">
                Emotion-Driven Music
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          <div className="flex flex-col items-center justify-center bg-gray-800 rounded-2xl shadow-2xl p-6 h-full min-h-[400px] lg:min-h-0">
            <CameraView 
              stream={webcamStream} 
              onStartCamera={handleStartCamera} 
              permissionStatus={cameraPermission} 
            />
          </div>

          <div className="flex flex-col space-y-8">
            <EmotionDisplay />
            <MusicPlayer />
          </div>
        </div>
      </main>
      
      <footer className="w-full py-4 text-center text-gray-500 text-sm">
        <p>Milestone 1: Frontend Skeleton</p>
      </footer>
    </div>
  );
};

export default App;
