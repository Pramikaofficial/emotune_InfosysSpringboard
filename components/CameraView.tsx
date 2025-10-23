
import React, { useRef, useEffect } from 'react';
import { CameraIcon, AlertTriangleIcon } from './icons';

interface CameraViewProps {
  stream: MediaStream | null;
  onStartCamera: () => void;
  permissionStatus: 'idle' | 'granted' | 'denied';
}

export const CameraView: React.FC<CameraViewProps> = ({ stream, onStartCamera, permissionStatus }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);
  
  const renderContent = () => {
    switch (permissionStatus) {
      case 'granted':
        return (
          <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-inner">
             <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover transform -scale-x-100" // Flip video horizontally for mirror effect
            />
          </div>
        );
      case 'denied':
        return (
          <div className="flex flex-col items-center justify-center text-center text-red-400 p-4">
            <AlertTriangleIcon className="w-16 h-16 mb-4" />
            <h3 className="text-lg font-semibold">Camera Access Denied</h3>
            <p className="text-sm text-gray-400 mt-2">
              Please grant camera permission in your browser settings to use this feature.
            </p>
          </div>
        );
      case 'idle':
      default:
        return (
          <div className="flex flex-col items-center justify-center text-center p-4">
            <CameraIcon className="w-16 h-16 mb-4 text-gray-500" />
            <h3 className="text-lg font-semibold">Live Emotion Detection</h3>
            <p className="text-sm text-gray-400 mt-2 mb-6">
              Enable your camera to begin analyzing your mood.
            </p>
            <button
              onClick={onStartCamera}
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start Camera
            </button>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
      {renderContent()}
    </div>
  );
};
