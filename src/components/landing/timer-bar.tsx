"use client";

import { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";

type TimerBarProps = {
  duration: number; // Duration in seconds
};

export function TimerBar({ duration }: TimerBarProps) {
  const [remainingTime, setRemainingTime] = useState<number | null>(null);

  useEffect(() => {
    setRemainingTime(duration);
  }, [duration]);

  useEffect(() => {
    if (remainingTime === null || remainingTime <= 0) return;

    const intervalId = setInterval(() => {
      setRemainingTime(prevTime => (prevTime ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [remainingTime]);

  if (remainingTime === null) {
    return (
      <div className="w-full bg-destructive/90 text-destructive-foreground p-4 text-center">
          <div className="container mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <div className="flex-grow text-lg md:text-xl font-bold">
                  OFERTA EXPIRA EM: --:--
              </div>
              <Progress value={100} variant="danger" className="w-full md:w-1/3 h-4 bg-white/30" />
          </div>
      </div>
    );
  }

  const progress = (remainingTime / duration) * 100;
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  return (
    <div className="w-full bg-destructive/90 text-destructive-foreground p-4 text-center">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="flex-grow text-lg md:text-xl font-bold">
                OFERTA EXPIRA EM: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
            <Progress value={progress} variant="danger" className="w-full md:w-1/3 h-4 bg-white/30" />
        </div>
    </div>
  );
}
