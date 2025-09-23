"use client";

import { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";

type TimerBarProps = {
  duration: number; // Duration in seconds
};

export function TimerBar({ duration }: TimerBarProps) {
  const [remainingTime, setRemainingTime] = useState(duration);

  useEffect(() => {
    if (remainingTime <= 0) return;

    const intervalId = setInterval(() => {
      setRemainingTime(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [remainingTime]);

  const progress = (remainingTime / duration) * 100;

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  return (
    <div className="sticky top-0 z-50 w-full bg-destructive/90 text-destructive-foreground p-2 text-center backdrop-blur-sm">
        <div className="container mx-auto flex items-center gap-4">
            <div className="flex-grow text-sm font-bold">
                OFERTA EXPIRA EM: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <Progress value={progress} variant="danger" className="w-1/4 h-2 bg-white/30" />
        </div>
    </div>
  );
}
