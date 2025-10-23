import { createContext, useEffect, useMemo, useState } from "react";
import storage from "../utils/storage";
import { defaultCSS } from "../constants/defaultCSS";
import getContent from "../utils/getContent";
import type { SlideContent } from "../models/content";

interface ContextProps {
  toggleShowMD: () => void;
  showMD: boolean;
  value: string;
  setValue: (str: string) => void;
  styles: string;
  setStyles: (str: string) => void;
  resetStyles: () => void;
  slideContent: SlideContent[];
  currentSlide: number;
  setCurrentSlide: (num: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
}

const AppContext = createContext({
  toggleShowMD: () => {},
  showMD: true,
  value: "",
  setValue: () => {},
  styles: "",
  setStyles: () => {},
  resetStyles: () => {},
  slideContent: [],
  currentSlide: 0,
  setCurrentSlide: () => {},
  nextSlide: () => {},
  prevSlide: () => {},
} as ContextProps);

interface ProviderProps {
  children: React.ReactNode;
}

export const AppContextProvider = ({ children }: ProviderProps) => {
  const [showMD, setShowMD] = useState(true);
  const [value, set_value] = useState("");
  const [styles, set_styles] = useState(defaultCSS);
  const [currentSlide, setCurrentSlide] = useState(0);

  const setValue = (newValue: string) => {
    set_value(newValue);
    storage.saveContent(newValue);
  };

  const setStyles = (newStyles: string) => {
    set_styles(newStyles);
    storage.saveStyles(newStyles);
  };

  const resetStyles = () => {
    set_styles(defaultCSS);
    storage.saveStyles(defaultCSS);
  };

  const toggleShowMD = () => {
    setShowMD((prev) => !prev);
  };

  useEffect(() => {
    set_value(storage.loadContent());
    set_styles(storage.loadStyles());
  }, []);

  const slideContent: SlideContent[] = useMemo(() => {
    return getContent(value);
  }, [value]);

  useEffect(() => {
    if (currentSlide >= slideContent.length) {
      setCurrentSlide(slideContent.length - 1);
    }
  }, [currentSlide, slideContent.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, slideContent.length - 1));
  };
  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [slideContent.length]);

  return (
    <AppContext.Provider
      value={{
        showMD,
        toggleShowMD,
        value,
        setValue,
        styles,
        setStyles,
        resetStyles,
        slideContent,
        currentSlide,
        setCurrentSlide,
        nextSlide,
        prevSlide,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
