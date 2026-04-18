import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Cyber Pulse",
    artist: "RhythmAI-v1",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff",
  },
  {
    id: 2,
    title: "Neon Velocity",
    artist: "SynthGen-Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff",
  },
  {
    id: 3,
    title: "Digital Drift",
    artist: "NeuralBeats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#39ff14",
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const onEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full bg-black border-t-4 border-neon-magenta p-4 md:px-8 font-mono">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
      />
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Track Info */}
        <div className="flex items-center gap-4 w-full md:w-1/3 border-l-4 border-neon-cyan pl-4">
          <div className="relative">
            <motion.div 
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 0.2, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 bg-neon-magenta flex items-center justify-center p-1"
            >
              <Disc className="w-full h-full text-black" />
            </motion.div>
            <div className="absolute top-0 right-0 w-2 h-2 bg-neon-cyan animate-ping" />
          </div>
          
          <div className="flex flex-col min-w-0">
            <h3 className="text-sm font-display font-bold text-neon-cyan truncate uppercase tracking-widest leading-none mb-1">
              [ {currentTrack.title} ]
            </h3>
            <p className="text-[10px] text-neon-magenta font-pixel uppercase tracking-widest">
              SOURCE: {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-4 w-full">
          <div className="flex items-center gap-8">
            <button 
              onClick={prevTrack}
              className="text-neon-cyan hover:text-white transition-none active:translate-x-[-2px]"
            >
              <SkipBack className="w-8 h-8" />
            </button>
            <button 
              onClick={togglePlay}
              className="px-6 py-2 bg-neon-cyan text-black font-display font-bold hover:bg-neon-magenta hover:text-black transition-none active:scale-95 border-b-4 border-r-4 border-white"
            >
              {isPlaying ? <Pause className="w-8 h-8 p-1" /> : <Play className="w-8 h-8 p-1 ml-1" />}
            </button>
            <button 
              onClick={nextTrack}
              className="text-neon-cyan hover:text-white transition-none active:translate-x-[2px]"
            >
              <SkipForward className="w-8 h-8" />
            </button>
          </div>

          <div className="w-full flex items-center gap-4">
            <span className="text-[10px] text-neon-cyan/50">BITS_00</span>
            <div className="flex-1 h-3 bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-neon-magenta"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,black_4px,black_5px)] opacity-50" />
            </div>
            <span className="text-[10px] text-neon-magenta/50">BITS_FF</span>
          </div>
        </div>

        {/* Extra Controls */}
        <div className="hidden md:flex flex-col items-end gap-1 w-1/3">
          <div className="text-[10px] text-neon-cyan/40 mb-1">SIGNAL_PROCESSING_NODE</div>
          <div className="flex gap-1 h-4">
            {[...Array(8)].map((_, i) => (
              <motion.div 
                key={i}
                className="w-2 bg-neon-lime"
                animate={{ height: isPlaying ? [4, 16, 8, 12, 4] : 4 }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
