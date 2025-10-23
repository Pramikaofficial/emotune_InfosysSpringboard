
import React from 'react';
import { SmileIcon } from './icons';

export const EmotionDisplay: React.FC = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl flex flex-col items-center justify-center text-center">
      <h2 className="text-sm font-bold uppercase text-gray-400 tracking-wider mb-4">Current Emotion</h2>
      <div className="flex items-center space-x-4">
        <SmileIcon className="w-12 h-12 text-yellow-400" />
        <div>
          <p className="text-4xl font-bold text-white">Neutral</p>
          <p className="text-gray-400">Analysis Paused</p>
        </div>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5 mt-6">
        <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: '50%' }}></div>
      </div>
      <p className="text-xs text-gray-500 mt-2">Confidence Score: 50%</p>
    </div>
  );
};
