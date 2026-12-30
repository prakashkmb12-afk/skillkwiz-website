"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface AboutVideoPlayerProps {
  src: string;
  poster: string;
}

export default function AboutVideoPlayer({
  src,
  poster,
}: AboutVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (!videoRef.current) return;
    videoRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg bg-[#051b3d]">
      <video
        ref={videoRef}
        className="w-full h-auto block"
        controls={isPlaying}
        playsInline
        preload="metadata"
        poster={poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer group"
        >
          <span className="w-16 h-16 bg-[#00418d] group-hover:bg-[#f73e5d] rounded-full flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-110">
            <Play className="w-7 h-7 text-white ml-0.5 fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}
