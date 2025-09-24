"use client";

import { useState, useEffect } from 'react';
import { Progress } from "@/components/ui/progress";

type TimerBarProps = {
  duration: number; // Duration in seconds
};

export function TimerBar({ duration }: TimerBarProps) {
  const [remainingTime, setRemainingTime] = useState<number | null>(null);

  useEffect(() => {
    // This check ensures the timer logic only runs on the client-side
    const storedEndTime = localStorage.getItem('timerEndTime');
    const now = Date.now();

    if (storedEndTime) {
      const endTime = parseInt(storedEndTime, 10);
      if (endTime > now) {
        setRemainingTime(Math.round((endTime - now) / 1000));
      } else {
        setRemainingTime(0);
      }
    } else {
      const newEndTime = now + duration * 1000;
      localStorage.setItem('timerEndTime', newEndTime.toString());
      setRemainingTime(duration);
    }
  }, [duration]);

  useEffect(() => {
    if (remainingTime === null || remainingTime <= 0) return;

    const intervalId = setInterval(() => {
      setRemainingTime(prevTime => (prevTime ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [remainingTime]);


  const renderContent = () => {
    if (remainingTime === null) {
      return (
        <>
          <div className="flex-grow text-xl md:text-2xl font-bold">
              OFERTA EXPIRA EM: --:--
          </div>
          <Progress value={100} variant="danger" className="w-full md:w-1/3 h-5 bg-destructive/20" />
        </>
      );
    }
  
    const progress = (remainingTime / duration) * 100;
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
  
    return (
      <>
        <div className="flex-grow text-xl md:text-2xl font-bold">
            OFERTA EXPIRA EM: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <Progress value={progress} variant="danger" className="w-full md:w-1/3 h-5 bg-background/20" />
      </>
    );
  }

  return (
    <div className="w-full bg-destructive text-destructive-foreground p-4 text-center">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-4">
            {renderContent()}
        </div>
    </div>
  );
}
