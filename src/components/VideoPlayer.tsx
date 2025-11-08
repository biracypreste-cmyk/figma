import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Channel } from "../utils/channelsParser";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface VideoPlayerProps {
  channel: Channel;
  onClose: () => void;
}

export function VideoPlayer({ channel, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!channel?.url) return;

    // Aceita .m3u8 ou .ts
    if (channel.url.endsWith(".m3u8") || channel.url.endsWith(".ts")) {
      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          debug: false,
        });

        hls.loadSource(channel.url);
        hls.attachMedia(videoRef.current!);
        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            setError("Erro ao carregar o vídeo.");
            hls.destroy();
          }
        });

        return () => hls.destroy();
      } else if (videoRef.current?.canPlayType("application/vnd.apple.mpegurl")) {
        // Safari nativo
        videoRef.current.src = channel.url;
      } else {
        setError("Seu navegador não suporta HLS (.m3u8 ou .ts).");
      }
    } else {
      setError("URL de vídeo inválida ou formato não suportado.");
    }
  }, [channel]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent">
        <h2 className="text-white font-bold text-lg">{channel.name}</h2>
        <button onClick={onClose} className="text-white hover:text-red-500 text-xl">
          ✕
        </button>
      </div>

      <div className="w-full max-w-6xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-white/10">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full text-white/60 text-center p-6">
            <ImageWithFallback src={channel.logo} alt={channel.name} className="h-20 mb-4" />
            <p>{error}</p>
          </div>
        ) : (
          <video
            ref={videoRef}
            controls
            autoPlay
            className="w-full h-full bg-black rounded-lg"
            playsInline
          />
        )}
      </div>
    </div>
  );
}
