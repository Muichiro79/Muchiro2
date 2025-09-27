// import React from 'react';

const Loader = () => {
  return (
    <div className="relative flex items-center justify-center w-full h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-950 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Pulsing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500 rounded-full opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-cyan-500 rounded-full opacity-15 animate-pulse-slower"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-grid-flow"></div>
      </div>

      {/* Main Loader Container */}
      <div className="relative z-10">
        {/* Outer Orbital Ring */}
        <div className="relative w-48 h-48">
          {/* Rotating Rings */}
          <div className="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-purple-400 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-4 border-4 border-transparent border-b-purple-400 border-l-cyan-400 rounded-full animate-spin-reverse-medium"></div>
          <div className="absolute inset-8 border-4 border-transparent border-t-purple-400 border-r-cyan-400 rounded-full animate-spin-fast"></div>
          
          {/* Pulsing Core */}
          <div className="absolute inset-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full animate-pulse-glow shadow-2xl shadow-cyan-400/50">
            {/* Xenon Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-black bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent animate-text-glow">
                XENON
              </span>
            </div>
          </div>
          
          {/* Orbiting Dots */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-orbit"
              style={{
                transform: `rotate(${i * 45}deg) translateX(84px)`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>

        {/* Loading Text */}
        <div className="mt-8 text-center">
          <div className="text-lg font-semibold bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent animate-pulse">
            INITIALIZING SYSTEMS
          </div>
          <div className="text-sm text-gray-400 mt-2 animate-pulse-slower">
            Loading awesome experiences...
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style >{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 1; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
        }
        
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse-medium {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        
        @keyframes spin-fast {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(720deg); }
        }
        
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(84px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(84px) rotate(-360deg); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { transform: scale(1); box-shadow: 0 0 20px rgba(34, 211, 238, 0.5); }
          50% { transform: scale(1.1); box-shadow: 0 0 40px rgba(192, 38, 211, 0.8); }
        }
        
        @keyframes text-glow {
          0%, 100% { filter: drop-shadow(0 0 5px rgba(34, 211, 238, 0.5)); }
          50% { filter: drop-shadow(0 0 15px rgba(192, 38, 211, 0.8)); }
        }
        
        @keyframes grid-flow {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        
        .animate-spin-reverse-medium {
          animation: spin-reverse-medium 6s linear infinite;
        }
        
        .animate-spin-fast {
          animation: spin-fast 4s linear infinite;
        }
        
        .animate-orbit {
          animation: orbit 3s linear infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .animate-text-glow {
          animation: text-glow 2s ease-in-out infinite;
        }
        
        .animate-grid-flow {
          animation: grid-flow 10s linear infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse 3s ease-in-out infinite;
        }
        
        .animate-pulse-slower {
          animation: pulse 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Loader;