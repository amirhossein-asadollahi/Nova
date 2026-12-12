import React, { useEffect, useState } from "react";

export const useCountDown = (duration = 120) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setisRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setisRunning(false);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, isRunning]);

  const restart = () => {
    setTimeLeft(duration);
    setisRunning(true);
  };

  const getFormattedTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return {
    timeLeft,
    isRunning,
    getFormattedTime,
    isExpire: timeLeft === 0,
    restart,
  };
};
