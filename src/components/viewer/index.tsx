import { useContext } from "react";
import Slider from "./slider";
import AppContext from "../../context";

const Viewer = () => {
  const {
    slideContent,
    currentSlide,
    setCurrentSlide,
    nextSlide,
    prevSlide,
    styles,
  } = useContext(AppContext);

  return (
    <>
      <style
        dangerouslySetInnerHTML={{ __html: `.viewer___ {${styles}}` }}
      ></style>
      <div className="w-full h-full grid grid-rows-[auto_50px] viewer___">
        <div className="relative overflow-hidden">
          {slideContent.map(({ id, content }) => {
            return (
              <Slider
                key={id}
                position={id - currentSlide}
                id={id}
                content={content}
              />
            );
          })}
          <div
            className="absolute top-0 left-0 h-full w-[15%] cursor-pointer"
            onClick={() => {
              prevSlide();
            }}
          ></div>
          <div
            className="absolute top-0 right-0 h-full w-[15%] cursor-pointer"
            onClick={() => {
              nextSlide();
            }}
          ></div>
        </div>
        <div className="flex items-center justify-center gap-2 opacity-5 hover:opacity-100 transition-opacity">
          <div
            className="aspect-square w-8 leading-8 text-center rounded-full font-bold cursor-pointer bg-violet-950"
            onClick={() => {
              prevSlide();
            }}
          >
            ⫷
          </div>
          {slideContent.map(({ id }) => {
            return (
              <div
                key={id}
                className={`aspect-square w-8 leading-8 text-center rounded-full font-bold cursor-pointer ${
                  id === currentSlide ? "bg-pink-800" : "bg-black/70"
                }`}
                onClick={() => {
                  setCurrentSlide(id);
                }}
              >
                {id + 1}
              </div>
            );
          })}
          <div
            className="aspect-square w-8 leading-8 text-center rounded-full font-bold cursor-pointer bg-violet-950"
            onClick={() => {
              nextSlide();
            }}
          >
            ⫸
          </div>
        </div>
      </div>
    </>
  );
};

export default Viewer;
