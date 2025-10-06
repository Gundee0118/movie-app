"use client";

import YouTube, { YouTubeProps } from "react-youtube";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

export type trailerDataType = {
  trailerId?: string | number;
  isOpen: boolean;
  onClose: () => void;
};

export const Trailer = ({ trailerId, isOpen, onClose }: trailerDataType) => {
  const onPlayerReady: YouTubeProps["onReady"] = (event) => {
    event.target.playVideo();
  };

  const opts: YouTubeProps["opts"] = {
    height: "100%",
    width: "100%",
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] md:max-w-[900px] p-0 bg-black border-0 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 md:top-4 md:right-4 z-50 bg-black/70 hover:bg-black/90 text-white rounded-full p-2 transition-colors"
          aria-label="Close trailer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="relative w-full aspect-video bg-black">
          <YouTube
            className="absolute inset-0 w-full h-full"
            videoId={trailerId?.toString()}
            opts={opts}
            onReady={onPlayerReady}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
