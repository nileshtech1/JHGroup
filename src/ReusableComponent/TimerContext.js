import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { AppState } from 'react-native';

const TimerContext = createContext();

export const useTimer = () => useContext(TimerContext);

export const TimerProvider = ({ children }) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const intervalRef = useRef(null);
  const appState = useRef(AppState.currentState);

  // Listen to app state changes
  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (appState.current === 'active') {
          setElapsedTime((prev) => prev + 1);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const startTimer = () => {
    setStartTime(Date.now());
    setIsRunning(true);
    setIsPaused(false);
  };

  const stopTimer = () => {
    setIsRunning(false);
    setStartTime(null);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    setIsPaused(true);
  };

  const resumeTimer = () => {
    if (!isRunning) {
      setStartTime(Date.now());
      setIsRunning(true);
      setIsPaused(false);
    }
  };

  const resetTimer = () => {
    setElapsedTime(0);
    setStartTime(null);
    setIsRunning(false);
    setIsPaused(false);
  };

  return (
    <TimerContext.Provider
      value={{
        elapsedTime,
        isRunning,
        isPaused,
        startTime,
        startTimer,
        stopTimer,
        pauseTimer,
        resumeTimer,
        resetTimer,
        setElapsedTime,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};
