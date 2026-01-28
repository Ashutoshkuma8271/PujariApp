import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const VideoCall = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Simulate connection after 2 seconds
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    if (!isConnected) return;

    // Call duration timer
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isConnected]);

  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    if (window.confirm('Are you sure you want to end the call?')) {
      navigate('/bhakt/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-white">
            <h2 className="font-display text-xl font-bold">Online Puja Session</h2>
            <p className="text-sm text-gray-400">Booking ID: {bookingId}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {isConnected && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-white font-mono">{formatDuration(callDuration)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Video Area */}
      <div className="flex-grow relative">
        {/* Main Video (Pandit) */}
        <div className="w-full h-full bg-gray-800 flex items-center justify-center">
          {!isConnected ? (
            <div className="text-center">
              <div className="w-20 h-20 border-4 border-devotional-saffron border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white text-xl">Connecting to Pandit Ji...</p>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-48 h-48 bg-devotional-saffron rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-8xl">📿</span>
              </div>
              <h3 className="text-white text-2xl font-display font-bold mb-2">Pt. Rajesh Sharma</h3>
              <p className="text-gray-400">Conducting Satyanarayan Puja</p>
            </div>
          )}
        </div>

        {/* Self Video (Picture-in-Picture) */}
        <div className="absolute top-4 right-4 w-48 h-36 bg-gray-700 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-600">
          <div className="w-full h-full flex items-center justify-center">
            {isVideoOn ? (
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">👤</span>
                </div>
                <p className="text-white text-xs mt-2">You</p>
              </div>
            ) : (
              <div className="text-center">
                <span className="text-4xl">📷</span>
                <p className="text-white text-xs mt-2">Camera Off</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Panel (Optional - shown on side) */}
        <div className="absolute top-4 left-4 w-80 bg-gray-800 bg-opacity-90 rounded-lg p-4 shadow-2xl max-h-96 overflow-y-auto">
          <h3 className="text-white font-bold mb-3">Chat</h3>
          <div className="space-y-2 text-sm">
            <div className="bg-gray-700 p-2 rounded">
              <p className="text-gray-400 text-xs">Pandit Ji</p>
              <p className="text-white">Namaste! The puja will begin shortly.</p>
            </div>
            <div className="bg-blue-900 p-2 rounded ml-8">
              <p className="text-gray-400 text-xs">You</p>
              <p className="text-white">Thank you, Pandit Ji 🙏</p>
            </div>
          </div>
          <div className="mt-3">
            <input
              type="text"
              placeholder="Type a message..."
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-devotional-saffron"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 px-6 py-6 flex items-center justify-center space-x-4">
        {/* Microphone */}
        <button
          onClick={() => setIsAudioOn(!isAudioOn)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
            isAudioOn
              ? 'bg-gray-700 hover:bg-gray-600 text-white'
              : 'bg-red-500 hover:bg-red-600 text-white'
          }`}
          title={isAudioOn ? 'Mute' : 'Unmute'}
        >
          <span className="text-2xl">{isAudioOn ? '🎤' : '🔇'}</span>
        </button>

        {/* Camera */}
        <button
          onClick={() => setIsVideoOn(!isVideoOn)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
            isVideoOn
              ? 'bg-gray-700 hover:bg-gray-600 text-white'
              : 'bg-red-500 hover:bg-red-600 text-white'
          }`}
          title={isVideoOn ? 'Turn off camera' : 'Turn on camera'}
        >
          <span className="text-2xl">{isVideoOn ? '📹' : '📷'}</span>
        </button>

        {/* Screen Share */}
        <button
          className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors"
          title="Share screen"
        >
          <span className="text-2xl">🖥️</span>
        </button>

        {/* End Call */}
        <button
          onClick={handleEndCall}
          className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
          title="End call"
        >
          <span className="text-2xl">📞</span>
        </button>

        {/* Settings */}
        <button
          className="w-14 h-14 rounded-full bg-gray-700 hover:bg-gray-600 text-white flex items-center justify-center transition-colors"
          title="Settings"
        >
          <span className="text-2xl">⚙️</span>
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-devotional-saffron bg-opacity-90 px-6 py-3 text-center">
        <p className="text-white text-sm">
          🙏 Please maintain silence and respect during the puja. Feel free to unmute for any questions.
        </p>
      </div>

      {/* Mock Demo Notice */}
      <div className="bg-blue-900 px-6 py-2 text-center">
        <p className="text-blue-200 text-xs">
          ℹ️ Demo Mode: This is a mock video call interface. Actual video calls would use WebRTC or a third-party service.
        </p>
      </div>
    </div>
  );
};

export default VideoCall;
