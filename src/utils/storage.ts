import { defaultCSS } from "../constants/defaultCSS";

const storageKeyContent = "md-slider-content";
const storageKeyStyles = "md-slider-styles";

const storage = {
  saveContent: (content: string) => {
    localStorage.setItem(storageKeyContent, content);
  },
  loadContent: (): string => {
    return localStorage.getItem(storageKeyContent) || "";
  },
  saveStyles: (styles: string) => {
    localStorage.setItem(storageKeyStyles, styles);
  },
  loadStyles: (): string => {
    return localStorage.getItem(storageKeyStyles) || defaultCSS;
  },
};

export default storage;
