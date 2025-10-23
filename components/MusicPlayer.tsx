
import React from 'react';
import { PlayIcon, PauseIcon, SkipBackIcon, SkipForwardIcon } from './icons';

export const MusicPlayer: React.FC = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl flex-grow">
      <h2 className="text-sm font-bold uppercase text-gray-400 tracking-wider mb-4">Now Playing</h2>
      <div className="flex items-center space-x-5">
        <img 
          src="https://picsum.photos/seed/music/200" 
          alt="Album Cover" 
          className="w-24 h-24 rounded-lg shadow-md"
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white truncate">Placeholder Track</h3>
          <p className="text-gray-400">Artist Name</p>
          <p className="text-xs text-gray-500 mt-1">From "Placeholder Album"</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="w-full bg-gray-700 rounded-full h-1.5">
          <div className="bg-cyan-400 h-1.5 rounded-full" style={{ width: '30%' }}></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>1:02</span>
          <span>3:25</span>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-6 mt-4 text-gray-500">
        <button className="disabled:opacity-50 cursor-not-allowed">
          <SkipBackIcon className="w-6 h-6" />
        </button>
        <button className="w-14 h-14 flex items-center justify-center bg-gray-700 rounded-full disabled:opacity-50 cursor-not-allowed">
          <PlayIcon className="w-8 h-8 text-gray-400" />
        </button>
        <button className="disabled:opacity-50 cursor-not-allowed">
          <SkipForwardIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
