import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const VideoCall = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const roomName = `PanditJi-Puja-${bookingId}`;
  const meetingUrl = `https://meet.jit.si/${encodeURIComponent(roomName)}#config.prejoinPageEnabled=false&config.disableDeepLinking=true`;

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <header className="bg-gray-900 px-4 sm:px-6 py-4 flex items-center justify-between text-white">
        <div>
          <h1 className="font-display text-xl font-bold">Live Online Puja</h1>
          <p className="text-xs text-gray-400">Secure session: {bookingId}</p>
        </div>
        <button onClick={() => navigate('/bhakt/dashboard')} className="btn-secondary text-sm px-4 py-2">
          Leave Session
        </button>
      </header>
      <main className="flex-grow p-3 sm:p-6">
        <div className="max-w-6xl h-[calc(100vh-132px)] mx-auto overflow-hidden rounded-2xl shadow-2xl border border-gray-800 bg-black">
          <iframe title="PanditJi live puja room" src={meetingUrl} className="w-full h-full border-0" allow="camera; microphone; fullscreen; display-capture; autoplay" />
        </div>
      </main>
      <footer className="bg-devotional-saffron px-4 py-3 text-center text-sm text-white">
        Join with your camera or microphone when you are ready. Please maintain the sanctity of the puja.
      </footer>
    </div>
  );
};

export default VideoCall;
