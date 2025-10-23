import { SLIDEKEYS } from "../constants/keys";
import type { SlideContent } from "../models/content";

const getContent = (value: string): SlideContent[] => {
  return value.split(SLIDEKEYS.separator).map((slide, id) => {
    return {
      id,
      content: slide.split(SLIDEKEYS.horizontalDiv),
    };
  });
};

export default getContent;
