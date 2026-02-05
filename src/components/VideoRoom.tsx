import { useEffect, useState } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Clock, User, Maximize2 } from 'lucide-react';
import { ConversationState, InterviewConfig } from '../types';

interface VideoRoomProps {
  conversationState: ConversationState;
  config: InterviewConfig;
  onEndInterview: () => void;
  getDuration: () => number;
}

export function VideoRoom({ conversationState, config, onEndInterview, getDuration }: VideoRoomProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (conversationState.status !== 'active') return;
    const interval = setInterval(() => setDuration(getDuration()), 1000);
    return () => clearInterval(interval);
  }, [conversationState.status, getDuration]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (conversationState.status === 'connecting') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-primary-500/30" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-500 animate-spin" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Video className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connecting to your interviewer...</h2>
          <p className="text-gray-400">Please allow camera and microphone access when prompted</p>
        </div>
      </div>
    );
  }

  if (conversationState.status === 'error') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
            <PhoneOff className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Connection Error</h2>
          <p className="text-gray-400 mb-6">{conversationState.error || 'Failed to connect to the interview session'}</p>
          <button onClick={onEndInterview} className="px-6 py-3 bg-white text-gray-900 font-medium rounded-xl hover:bg-gray-100 transition-colors">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <div className="bg-gray-900/90 px-6 py-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-sm font-medium text-red-400">LIVE</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatDuration(duration)}</span>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-white font-semibold">{config.position} Interview</h1>
            <p className="text-gray-400 text-sm">{config.company}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 rounded-lg">
            <User className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-300">{config.candidateName}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        {conversationState.conversationUrl ? (
          <iframe
            src={conversationState.conversationUrl}
            className="absolute inset-0 w-full h-full"
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            style={{ border: 'none' }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-gray-500">Waiting for video stream...</p>
          </div>
        )}
      </div>

      <div className="bg-gray-900/90 px-6 py-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
          </button>
          <button
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isVideoOff ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            {isVideoOff ? <VideoOff className="w-6 h-6 text-white" /> : <Video className="w-6 h-6 text-white" />}
          </button>
          <button onClick={onEndInterview} className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center transition-all mx-4">
            <PhoneOff className="w-6 h-6 text-white" />
          </button>
          <button className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-all">
            <Maximize2 className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
